import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { z } from 'zod';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Ephemeral in-memory fallback secret when SESSION_SECRET isn't provided in the environment
const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const VOLUNTEER_TEAMS = [
  'Media/Publicity Team',
  'Community Management Team',
  'Partnership Relationship Team',
  'Logistics and Operations Team',
] as const;

const APPLICATION_STATUSES = [
  'Pending',
  'Reviewing',
  'Accepted',
  'Rejected',
] as const;

type VolunteerTeam = (typeof VOLUNTEER_TEAMS)[number];
type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

interface VolunteerApplication {
  id: string;
  full_name: string;
  phone_number: string;
  first_choice_team: VolunteerTeam;
  second_choice_team: VolunteerTeam;
  has_prior_experience: boolean;
  previous_experience: string;
  application_status: ApplicationStatus;
  source: 'whatsapp_cloud_api' | 'web';
  created_at: string;
  updated_at: string;
}

interface InterestRegistration {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  preferred_track: string;
  created_at: string;
}

interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

interface WhatsAppSession {
  phone_number: string;
  step:
    | 'full_name'
    | 'phone_number'
    | 'first_choice_team'
    | 'second_choice_team'
    | 'previous_experience';
  draft: {
    full_name?: string;
    phone_number?: string;
    first_choice_team?: VolunteerTeam;
    second_choice_team?: VolunteerTeam;
  };
  updated_at: string;
}

interface StoreData {
  adminPasswordHash: string | null;
  volunteers: VolunteerApplication[];
  interests: InterestRegistration[];
  messages: ContactMessage[];
  whatsappSessions: Record<string, WhatsAppSession>;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

function ensureStorePathConfined(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path');
  }
}

function defaultStore(): StoreData {
  return {
    adminPasswordHash: null,
    volunteers: [],
    interests: [],
    messages: [],
    whatsappSessions: {},
  };
}

function loadStore(): StoreData {
  try {
    ensureStorePathConfined();
    if (!fs.existsSync(STORE_PATH)) {
      return defaultStore();
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      adminPasswordHash:
        typeof parsed.adminPasswordHash === 'string' ? parsed.adminPasswordHash : null,
      volunteers: Array.isArray(parsed.volunteers) ? parsed.volunteers : [],
      interests: Array.isArray(parsed.interests) ? parsed.interests : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      whatsappSessions:
        parsed.whatsappSessions && typeof parsed.whatsappSessions === 'object'
          ? parsed.whatsappSessions
          : {},
    };
  } catch (err) {
    console.error('Failed to read local store, starting fresh:', err);
    return defaultStore();
  }
}

function saveStore(store: StoreData): void {
  ensureStorePathConfined();
  const tempPath = path.resolve(DATA_DIR, `store.${process.pid}.${Date.now()}.tmp`);
  if (!tempPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

const store: StoreData = loadStore();

// Password hashing & timing-safe comparison using Node crypto.scryptSync
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSessionToken(role: 'organiser'): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: role,
      iat: Date.now(),
      exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
      nonce: crypto.randomBytes(12).toString('hex'),
    }),
    'utf8',
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!timingSafeStringEqual(signature, expectedSig)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    return decoded.sub === 'organiser' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function getEnvOrganiserPassword(): string | null {
  const val = process.env.ORGANISER_PASSWORD?.trim();
  return val && val.length > 0 ? val : null;
}

function getAuthMode(): 'env' | 'configured' | 'setup_required' {
  if (getEnvOrganiserPassword()) return 'env';
  if (store.adminPasswordHash) return 'configured';
  return 'setup_required';
}

function isWhatsAppFullyConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_VERIFY_TOKEN?.trim() &&
      process.env.WHATSAPP_ACCESS_TOKEN?.trim() &&
      process.env.WHATSAPP_PHONE_NUMBER_ID?.trim(),
  );
}

// Validation schemas
const volunteerCreateSchema = z
  .object({
    full_name: z.string().trim().min(2, 'Please enter your full name.').max(120),
    phone_number: z
      .string()
      .trim()
      .min(7, 'Please enter a valid phone number.')
      .max(25)
      .regex(/^[+0-9()\-\s]+$/, 'Please enter a valid phone number.'),
    first_choice_team: z.enum(VOLUNTEER_TEAMS),
    second_choice_team: z.enum(VOLUNTEER_TEAMS),
    has_prior_experience: z.boolean(),
    previous_experience: z.string().trim().max(1500).default(''),
  })
  .refine((d) => d.first_choice_team !== d.second_choice_team, {
    message: 'Please select two different volunteer teams.',
    path: ['second_choice_team'],
  });

