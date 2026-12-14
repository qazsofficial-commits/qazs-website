import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X, Sparkles } from 'lucide-react';
import { NAV_ITEMS, SERVICES } from '../data/siteData';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    let previousY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY < 80) {
        setHidden(false);
      } else if (currentY > previousY + 3) {
        setHidden(true);
      } else if (currentY < previousY - 3) {
        setHidden(false);
      }

      previousY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => () => {
    if (closeTimer.current !== undefined) window.clearTimeout(closeTimer.current);
  }, []);

  const active = (path: string) =>
    path === '/' ? location.pathname === '/' :
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  const hasServices = NAV_ITEMS.find((item) => 'hasDropdown' in item && item.hasDropdown);

  return (
    <header className={`fixed inset-x-0 top-0 z-[30] transition-all duration-300 ${hidden ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"} ${
      scrolled ? 'pt-2' : 'pt-4'
    }`}>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-7 lg:px-10">
        <div className={`relative flex h-[68px] items-center justify-between gap-5 rounded-2xl border px-4 sm:px-6 transition-all duration-500 ${
          scrolled
            ? 'border-white/10 bg-[#07101f]/90 shadow-[0_18px_55px_rgba(0,0,0,.38)] backdrop-blur-2xl'
            : 'border-white/[0.07] bg-[#07101f]/55 backdrop-blur-xl'
        }`}>
          <Link to="/" aria-label="QAZS home" className="group flex shrink-0 items-center gap-3">
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-sky-300/35 bg-gradient-to-br from-sky-400/25 via-blue-600/20 to-indigo-950 shadow-[0_0_28px_rgba(56,149,255,.18)]">
              <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.2),transparent_55%)]" />
              <span className="relative text-[17px] font-black tracking-[-.12em] text-white">Q.</span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[18px] font-extrabold tracking-[.19em] text-white">QAZS</span>
              <span className="mt-1.5 text-[8px] font-semibold tracking-[.24em] text-sky-200/65">ENGINEERING THE FUTURE</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isServices = 'hasDropdown' in item && item.hasDropdown;
              const selected = active(item.path);
              if (isServices) {
                return (
                  <div key={item.id} className="relative"
                    onMouseEnter={() => {
                      if (closeTimer.current !== undefined) window.clearTimeout(closeTimer.current);
                      setServicesOpen(true);
                    }}
                    onMouseLeave={() => {
                      closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160);
                    }}>
                    <div className={`flex items-center rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition ${
                      selected || servicesOpen ? 'bg-white/[0.08] text-white' : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                    }`}>
                      <Link to={item.path}>{item.label}</Link>
                      <button type="button" aria-label="Toggle services" aria-expanded={servicesOpen}
                        onClick={() => setServicesOpen((v) => !v)} className="ml-1.5 p-0.5">
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180 text-sky-300' : ''}`} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div initial={{ opacity: 0, y: 10, scale: .98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: .98 }}
                          transition={{ duration: .18 }}
                          className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-4">
                          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b172a]/95 p-4 shadow-[0_28px_80px_rgba(0,0,0,.6)] backdrop-blur-2xl">
                            <div className="mb-3 flex items-center justify-between border-b border-white/10 px-2 pb-3">
                              <div>
                                <p className="text-[10px] font-bold tracking-[.22em] text-sky-300">WHAT WE BUILD</p>
                                <p className="mt-1 text-sm text-slate-300">Technology shaped around your next move.</p>
                              </div>
                              <Link to="/services" className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-sky-300">
                                Explore all <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              {SERVICES.map((service) => (
                                <Link key={service.id} to={service.path}
                                  className="group flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-white/[0.07]">
                                  <span className="min-w-0">
                                    <span className="block truncate text-[13px] font-semibold text-slate-100 group-hover:text-sky-300">{service.title}</span>
                                    <span className="mt-1 block text-[10px] text-slate-500">{service.startingPrice}</span>
                                  </span>
                                  <ArrowUpRight className="ml-2 h-3.5 w-3.5 shrink-0 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link key={item.id} to={item.path}
                  className={`relative rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition ${
                    selected ? 'bg-white/[0.08] text-white' : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}>
                  {item.label}
                  {selected && <motion.span layoutId="qazs-nav-active" className="absolute bottom-1 left-3.5 right-3.5 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button type="button" onClick={() => navigate('/contact')}
              className="group hidden items-center gap-2 rounded-xl bg-white px-4 py-3 text-[12px] font-bold text-[#07101f] shadow-[0_5px_24px_rgba(91,173,255,.18)] transition hover:-translate-y-0.5 hover:bg-sky-100 sm:inline-flex">
              Let's talk <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button type="button" onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-white transition hover:border-sky-300/40 lg:hidden">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav id="qazs-mobile-menu" aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="mx-4 mt-2 max-h-[78vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#081426]/[.98] p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
            {NAV_ITEMS.map((item) => {
              const isServices = 'hasDropdown' in item && item.hasDropdown;
              return (
                <div key={item.id}>
                  <div className="flex items-center">
                    <Link to={item.path} className={`flex-1 rounded-xl px-4 py-3.5 text-sm font-semibold ${active(item.path) ? 'bg-white/[.08] text-white' : 'text-slate-300'}`}>{item.label}</Link>
                    {isServices && <button type="button" onClick={() => setServicesOpen((v) => !v)} className="grid h-11 w-11 place-items-center text-slate-300"><ChevronDown className={`h-4 w-4 transition ${servicesOpen ? 'rotate-180' : ''}`} /></button>}
                  </div>
                  {isServices && servicesOpen && <div className="mb-2 ml-4 border-l border-sky-400/25 pl-3">
                    {SERVICES.map((service) => <Link key={service.id} to={service.path} className="block rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/[.06] hover:text-sky-200">{service.title}</Link>)}
                  </div>}
                </div>
              );
            })}
            <button type="button" onClick={() => { setMobileOpen(false); navigate('/contact'); }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3.5 text-sm font-bold text-slate-950">
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}




