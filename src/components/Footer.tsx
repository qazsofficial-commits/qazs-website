import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SERVICES } from '../data/siteData';
import { SectionReveal } from './ScrollMotion';

function getSafeExternalUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function Footer() {
  // Only render a direct mailto link when explicitly configured via VITE_CONTACT_EMAIL
  const configuredEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim();

  // Render social links strictly when actual valid URLs are configured
  const configuredSocials = [
    {
      label: 'LinkedIn',
      href: getSafeExternalUrl(import.meta.env.VITE_SOCIAL_LINKEDIN_URL as string | undefined),
    },
    {
      label: 'GitHub',
      href: getSafeExternalUrl(import.meta.env.VITE_SOCIAL_GITHUB_URL as string | undefined),
    },
    {
      label: 'X',
      href: getSafeExternalUrl(import.meta.env.VITE_SOCIAL_X_URL as string | undefined),
    },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  const highlightedServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#080E1B] border-t border-white/10 pt-10 pb-10">
      <SectionReveal yOffset={18} className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              data-cursor="nav"
              className="inline-block font-display text-lg font-bold tracking-[0.14em] text-white hover:text-[#59A5FF] transition-colors"
            >
              QAZS
            </Link>
            <p className="text-sm font-medium text-[#59A5FF]">
              Engineering the Future.
            </p>
            <p className="text-sm text-[#A6B4CA] leading-[1.68] max-w-xs">
              An emerging technology business focused on digital engineering, software
              development, mobile applications, practical AI automation, and visual identity.
            </p>

            {configuredSocials.length > 0 && (
              <div className="pt-2 flex items-center gap-5">
                {configuredSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="external"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A6B4CA] hover:text-white transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-white">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    data-cursor="nav"
                    className="text-sm text-[#A6B4CA] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services â€” Curated Direct Route Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-white">
              SERVICES
            </h3>
            <ul className="space-y-2.5">
              {highlightedServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.path}
                    data-cursor="nav"
                    className="text-sm text-[#A6B4CA] hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  data-cursor="nav"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#59A5FF] hover:text-white transition-colors"
                >
                  <span>View All 12 Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal Routes */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-white">
                CONTACT
              </h3>
              {configuredEmail ? (
                <p className="text-sm text-[#A6B4CA]">
                  <a
                    href={`mailto:${configuredEmail}`}
                    data-cursor="external"
                    className="hover:text-white transition-colors"
                  >
                    {configuredEmail}
                  </a>
                </p>
              ) : (
                <p className="text-sm text-[#A6B4CA] leading-relaxed">
                  Submit project requirements directly through our online inquiry desk.
                </p>
              )}
              <Link
                to="/contact"
                data-cursor="nav"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#59A5FF] hover:text-white transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-white">
                LEGAL
              </h3>
              <div className="flex flex-col items-start gap-2">
                <Link
                  to="/privacy"
                  data-cursor="nav"
                  className="text-sm text-[#A6B4CA] hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  data-cursor="nav"
                  className="text-sm text-[#A6B4CA] hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  to="/cookies"
                  data-cursor="nav"
                  className="text-sm text-[#A6B4CA] hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A6B4CA]">
          <p>Â© {new Date().getFullYear()} QAZS. All rights reserved.</p>
          <p>
            Introductory pricing estimates exclude third-party hosting, domain, and API fees.
          </p>
        </div>
      </SectionReveal>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mt-5 text-center">
        <p className="text-[11px] tracking-[0.16em] text-[#8FA2BD]">
          ✦ &nbsp; MERRY CHRISTMAS FROM THE QAZS TEAM &nbsp; ✦
        </p>
      </div>
    </footer>
  );
}