const statusUpdateSchema = z.object({
  application_status: z.enum(APPLICATION_STATUSES),
});

const interestSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone_number: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25)
    .regex(/^[+0-9()\-\s]+$/, 'Please enter a valid phone number.'),
  preferred_track: z.enum([
    'Web Development',
    'Artificial Intelligence',
    'Prompt Engineering',
    'Video Editing',
    'Graphic Design',
    'Barbing',
    'Cake Production',
  ]),
});

const contactSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: z.string().trim().min(2, 'Please enter a subject.').max(140),
  message: z.string().trim().min(10, 'Please share a bit more detail (at least 10 characters).').max(2500),
});

const passwordSetupSchema = z.object({
  password: z.string().min(8, 'Passcode must be at least 8 characters.').max(128),
});

const passwordLoginSchema = z.object({
  password: z.string().min(1, 'Please enter your organiser passcode.').max(128),
});

// CSV formula-injection neutralization & RFC 4180 escaping
function safeCsvCell(value: string): string {
  const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

// Parse team input inside WhatsApp conversation
function parseTeamChoice(input: string): VolunteerTeam | null {
  const trimmed = input.trim().toLowerCase();
  if (trimmed === '1' || trimmed.includes('media') || trimmed.includes('publicity')) {
    return 'Media/Publicity Team';
  }
  if (trimmed === '2' || trimmed.includes('community')) {
    return 'Community Management Team';
  }
  if (trimmed === '3' || trimmed.includes('partner')) {
    return 'Partnership Relationship Team';
  }
  if (trimmed === '4' || trimmed.includes('logistic') || trimmed.includes('operation')) {
    return 'Logistics and Operations Team';
  }
  return null;
}

const TEAM_MENU = [
  '1. Media/Publicity Team',
  '2. Community Management Team',
  '3. Partnership Relationship Team',
  '4. Logistics and Operations Team',
].join('\n');

async function sendWhatsAppReply(to: string, body: string): Promise<void> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!token || !phoneNumberId) {
    return;
  }
  const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body },
    }),
  });
  if (!resp.ok) {
    console.error('WhatsApp Cloud API outbound error:', resp.status);
  }
}

