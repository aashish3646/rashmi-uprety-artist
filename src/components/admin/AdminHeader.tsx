import { Link } from 'react-router-dom';
import { Menu, Inbox, ExternalLink, User } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';

export interface AdminHeaderProps {
  onOpenMobileSidebar: () => void;
}

export function AdminHeader({ onOpenMobileSidebar }: AdminHeaderProps) {
  const { inquiries, accountProfile } = useAdminData();
  const unreadCount = inquiries.filter((i) => i.status === 'New').length;

  return (
    <header className="sticky top-0 z-30 bg-[#F5F1E8]/92 backdrop-blur-md border-b border-[#1C1917]/12 h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 -ml-2 text-[#1C1917] hover:text-[#9E472A] focus:outline-none cursor-pointer"
          aria-label="Open sidebar menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#665E54] font-sans">
            STUDIO CMS · LIVE SESSION
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <Link
          to="/admin/inquiries"
          className="relative p-2 text-[#665E54] hover:text-[#9E472A] transition-colors"
          aria-label="View inquiries inbox"
        >
          <Inbox className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#9E472A]" />
          )}
        </Link>

        <Link
          to="/"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#1C1917]/15 bg-[#ECE6DA] text-[10px] tracking-[0.2em] uppercase text-[#1C1917] hover:border-[#9E472A] hover:text-[#9E472A] transition-colors"
        >
          <span>SITE</span>
          <ExternalLink className="w-3 h-3" />
        </Link>

        <div className="h-5 w-px bg-[#1C1917]/12 hidden sm:block" />

        <Link to="/admin/account" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-[#1C1917] text-[#F5F1E8] group-hover:bg-[#9E472A] transition-colors flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div className="hidden md:block font-sans text-xs text-left">
            <span className="block font-medium text-[#1C1917] leading-tight">
              {accountProfile.name}
            </span>
            <span className="block text-[#665E54] text-[10px] tracking-wider uppercase">
              {accountProfile.role}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}
