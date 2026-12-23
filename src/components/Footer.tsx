import { Calendar, MessageCircle, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUMMIT_BRAND } from '../data/summit';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Founder', to: '/founder' },
  { label: 'Experience', to: '/experience' },
  { label: 'Tracks', to: '/tracks' },
  { label: 'Editions', to: '/editions' },
  { label: 'Speakers', to: '/speakers' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#000E7A] text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        {/* Top Row: Brand + Theme tag on left, horizontal links on right */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-display text-[22px] sm:text-[24px] font-bold tracking-tight text-white"
            >
              <BrandLogo className="h-11 w-11 shrink-0" />
              <span>{SUMMIT_BRAND.name}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-md bg-[#FFDF00] px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-[#000E7A]">
                THEME:
              </span>
              <span className="font-display text-[14px] sm:text-[15px] font-semibold italic tracking-wide text-white/92">
                {SUMMIT_BRAND.headline}. {SUMMIT_BRAND.tagline.toUpperCase()}
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-medium"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-white/85 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/volunteer"
              className="text-[#FFDF00] font-semibold hover:text-white transition-colors"
            >
              Volunteer
            </Link>
          </nav>
        </div>

        {/* Rounded Translucent Event Summary Pill Bar echoing reset2027 */}
        <div className="mt-10 rounded-2xl sm:rounded-full bg-white/8 px-6 py-4 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-center gap-x-8 gap-y-3 text-[13px] sm:text-[14px] font-medium tracking-wide text-white/90">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#FFDF00]" />
            <span>
              <span className="text-white/65">VENUE: </span>
              <strong className="text-white">{SUMMIT_BRAND.venue.toUpperCase()}</strong>
            </span>
          </span>

          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#FFDF00]" />
            <span>
              <span className="text-white/65">DATE: </span>
              <strong className="text-white">{SUMMIT_BRAND.eventDate.toUpperCase()}</strong>
            </span>
          </span>

          <a
            href={SUMMIT_BRAND.whatsappUrl(
              'Hello Creative Summit 3.0 team, I would like to make an inquiry.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#FFDF00] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#FFDF00]" />
            <span>
              <span className="text-white/65">WHATSAPP: </span>
              <strong className="text-white">{SUMMIT_BRAND.whatsappDisplay}</strong>
            </span>
          </a>
        </div>

        {/* Bottom Copyright & Organiser link */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[14px] text-white/75">
          <p>&copy; {new Date().getFullYear()} {SUMMIT_BRAND.name}. All rights reserved.</p>
          <Link
            to="/admin/volunteers"
            className="text-white/75 hover:text-[#FFDF00] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            Organiser Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
