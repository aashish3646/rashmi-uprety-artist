import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Home, Briefcase, Images, Video, Mail } from 'lucide-react';
import { MenuOverlay } from '../navigation/MenuOverlay';
import { NAV_LINKS } from '../../data/contentData';

const MOBILE_DOCK_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Work', path: '/work', icon: Briefcase },
  { label: 'Gallery', path: '/gallery', icon: Images },
  { label: 'Videos', path: '/showreel', icon: Video },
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
            ? 'bg-[#F5F1E8]/94 backdrop-blur-md border-b border-[#1C1917]/12 shadow-[0_8px_30px_rgba(28,25,23,0.04)]'
            : 'bg-[#F5F1E8]/80 backdrop-blur-sm border-b border-[#1C1917]/8'
        }`}
      >
        {/* Reading Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="origin-left h-[2px] w-full bg-[#9E472A] absolute top-0 left-0 right-0 z-50"
          aria-hidden="true"
        />

        <div className="container-custom flex items-center justify-between h-16 sm:h-20 md:h-24 gap-4">
          {/* Brand identity */}
          <Link
            to="/"
            className="group flex flex-col min-w-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E472A]"
          >
            <span className="font-serif text-lg sm:text-xl md:text-2xl tracking-[0.12em] text-[#1C1917] group-hover:text-[#9E472A] transition-colors truncate">
              RASHMI UPRETY
            </span>
            <span className="font-sans text-[8px] sm:text-[10px] tracking-[0.22em] sm:tracking-[0.26em] text-[#665E54] uppercase truncate">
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
                    isActive ? 'text-[#9E472A] font-medium' : 'text-[#1C1917]/75 hover:text-[#1C1917]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9E472A]"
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
                  ? 'bg-[#9E472A] text-[#F5F1E8] border-[#9E472A]'
                  : 'border-[#1C1917]/20 text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F5F1E8] hover:border-[#1C1917]'
              }`}
            >
              INQUIRE
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="group flex items-center gap-2.5 font-sans text-[11px] tracking-[0.22em] uppercase text-[#1C1917] hover:text-[#9E472A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E472A] px-3.5 sm:px-4 min-h-[40px] sm:min-h-[42px] border border-[#1C1917]/15 bg-[#ECE6DA]/70 hover:border-[#9E472A]/60 cursor-pointer"
              aria-label="Open editorial index menu"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#9E472A] inline-block transition-transform duration-300 group-hover:scale-125" />
              <span>INDEX</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-First Thumb-Friendly Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F5F1E8]/95 backdrop-blur-lg border-t border-[#1C1917]/12 pb-safe shadow-[0_-8px_30px_rgba(28,25,23,0.06)]"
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
                  isActive ? 'text-[#9E472A] font-medium' : 'text-[#665E54] hover:text-[#1C1917]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute top-0 left-3 right-3 h-[2px] bg-[#9E472A]"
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
