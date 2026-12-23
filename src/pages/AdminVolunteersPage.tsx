import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  Inbox,
  LayoutGrid,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { EASE_OUT_EXPO } from '../components/motion';
import {
  APPLICATION_STATUSES,
  SUMMIT_BRAND,
  VOLUNTEER_TEAMS,
  type ApplicationStatus,
  type VolunteerTeamName,
} from '../data/summit';

interface VolunteerRecord {
  id: string;
  full_name: string;
  phone_number: string;
  first_choice_team: VolunteerTeamName;
  second_choice_team: VolunteerTeamName;
  has_prior_experience: boolean;
  previous_experience: string;
  application_status: ApplicationStatus;
  source: 'whatsapp_cloud_api' | 'web';
  created_at: string;
  updated_at: string;
}

interface DashboardStats {
  total: number;
  pending: number;
  reviewing: number;
  accepted: number;
  rejected: number;
  teamsCount: number;
}

interface TeamBreakdown {
  team: VolunteerTeamName;
  firstChoice: number;
  secondChoice: number;
  accepted: number;
}

interface InterestRecord {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  preferred_track: string;
  created_at: string;
}

interface MessageRecord {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

type AdminTab = 'applications' | 'teams' | 'interests' | 'messages';
type AuthMode = 'loading' | 'setup_required' | 'env' | 'configured';

function statusTextStyle(status: ApplicationStatus): string {
  switch (status) {
    case 'Accepted':
      return 'text-[#005AC6] font-semibold';
    case 'Reviewing':
      return 'text-[#000E7A] font-semibold';
    case 'Rejected':
      return 'text-[#4A5578] line-through';
    default:
      return 'text-[#070E3B] font-medium';
  }
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function AdminVolunteersPage() {
  // Token kept strictly in React memory (never persisted to localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>('loading');

  // Login / first-run setup state
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('applications');
  const [applications, setApplications] = useState<VolunteerRecord[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    pending: 0,
    reviewing: 0,
    accepted: 0,
    rejected: 0,
    teamsCount: 4,
  });
  const [teamBreakdown, setTeamBreakdown] = useState<TeamBreakdown[]>([]);
  const [interests, setInterests] = useState<InterestRecord[]>([]);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [interestsCount, setInterestsCount] = useState(0);
  const [messagesCount, setMessagesCount] = useState(0);

  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [teamFilter, setTeamFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedApp, setSelectedApp] = useState<VolunteerRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((data: { authMode: AuthMode }) => {
        if (!active) return;
        setAuthMode(data.authMode);
      })
      .catch(() => {
        if (active) setAuthMode('configured');
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchDashboardData = useCallback(
    async (authToken: string) => {
      setLoadingData(true);
      setDataError(null);
      try {
        const params = new URLSearchParams();
        if (search.trim()) params.set('search', search.trim());
        if (teamFilter !== 'all') params.set('team', teamFilter);
        if (statusFilter !== 'all') params.set('status', statusFilter);

        const resp = await fetch(`/api/admin/volunteers?${params.toString()}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (resp.status === 401) {
          setToken(null);
          return;
        }
        if (!resp.ok) {
          throw new Error('Could not load volunteer applications.');
        }
        const data = (await resp.json()) as {
          applications: VolunteerRecord[];
          stats: DashboardStats;
          teamBreakdown: TeamBreakdown[];
          interestsCount: number;
          messagesCount: number;
          whatsappConfigured: boolean;
        };
        setApplications(data.applications);
        setStats(data.stats);
        setTeamBreakdown(data.teamBreakdown);
        setInterestsCount(data.interestsCount);
        setMessagesCount(data.messagesCount);
      } catch (err) {
        setDataError(
          err instanceof Error ? err.message : 'Unable to load dashboard data.',
        );
      } finally {
        setLoadingData(false);
      }
    },
    [search, teamFilter, statusFilter],
  );

  const fetchSecondaryTabs = useCallback(async (authToken: string, tab: AdminTab) => {
    try {
      if (tab === 'interests') {
        const resp = await fetch('/api/admin/interests', {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (resp.ok) {
          const data = (await resp.json()) as { interests: InterestRecord[] };
          setInterests(data.interests);
        }
      }
      if (tab === 'messages') {
        const resp = await fetch('/api/admin/messages', {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (resp.ok) {
          const data = (await resp.json()) as { messages: MessageRecord[] };
          setMessages(data.messages);
        }
      }
    } catch {
      // Keep non-blocking
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    fetchDashboardData(token);
  }, [token, fetchDashboardData]);

  useEffect(() => {
    if (!token) return;
    if (activeTab === 'interests' || activeTab === 'messages') {
      fetchSecondaryTabs(token, activeTab);
    }
  }, [token, activeTab, fetchSecondaryTabs]);

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 8) {
      setAuthError('Passcode must be at least 8 characters long.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const resp = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await resp.json()) as { token?: string; error?: string };
      if (!resp.ok || !data.token) {
        setAuthError(data.error || 'Could not save organiser passcode.');
        return;
      }
      setAuthMode('configured');
      setToken(data.token);
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch {
      setAuthError('Connection error. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const resp = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await resp.json()) as { token?: string; error?: string };
      if (!resp.ok || !data.token) {
        setAuthError(data.error || 'Invalid organiser passcode.');
        return;
      }
      setToken(data.token);
      setPasswordInput('');
    } catch {
      setAuthError('Connection error. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setToken(null);
    setApplications([]);
    setSelectedApp(null);
  };

  const handleStatusChange = async (id: string, nextStatus: ApplicationStatus) => {
    if (!token) return;
    setUpdatingId(id);
    try {
      const resp = await fetch(`/api/admin/volunteers/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ application_status: nextStatus }),
      });
      if (resp.status === 401) {
        setToken(null);
        return;
      }
      if (!resp.ok) {
        showToast('Could not update status.');
        return;
      }
      const data = (await resp.json()) as { application: VolunteerRecord };
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? data.application : a)),
      );
      if (selectedApp?.id === id) {
        setSelectedApp(data.application);
      }
      fetchDashboardData(token);
      showToast(`Status updated to ${nextStatus}`);
    } catch {
      showToast('Connection error while updating status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = async () => {
    if (!token) return;
    try {
      const resp = await fetch('/api/admin/volunteers/export', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.status === 401) {
        setToken(null);
        return;
      }
      if (!resp.ok) {
        showToast('Export failed.');
        return;
      }
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'creatives-summit-3-volunteers.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('CSV export downloaded');
    } catch {
      showToast('Unable to export CSV right now.');
    }
  };

  // Unauthenticated view: First-Run Setup OR Sign In
  if (!token) {
    return (
      <div className="min-h-screen bg-[#000E7A] text-white flex flex-col justify-between p-5 sm:p-10">
        <div className="mx-auto w-full max-w-6xl flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[14px] font-medium text-white/88 hover:text-[#FFDF00] transition-colors"
          >
            <BrandLogo className="h-8 w-8 shrink-0" />
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {SUMMIT_BRAND.name}</span>
          </Link>
          <span className="font-mono text-[12px] text-white/65">Private Organiser Access</span>
        </div>

        <main className="mx-auto my-12 w-full max-w-md bg-white p-7 sm:p-9 text-[#070E3B]">
          {authMode === 'loading' ? (
            <div className="py-12 flex items-center justify-center gap-3 text-[#4A5578]">
              <Loader2 className="h-5 w-5 animate-spin text-[#005AC6]" />
              <span className="text-[14px]">Checking access...</span>
            </div>
          ) : authMode === 'setup_required' ? (
            <form onSubmit={handleSetup} className="space-y-5">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#F5F7FC] text-[#000E7A]">
                  <Lock className="h-5 w-5" />
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#000E7A]">
                  Set Organiser Passcode
                </h1>
                <p className="text-[14px] leading-relaxed text-[#4A5578]">
                  First-run setup: create your private dashboard passcode. It is hashed on the
                  server and locks setup immediately once saved.
                </p>
              </div>

              <div>
                <label
                  htmlFor="setup-password"
                  className="block text-[13px] font-medium text-[#070E3B] mb-1.5"
                >
                  New organiser passcode (min 8 characters)
                </label>
                <input
                  id="setup-password"
                  type="password"
                  required
                  minLength={8}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full rounded-sm bg-[#F5F7FC] px-4 py-3 text-[16px]"
                />
              </div>

              <div>
                <label
                  htmlFor="setup-confirm"
                  className="block text-[14px] font-medium text-[#070E3B] mb-1.5"
                >
                  Confirm passcode
                </label>
                <input
                  id="setup-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full rounded-sm bg-[#F5F7FC] px-4 py-3 text-[16px]"
                />
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-sm bg-[#FFDF00]/30 px-3.5 py-2.5 text-[13px] font-medium text-[#000E7A]"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#000E7A] text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Create Passcode &amp; Open Dashboard</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#F5F7FC] text-[#000E7A]">
                  <Lock className="h-5 w-5" />
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#000E7A]">
                  Organiser Sign In
                </h1>
                <p className="text-[14px] leading-relaxed text-[#4A5578]">
                  Enter your authorised passcode to review Creative Summit 3.0 volunteer
                  applications.
                </p>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-[13px] font-medium text-[#070E3B] mb-1.5"
                >
                  Organiser passcode
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full rounded-sm bg-[#F5F7FC] px-4 py-3 text-[16px]"
                />
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-sm bg-[#FFDF00]/30 px-3.5 py-2.5 text-[13px] font-medium text-[#000E7A]"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#000E7A] text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Sign In</span>
              </button>
            </form>
          )}
        </main>

        <div className="mx-auto w-full max-w-6xl text-[12px] text-white/55">
          Volunteer data is never exposed publicly. Access is verified on the server.
        </div>
      </div>
    );
  }

  // Authenticated Organiser Dashboard
  return (
    <div className="min-h-screen bg-[#F5F7FC] text-[#070E3B] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#000E7A] text-white shrink-0 flex flex-col justify-between p-5 lg:p-6">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
          >
            <BrandLogo className="h-9 w-9 shrink-0" />
            <span>{SUMMIT_BRAND.name}</span>
          </Link>
          <p className="mt-2 text-[12px] font-semibold text-[#FFDF00]">Organiser Dashboard</p>

          <nav aria-label="Dashboard navigation" className="mt-6 lg:mt-10 flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {(
              [
                { id: 'applications', label: 'Applications', icon: Users, count: stats.total },
                { id: 'teams', label: 'Teams Overview', icon: LayoutGrid, count: stats.teamsCount },
                { id: 'interests', label: 'Summit Interest', icon: Inbox, count: interestsCount },
                { id: 'messages', label: 'Messages', icon: Mail, count: messagesCount },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-3 rounded-sm px-3.5 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#005AC6] text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-[12px] tabular-nums opacity-85">
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block pt-6 mt-8 space-y-4">
          <div className="text-[13px] text-white/80 leading-relaxed">
            <p className="font-semibold text-white">WhatsApp Channel</p>
            <p className="mt-0.5 text-[#FFDF00]">Direct link active · {SUMMIT_BRAND.whatsappDisplay}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-sm px-3.5 py-2 text-[14px] font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-4">
          <div>
            <p className="text-[12px] font-medium text-[#005AC6]">
              Admin / Volunteers
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#000E7A]">
              {activeTab === 'applications'
                ? 'Volunteer Applications'
                : activeTab === 'teams'
                  ? 'Volunteer Teams Overview'
                  : activeTab === 'interests'
                    ? 'Summit Interest Registrations'
                    : 'Contact Messages'}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#000E7A] px-4 text-[13px] font-semibold text-white hover:bg-[#005AC6] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex lg:hidden min-h-[42px] items-center justify-center gap-1.5 rounded-sm bg-white px-3.5 text-[14px] font-medium text-[#070E3B] cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Out</span>
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Applications', value: stats.total },
            { label: 'Pending Review', value: stats.pending },
            { label: 'Accepted Applications', value: stats.accepted },
            { label: 'Volunteer Teams', value: stats.teamsCount },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white p-6">
              <p className="text-[12px] font-medium text-[#4A5578]">{kpi.label}</p>
              <p className="mt-2 font-mono text-3xl font-medium text-[#000E7A] tabular-nums">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {dataError && (
          <p role="alert" className="mt-6 rounded-sm bg-[#FFDF00]/30 px-4 py-3 text-[14px] text-[#000E7A]">
            {dataError}
          </p>
        )}

        {/* TAB: APPLICATIONS */}
        {activeTab === 'applications' && (
          <div className="mt-8 space-y-5">
            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5578]" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search applicants by name or phone..."
                  className="w-full rounded-sm bg-white pl-10 pr-4 py-3 text-[15px] text-[#070E3B]"
                />
              </div>

              <select
                aria-label="Filter by first-choice team"
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="rounded-sm bg-white px-4 py-3 text-[15px] text-[#070E3B]"
              >
                <option value="all">All teams</option>
                {VOLUNTEER_TEAMS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by application status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-sm bg-white px-4 py-3 text-[15px] text-[#070E3B]"
              >
                <option value="all">All statuses</option>
                {APPLICATION_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Table Container */}
            <div className="bg-white overflow-x-auto">
              {loadingData && applications.length === 0 ? (
                <div className="p-8 space-y-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-11 w-full bg-[#F5F7FC] animate-pulse" />
                  ))}
                </div>
              ) : applications.length === 0 ? (
                <div className="py-16 px-6 text-center space-y-2">
                  <p className="font-display text-xl font-bold text-[#000E7A]">
                    No applications found
                  </p>
                  <p className="text-[14px] text-[#4A5578] max-w-md mx-auto">
                    {search || teamFilter !== 'all' || statusFilter !== 'all'
                      ? 'Try clearing your search or filter selections.'
                      : 'Completed volunteer applications from the website form and official WhatsApp webhook will appear here.'}
                  </p>
                </div>
              ) : (
                <table className="w-full min-w-[780px] text-left">
                  <thead>
                    <tr className="bg-[#EEF2FA] text-[13px] font-semibold text-[#3A4465]">
                      <th className="py-3.5 px-4">Applicant</th>
                      <th className="py-3.5 px-4">First Choice</th>
                      <th className="py-3.5 px-4">Second Choice</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="text-[15px]">
                    {applications.map((app) => (
                      <tr
                        key={app.id}
                        className="odd:bg-white even:bg-[#F8FAFE] hover:bg-[#EEF2FA] transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#000E7A]">{app.full_name}</p>
                          <p className="font-mono text-[13px] text-[#3A4465] tabular-nums">
                            {app.phone_number}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-[#070E3B]">{app.first_choice_team}</td>
                        <td className="py-3.5 px-4 text-[#3A4465]">{app.second_choice_team}</td>
                        <td className="py-3.5 px-4 font-mono text-[13px] text-[#3A4465] tabular-nums whitespace-nowrap">
                          {formatDate(app.created_at)}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`Update status for ${app.full_name}`}
                            disabled={updatingId === app.id}
                            value={app.application_status}
                            onChange={(e) =>
                              handleStatusChange(app.id, e.target.value as ApplicationStatus)
                            }
                            className={`rounded-sm bg-[#F5F7FC] px-3 py-1.5 text-[14px] ${statusTextStyle(
                              app.application_status,
                            )} cursor-pointer`}
                          >
                            {APPLICATION_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedApp(app)}
                            className="text-[13px] font-semibold text-[#005AC6] hover:text-[#000E7A] cursor-pointer"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* TAB: TEAMS OVERVIEW */}
        {activeTab === 'teams' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {teamBreakdown.map((item) => (
              <div key={item.team} className="bg-white p-6 space-y-4">
                <h2 className="font-display text-xl font-bold text-[#000E7A]">{item.team}</h2>
                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div>
                    <p className="text-[12px] text-[#4A5578]">1st Choice</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-[#000E7A] tabular-nums">
                      {item.firstChoice}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#4A5578]">2nd Choice</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-[#4A5578] tabular-nums">
                      {item.secondChoice}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#4A5578]">Accepted</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-[#005AC6] tabular-nums">
                      {item.accepted}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: INTEREST REGISTRATIONS */}
        {activeTab === 'interests' && (
          <div className="mt-8 bg-white overflow-x-auto">
            {interests.length === 0 ? (
              <div className="py-16 px-6 text-center">
                <p className="font-display text-xl font-bold text-[#000E7A]">
                  No interest registrations yet
                </p>
                <p className="mt-1 text-[15px] text-[#3A4465]">
                  Attendees who submit the Register Interest modal will appear here.
                </p>
              </div>
            ) : (
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="bg-[#EEF2FA] text-[13px] font-semibold text-[#3A4465]">
                    <th className="py-3.5 px-4">Name</th>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Phone</th>
                    <th className="py-3.5 px-4">Preferred Track</th>
                    <th className="py-3.5 px-4">Date</th>
                  </tr>
                </thead>
                <tbody className="text-[15px]">
                  {interests.map((item) => (
                    <tr key={item.id} className="odd:bg-white even:bg-[#F8FAFE]">
                      <td className="py-3.5 px-4 font-semibold text-[#000E7A]">{item.full_name}</td>
                      <td className="py-3.5 px-4 text-[#3A4465]">{item.email}</td>
                      <td className="py-3.5 px-4 font-mono text-[13px] tabular-nums">
                        {item.phone_number}
                      </td>
                      <td className="py-3.5 px-4 text-[#005AC6] font-medium">
                        {item.preferred_track}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[13px] text-[#3A4465] tabular-nums">
                        {formatDate(item.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* TAB: MESSAGES */}
        {activeTab === 'messages' && (
          <div className="mt-8 space-y-4">
            {messages.length === 0 ? (
              <div className="bg-white py-16 px-6 text-center">
                <p className="font-display text-xl font-bold text-[#000E7A]">
                  No messages yet
                </p>
                <p className="mt-1 text-[15px] text-[#3A4465]">
                  Inquiries sent through the Contact page will appear here.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="bg-white p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-[#000E7A]">{msg.subject}</h2>
                    <span className="font-mono text-[12px] text-[#4A5578] tabular-nums">
                      {formatDate(msg.created_at)}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#005AC6]">
                    {msg.full_name} · {msg.email}
                  </p>
                  <p className="pt-2 text-[14px] leading-relaxed text-[#4A5578]">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* Application Detail Modal */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="app-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedApp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#00084A]/65 p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium text-[#005AC6]">
                    Applied {formatDate(selectedApp.created_at)} ·{' '}
                    {selectedApp.source === 'whatsapp_cloud_api' ? 'WhatsApp' : 'Web Form'}
                  </p>
                  <h2
                    id="app-detail-title"
                    className="mt-1 font-display text-2xl font-bold text-[#000E7A]"
                  >
                    {selectedApp.full_name}
                  </h2>
                  <p className="font-mono text-[13px] text-[#4A5578] tabular-nums">
                    {selectedApp.phone_number}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  aria-label="Close application details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#4A5578] hover:bg-[#F5F7FC] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F5F7FC] p-4">
                <div>
                  <p className="text-[12px] text-[#4A5578]">First-choice team</p>
                  <p className="mt-1 text-[14px] font-semibold text-[#000E7A]">
                    {selectedApp.first_choice_team}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#4A5578]">Second-choice team</p>
                  <p className="mt-1 text-[14px] font-medium text-[#070E3B]">
                    {selectedApp.second_choice_team}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#4A5578]">
                  Previous volunteering experience (
                  {selectedApp.has_prior_experience ? 'Yes' : 'No'})
                </p>
                <p className="mt-2 bg-[#F5F7FC] p-4 text-[14px] leading-relaxed text-[#070E3B]">
                  {selectedApp.previous_experience}
                </p>
              </div>

              <div>
                <label
                  htmlFor="detail-status"
                  className="block text-[12px] font-medium text-[#4A5578] mb-1.5"
                >
                  Application Status
                </label>
                <select
                  id="detail-status"
                  value={selectedApp.application_status}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedApp.id,
                      e.target.value as ApplicationStatus,
                    )
                  }
                  className="w-full rounded-sm bg-[#F5F7FC] px-4 py-3 text-[15px] font-semibold text-[#000E7A]"
                >
                  {APPLICATION_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <a
                  href={`https://wa.me/${selectedApp.phone_number.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#FFDF00] px-4 text-[13px] font-semibold text-[#000E7A] hover:bg-[#F2D100] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="inline-flex min-h-[42px] items-center px-4 text-[14px] font-medium text-[#4A5578] hover:text-[#000E7A] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feedback Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 rounded-sm bg-[#000E7A] px-5 py-3 text-[13px] font-medium text-white"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