async function handleWhatsAppIncomingMessage(from: string, rawText: string): Promise<void> {
  const text = rawText.trim();
  if (!text) return;

  const lower = text.toLowerCase();
  if (lower === 'reset' || lower === 'restart' || lower === 'cancel') {
    delete store.whatsappSessions[from];
    saveStore(store);
    await sendWhatsAppReply(
      from,
      'Your draft application has been cleared. Send "VOLUNTEER" anytime to start a new Creative Summit 3.0 application.',
    );
    return;
  }

  let session = store.whatsappSessions[from];
  if (!session) {
    session = {
      phone_number: from,
      step: 'full_name',
      draft: {},
      updated_at: new Date().toISOString(),
    };
    store.whatsappSessions[from] = session;
    saveStore(store);
    await sendWhatsAppReply(
      from,
      'Welcome to Creative Summit 3.0 Volunteer Recruitment.\n\nWe will collect 5 quick details. First, what is your full name?',
    );
    return;
  }

  if (session.step === 'full_name') {
    if (text.length < 2 || text.length > 120) {
      await sendWhatsAppReply(from, 'Please reply with your full name (2 to 120 characters).');
      return;
    }
    session.draft.full_name = text;
    session.step = 'phone_number';
    session.updated_at = new Date().toISOString();
    saveStore(store);
    await sendWhatsAppReply(
      from,
      `Thanks, ${text}. What is the best phone number to reach you on? (e.g. +234 808 000 0000)`,
    );
    return;
  }

  if (session.step === 'phone_number') {
    if (!/^[+0-9()\-\s]{7,25}$/.test(text)) {
      await sendWhatsAppReply(from, 'Please enter a valid phone number including digits.');
      return;
    }
    session.draft.phone_number = text;
    session.step = 'first_choice_team';
    session.updated_at = new Date().toISOString();
    saveStore(store);
    await sendWhatsAppReply(
      from,
      `Choose your first-choice volunteer team (reply 1–4):\n\n${TEAM_MENU}`,
    );
    return;
  }

  if (session.step === 'first_choice_team') {
    const team = parseTeamChoice(text);
    if (!team) {
      await sendWhatsAppReply(from, `Please reply with 1, 2, 3, or 4:\n\n${TEAM_MENU}`);
      return;
    }
    session.draft.first_choice_team = team;
    session.step = 'second_choice_team';
    session.updated_at = new Date().toISOString();
    saveStore(store);
    await sendWhatsAppReply(
      from,
      `Got it — first choice: ${team}.\n\nNow choose a different second-choice team (reply 1–4):\n\n${TEAM_MENU}`,
    );
    return;
  }

  if (session.step === 'second_choice_team') {
    const team = parseTeamChoice(text);
    if (!team) {
      await sendWhatsAppReply(from, `Please reply with 1, 2, 3, or 4:\n\n${TEAM_MENU}`);
      return;
    }
    if (team === session.draft.first_choice_team) {
      await sendWhatsAppReply(
        from,
        `Your second choice must be different from ${team}. Please reply with another team (1–4):\n\n${TEAM_MENU}`,
      );
      return;
    }
    session.draft.second_choice_team = team;
    session.step = 'previous_experience';
    session.updated_at = new Date().toISOString();
    saveStore(store);
    await sendWhatsAppReply(
      from,
      'Have you volunteered at an event or worked with a team before? Please share a brief summary of your experience (or reply "No" if this is your first time).',
    );
    return;
  }

  if (session.step === 'previous_experience') {
    const hasPrior = !/^(no|none|n\/a|first time)$/i.test(text);
    const now = new Date().toISOString();
    const record: VolunteerApplication = {
      id: crypto.randomUUID(),
      full_name: session.draft.full_name || 'Applicant',
      phone_number: session.draft.phone_number || from,
      first_choice_team: session.draft.first_choice_team || 'Community Management Team',
      second_choice_team: session.draft.second_choice_team || 'Logistics and Operations Team',
      has_prior_experience: hasPrior,
      previous_experience: hasPrior ? text.slice(0, 1500) : 'No prior volunteering experience noted.',
      application_status: 'Pending',
      source: 'whatsapp_cloud_api',
      created_at: now,
      updated_at: now,
    };
    store.volunteers.unshift(record);
    delete store.whatsappSessions[from];
    saveStore(store);
    await sendWhatsAppReply(
      from,
      `Thank you, ${record.full_name}. Your volunteer application for Creative Summit 3.0 has been received.\n\nFirst choice: ${record.first_choice_team}\nSecond choice: ${record.second_choice_team}\n\nOur organising team will review applications and reach out via WhatsApp.`,
    );
  }
}

interface RawBodyRequest extends Request {
  rawBody?: Buffer;
}

