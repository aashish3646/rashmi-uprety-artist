import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Home, Theater, FileText, Images, Mail } from 'lucide-react';
import { MenuOverlay } from '../navigation/MenuOverlay';
import { NAV_LINKS } from '../../data/contentData';

const MOBILE_DOCK_ITEMS = [
  { label: 'Gallery', path: '/', icon: Images },
  { label: 'Overview', path: '/overview', icon: Home },
  { label: 'Theatre', path: '/theatre', icon: Theater },
  { label: 'Resume', path: '/resume', icon: FileText },
  { label: 'Contact', path: '/contact', icon: Mail },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryLinks = NAV_LINKS.filter((item) => item.path !== '/' && item.path !== '/contact');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FFFFFF]/94 backdrop-blur-md border-b border-[#0A0A0A]/12 shadow-[0_8px_30px_rgba(10,10,10,0.04)]'
            : 'bg-[#FFFFFF]/80 backdrop-blur-sm border-b border-[#0A0A0A]/8'
        }`}
      >
        {/* Reading Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="origin-left h-[2px] w-full bg-[#0A0A0A] absolute top-0 left-0 right-0 z-50"
          aria-hidden="true"
        />

        <div className="container-custom flex items-center justify-between h-16 sm:h-20 md:h-24 gap-4">
          {/* Brand identity */}
          <Link
            to="/"
            className="group flex flex-col min-w-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
          >
            <span className="font-serif text-lg sm:text-xl md:text-2xl tracking-[0.12em] text-[#0A0A0A] group-hover:text-[#0A0A0A] transition-colors truncate">
              RASHMI UPRETY
            </span>
            <span className="font-sans text-[8px] sm:text-[10px] tracking-[0.22em] sm:tracking-[0.26em] text-[#525252] uppercase truncate">
              ACTOR · THEATRE ARTIST
            </span>
          </Link>

          {/* Inline Editorial Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {primaryLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-2 font-sans text-[11px] tracking-[0.22em] uppercase transition-colors ${
                    isActive ? 'text-[#0A0A0A] font-medium' : 'text-[#0A0A0A]/75 hover:text-[#0A0A0A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0A0A0A]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex items-center px-5 py-2.5 font-sans text-[11px] tracking-[0.2em] uppercase transition-all duration-300 border ${
                location.pathname === '/contact'
                  ? 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A]'
                  : 'border-[#0A0A0A]/20 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] hover:border-[#0A0A0A]'
              }`}
            >
              INQUIRE
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="group flex items-center gap-2.5 font-sans text-[11px] tracking-[0.22em] uppercase text-[#0A0A0A] hover:text-[#0A0A0A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] px-3.5 sm:px-4 min-h-[40px] sm:min-h-[42px] border border-[#0A0A0A]/15 bg-[#F4F4F5]/70 hover:border-[#0A0A0A]/60 cursor-pointer"
              aria-label="Open editorial index menu"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] inline-block transition-transform duration-300 group-hover:scale-125" />
              <span>INDEX</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-First Thumb-Friendly Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-lg border-t border-[#0A0A0A]/12 pb-safe shadow-[0_-8px_30px_rgba(10,10,10,0.06)]"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
          {MOBILE_DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-sans tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-[#0A0A0A] font-medium' : 'text-[#525252] hover:text-[#0A0A0A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute top-0 left-3 right-3 h-[2px] bg-[#0A0A0A]"
                  />
                )}
                <Icon className="w-4 h-4 stroke-[1.75]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
