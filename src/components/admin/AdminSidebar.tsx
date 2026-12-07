import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAdminData } from '../../context/AdminDataContext';
import {
  LayoutDashboard,
  Theater,
  Grid,
  Video,
  User,
  Home,
  Link2,
  Inbox,
  Settings,
  UserCheck,
  ExternalLink,
  LogOut,
  X,
  Image as ImageIcon,
} from 'lucide-react';

export interface AdminSidebarProps {
  isOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({ isOpen, onCloseMobile }: AdminSidebarProps) {
  const location = useLocation();
  const { logout } = useAuth();
  const { inquiries } = useAdminData();

  const unreadCount = inquiries.filter((i) => i.status === 'New').length;

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const navSections = [
    {
      group: 'STUDIO',
      items: [
        { label: 'Overview', path: '/admin', icon: LayoutDashboard },
        { label: 'Productions', path: '/admin/theatre', icon: Theater },
        { label: 'Gallery', path: '/admin/gallery', icon: Grid },
        { label: 'Media Library', path: '/admin/media', icon: ImageIcon },
        { label: 'Videos', path: '/admin/videos', icon: Video },
      ],
    },
    {
      group: 'EDITORIAL',
      items: [
        { label: 'Biography', path: '/admin/content/about', icon: User },
        { label: 'Homepage', path: '/admin/content/home', icon: Home },
        { label: 'Press & Links', path: '/admin/press', icon: Link2 },
      ],
    },
    {
      group: 'INBOX & SYSTEM',
      items: [
        { label: 'Inquiries', path: '/admin/inquiries', icon: Inbox, badge: unreadCount },
        { label: 'Settings', path: '/admin/settings', icon: Settings },
        { label: 'Account', path: '/admin/account', icon: UserCheck },
      ],
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1C1917]/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#1C1917] text-[#F5F1E8] border-r border-[#F5F1E8]/10 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center justify-between px-5 py-5 border-b border-[#F5F1E8]/10">
            <Link to="/admin" onClick={onCloseMobile} className="block group">
              <span className="font-serif text-xl tracking-[0.12em] text-[#F5F1E8] group-hover:text-[#D69F83] transition-colors">
                RASHMI UPRETY
              </span>
              <span className="block font-sans text-[9px] tracking-[0.26em] text-[#D69F83] uppercase mt-0.5">
                PORTFOLIO STUDIO CMS
              </span>
            </Link>
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden text-[#F5F1E8]/70 hover:text-[#F5F1E8] p-2 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-6 overflow-y-auto flex-1">
            {navSections.map((sec) => (
              <div key={sec.group} className="space-y-1">
                <span className="px-3 text-[10px] font-medium text-[#F5F1E8]/45 uppercase tracking-[0.24em] block mb-2 font-sans">
                  {sec.group}
                </span>
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  const badge = 'badge' in item ? item.badge : 0;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onCloseMobile}
                      className={`flex items-center justify-between gap-3 px-3 py-2.5 text-xs font-sans transition-colors border-l-2 ${
                        active
                          ? 'bg-[#F5F1E8]/10 text-[#F5F1E8] border-[#9E472A] font-medium'
                          : 'text-[#F5F1E8]/70 border-transparent hover:bg-[#F5F1E8]/5 hover:text-[#F5F1E8]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 ${
                            active ? 'text-[#D69F83]' : 'text-[#F5F1E8]/50'
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>

                      {typeof badge === 'number' && badge > 0 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-medium bg-[#9E472A] text-[#F5F1E8] rounded-sm">
                          {badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-[#F5F1E8]/10 space-y-1 font-sans text-xs">
          <Link
            to="/"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 px-3 py-2.5 text-[#F5F1E8]/75 hover:text-[#D69F83] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Live Portfolio</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-[#F5F1E8]/65 hover:text-red-300 transition-colors text-left cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