function requireOrganiser(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Organiser sign-in is required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
    return;
  }
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(
    express.json({
      limit: '1mb',
      verify: (req: RawBodyRequest, _res, buf) => {
        req.rawBody = buf;
      },
    }),
  );

  // Public status (no secrets exposed)
  app.get('/api/public/status', (_req, res) => {
    res.json({
      whatsappConfigured: isWhatsAppFullyConfigured(),
    });
  });

  // Public submission endpoints
  app.post('/api/volunteers', (req, res) => {
    const parsed = volunteerCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid application details.',
      });
      return;
    }
    const now = new Date().toISOString();
    const record: VolunteerApplication = {
      id: crypto.randomUUID(),
      full_name: parsed.data.full_name,
      phone_number: parsed.data.phone_number,
      first_choice_team: parsed.data.first_choice_team,
      second_choice_team: parsed.data.second_choice_team,
      has_prior_experience: parsed.data.has_prior_experience,
      previous_experience: parsed.data.has_prior_experience
        ? parsed.data.previous_experience || 'Prior experience indicated.'
        : 'No prior volunteering experience noted.',
      application_status: 'Pending',
      source: 'web',
      created_at: now,
      updated_at: now,
    };
    store.volunteers.unshift(record);
    saveStore(store);
    res.status(201).json({
      id: record.id,
      message: 'Your volunteer application has been recorded successfully.',
    });
  });

  app.post('/api/interests', (req, res) => {
    const parsed = interestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid registration details.',
      });
      return;
    }
    const record: InterestRegistration = {
      id: crypto.randomUUID(),
      ...parsed.data,
      created_at: new Date().toISOString(),
    };
    store.interests.unshift(record);
    saveStore(store);
    res.status(201).json({
      id: record.id,
      message: 'Your interest for Creative Summit 3.0 has been registered.',
    });
  });

  app.post('/api/contact', (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid message details.',
      });
      return;
    }
    const record: ContactMessage = {
      id: crypto.randomUUID(),
      ...parsed.data,
      created_at: new Date().toISOString(),
    };
    store.messages.unshift(record);
    saveStore(store);
    res.status(201).json({
      id: record.id,
      message: 'Thank you for reaching out. Your message has been received.',
    });
  });

  // Official WhatsApp Business Cloud API Webhook
  app.get('/api/webhooks/whatsapp', (req, res) => {
    const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN?.trim();
    if (!verifyToken) {
      res.status(503).send('WhatsApp webhook verification token is not configured.');
      return;
    }
    const mode = typeof req.query['hub.mode'] === 'string' ? req.query['hub.mode'] : '';
    const token =
      typeof req.query['hub.verify_token'] === 'string' ? req.query['hub.verify_token'] : '';
    const challenge =
      typeof req.query['hub.challenge'] === 'string' ? req.query['hub.challenge'] : '';

    if (mode === 'subscribe' && timingSafeStringEqual(token, verifyToken)) {
      res.status(200).send(challenge);
      return;
    }
    res.status(403).send('Verification failed');
  });

  app.post('/api/webhooks/whatsapp', async (req: RawBodyRequest, res) => {
    const appSecret = process.env.WHATSAPP_APP_SECRET?.trim();
    if (!isWhatsAppFullyConfigured()) {
      res.status(503).json({
        error: 'WhatsApp Business Cloud API credentials are not configured on this server.',
      });
      return;
    }
    if (appSecret) {
      const sigHeader = req.headers['x-hub-signature-256'];
      if (typeof sigHeader !== 'string' || !sigHeader.startsWith('sha256=') || !req.rawBody) {
        res.status(401).json({ error: 'Missing webhook signature.' });
        return;
      }
      const expected =
        'sha256=' +
        crypto.createHmac('sha256', appSecret).update(req.rawBody).digest('hex');
      if (!timingSafeStringEqual(sigHeader, expected)) {
        res.status(401).json({ error: 'Invalid webhook signature.' });
        return;
      }
    }

    try {
      const entries = Array.isArray(req.body?.entry) ? req.body.entry : [];
      for (const entry of entries) {
        const changes = Array.isArray(entry?.changes) ? entry.changes : [];
        for (const change of changes) {
          const messages = Array.isArray(change?.value?.messages)
            ? change.value.messages
            : [];
          for (const msg of messages) {
            if (msg?.type === 'text' && typeof msg.from === 'string' && typeof msg.text?.body === 'string') {
              await handleWhatsAppIncomingMessage(msg.from, msg.text.body);
            }
          }
        }
      }
      res.status(200).json({ received: true });
    } catch (err) {
      console.error('WhatsApp webhook processing error:', err);
      res.status(500).json({ error: 'Failed to process incoming message.' });
    }
  });

  // Organiser Authentication Endpoints
  app.get('/api/admin/status', (_req, res) => {
    res.json({
      authMode: getAuthMode(),
      whatsappConfigured: isWhatsAppFullyConfigured(),
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    if (getAuthMode() !== 'setup_required') {
      res.status(403).json({
        error: 'Organiser passcode is already configured. Please sign in instead.',
      });
      return;
    }
    const parsed = passwordSetupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid passcode.',
      });
      return;
    }
    store.adminPasswordHash = hashPassword(parsed.data.password);
    saveStore(store);
    const token = signSessionToken('organiser');
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const mode = getAuthMode();
    if (mode === 'setup_required') {
      res.status(409).json({
        error: 'Organiser access has not been claimed yet. Set up your passcode first.',
      });
      return;
    }
    const parsed = passwordLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please enter your passcode.',
      });
      return;
    }
    const envPass = getEnvOrganiserPassword();
    let valid = false;
    if (envPass) {
      valid = timingSafeStringEqual(parsed.data.password, envPass);
    } else if (store.adminPasswordHash) {
      valid = verifyPasswordHash(parsed.data.password, store.adminPasswordHash);
    }
    if (!valid) {
      res.status(401).json({ error: 'Incorrect organiser passcode.' });
      return;
    }
    const token = signSessionToken('organiser');
    res.json({ token });
  });

  app.post('/api/admin/logout', (_req, res) => {
    res.json({ ok: true });
  });

  // Protected Organiser Dashboard Routes
  app.get('/api/admin/volunteers', requireOrganiser, (req, res) => {
    const search =
      typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';
    const team = typeof req.query.team === 'string' ? req.query.team.trim() : '';
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';

    const filtered = store.volunteers.filter((v) => {
      if (search) {
        const hay = `${v.full_name} ${v.phone_number} ${v.first_choice_team} ${v.second_choice_team}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      if (team && team !== 'all' && v.first_choice_team !== team) {
        return false;
      }
      if (status && status !== 'all' && v.application_status !== status) {
        return false;
      }
      return true;
    });

    const stats = {
      total: store.volunteers.length,
      pending: store.volunteers.filter((v) => v.application_status === 'Pending').length,
      reviewing: store.volunteers.filter((v) => v.application_status === 'Reviewing').length,
      accepted: store.volunteers.filter((v) => v.application_status === 'Accepted').length,
      rejected: store.volunteers.filter((v) => v.application_status === 'Rejected').length,
      teamsCount: VOLUNTEER_TEAMS.length,
    };

    const teamBreakdown = VOLUNTEER_TEAMS.map((teamName) => ({
      team: teamName,
      firstChoice: store.volunteers.filter((v) => v.first_choice_team === teamName).length,
      secondChoice: store.volunteers.filter((v) => v.second_choice_team === teamName).length,
      accepted: store.volunteers.filter(
        (v) => v.first_choice_team === teamName && v.application_status === 'Accepted',
      ).length,
    }));

    res.json({
      applications: filtered,
      stats,
      teamBreakdown,
      interestsCount: store.interests.length,
      messagesCount: store.messages.length,
      whatsappConfigured: isWhatsAppFullyConfigured(),
    });
  });

  app.patch('/api/admin/volunteers/:id', requireOrganiser, (req, res) => {
    const id = req.params.id;
    const parsed = statusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid application status.' });
      return;
    }
    const target = store.volunteers.find((v) => v.id === id);
    if (!target) {
      res.status(404).json({ error: 'Application not found.' });
      return;
    }
    target.application_status = parsed.data.application_status;
    target.updated_at = new Date().toISOString();
    saveStore(store);
    res.json({ application: target });
  });

  app.get('/api/admin/volunteers/export', requireOrganiser, (_req, res) => {
    const headers = [
      'ID',
      'Full Name',
      'Phone Number',
      'First Choice Team',
      'Second Choice Team',
      'Prior Experience',
      'Experience Details',
      'Status',
      'Source',
      'Applied At',
      'Updated At',
    ];
    const rows = store.volunteers.map((v) =>
      [
        v.id,
        v.full_name,
        v.phone_number,
        v.first_choice_team,
        v.second_choice_team,
        v.has_prior_experience ? 'Yes' : 'No',
        v.previous_experience,
        v.application_status,
        v.source,
        v.created_at,
        v.updated_at,
      ]
        .map(safeCsvCell)
        .join(','),
    );
    const csv = [headers.map(safeCsvCell).join(','), ...rows].join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="creatives-summit-3-volunteers.csv"',
    );
    res.send(csv);
  });

  app.get('/api/admin/interests', requireOrganiser, (_req, res) => {
    res.json({ interests: store.interests });
  });

  app.get('/api/admin/messages', requireOrganiser, (_req, res) => {
    res.json({ messages: store.messages });
  });

  // Frontend Vite middleware in dev / static dist in prod
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Creative Summit 3.0 server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
