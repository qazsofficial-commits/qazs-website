import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, SERVICES } from '../data/siteData';
import { MagneticButton } from './MagneticButton';
import { QAZS_EASE } from './ScrollMotion';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const dropdownCloseTimerRef = useRef<number>(0);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus whenever route changes
  useEffect(() => {
    setMobileOpen(false);
    setDesktopServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setDesktopServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(dropdownCloseTimerRef.current);
    };
  }, []);

  const isNavItemActive = (path: string): boolean => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const openDesktopDropdown = () => {
    window.clearTimeout(dropdownCloseTimerRef.current);
    setDesktopServicesOpen(true);
  };

  const scheduleCloseDesktopDropdown = () => {
    window.clearTimeout(dropdownCloseTimerRef.current);
    dropdownCloseTimerRef.current = window.setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 140);
  };

  const showSolidBar = scrolled || mobileOpen || !isHome;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
        showSolidBar
          ? 'bg-[#080E1B]/95 border-b border-white/10 shadow-[0_12px_32px_rgba(4,8,18,0.48)]'
          : 'bg-transparent border-b border-transparent shadow-none'
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-[12px] pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d6bd8d]/50 to-transparent" />
      </div>
      <div
        className={`max-w-[1280px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 transition-[height] duration-300 ease-out ${
          scrolled ? 'h-16 lg:h-[64px]' : 'h-16 lg:h-[76px]'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          data-cursor="nav"
          className="font-display text-base sm:text-lg font-bold tracking-[0.14em] text-white whitespace-nowrap shrink-0 hover:text-[#59A5FF] transition-colors"
        >
          QAZS
        </Link>

        {/* Zone 2: Clean Single-Line Multi-Page Navigation Links with Services Dropdown */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.path);

            if ('hasDropdown' in item && item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={openDesktopDropdown}
                  onMouseLeave={scheduleCloseDesktopDropdown}
                >
                  <div className="inline-flex items-center gap-1">
                    <Link
                      to={item.path}
                      data-cursor="nav"
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-[#A6B4CA] hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="qazs-nav-underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#3478F6] shadow-[0_0_10px_rgba(89,165,255,0.75)]"
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={desktopServicesOpen}
                      aria-haspopup="true"
                      aria-label="Toggle Services menu"
                      onClick={() => setDesktopServicesOpen((prev) => !prev)}
                      className="p-1 text-[#A6B4CA] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopServicesOpen ? 'rotate-180 text-[#59A5FF]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Services Dropdown Panel (2-Column Grid for All 12 Services) */}
                  <AnimatePresence>
                    {desktopServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: QAZS_EASE }}
                        onMouseEnter={openDesktopDropdown}
                        onMouseLeave={scheduleCloseDesktopDropdown}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[600px] z-50"
                      >
                        <div className="rounded-xl bg-[#101A2D] border border-white/15 shadow-[0_24px_60px_rgba(4,8,18,0.78)] p-3">
                          <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#59A5FF]">
                              ALL 12 SERVICES
                            </span>
                            <Link
                              to="/services"
                              data-cursor="nav"
                              className="text-xs text-[#A6B4CA] hover:text-white transition-colors inline-flex items-center gap-1"
                            >
                              <span>Services Overview</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>

                          <div className="pt-2 grid grid-cols-2 gap-1">
                            {SERVICES.map((service) => {
                              const activeChild = location.pathname === service.path;
                              return (
                                <Link
                                  key={service.id}
                                  to={service.path}
                                  data-cursor="nav"
                                  className={`group flex items-start justify-between gap-2.5 px-3 py-2 rounded-lg transition-colors ${
                                    activeChild
                                      ? 'bg-[#142039] text-white'
                                      : 'hover:bg-[#142039] text-white/90'
                                  }`}
                                >
                                  <div className="min-w-0 space-y-0.5">
                                    <p className="text-[13px] font-medium text-white group-hover:text-[#59A5FF] transition-colors truncate">
                                      {service.title}
                                    </p>
                                    <p className="text-[11px] text-[#A6B4CA] font-mono tabular-nums">
                                      {service.startingPrice}
                                    </p>
                                  </div>
                                  <span className="font-mono text-[10px] text-[#A6B4CA]/65 mt-0.5 shrink-0">
                                    {service.number}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.path}
                data-cursor="nav"
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A6B4CA] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="qazs-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#3478F6] shadow-[0_0_10px_rgba(89,165,255,0.75)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <MagneticButton
              variant="primary"
              size="sm"
              onClick={() => navigate('/contact')}
              className="px-5 py-2.5 text-xs tracking-wide"
            >
              Start a Project
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="qazs-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-[#101A2D] text-white hover:border-[#59A5FF]/40 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="qazs-mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: QAZS_EASE }}
            className="lg:hidden bg-[#080E1B] border-b border-white/10 px-5 pb-6 pt-3 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item.path);

                if ('hasDropdown' in item && item.hasDropdown) {
                  return (
                    <div key={item.id} className="rounded-lg overflow-hidden">
                      <div
                        className={`flex items-center justify-between rounded-lg ${
                          isActive
                            ? 'bg-[#142039] text-white'
                            : 'text-[#A6B4CA] hover:bg-[#101A2D] hover:text-white'
                        }`}
                      >
                        <Link
                          to={item.path}
                          className="flex-1 px-4 py-3.5 text-base font-medium min-h-[48px] flex items-center"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={mobileServicesOpen}
                          aria-label="Expand Services submenu"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          className="w-12 h-12 flex items-center justify-center text-[#A6B4CA] hover:text-white cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileServicesOpen ? 'rotate-180 text-[#59A5FF]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-4 pr-2 py-1 space-y-1"
                          >
                            {SERVICES.map((service) => {
                              const activeChild = location.pathname === service.path;
                              return (
                                <Link
                                  key={service.id}
                                  to={service.path}
                                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm min-h-[44px] transition-colors ${
                                    activeChild
                                      ? 'bg-[#142039] text-[#59A5FF] font-medium'
                                      : 'text-[#A6B4CA] hover:bg-[#101A2D] hover:text-white'
                                  }`}
                                >
                                  <span>{service.title}</span>
                                  <span className="font-mono text-xs opacity-70">
                                    {service.number}
                                  </span>
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors min-h-[48px] ${
                      isActive
                        ? 'bg-[#142039] text-white'
                        : 'text-[#A6B4CA] hover:bg-[#101A2D] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-[#59A5FF]">Active</span>}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/contact');
                }}
                className="w-full min-h-[48px] rounded-lg bg-[#3478F6] hover:bg-[#4686FA] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

