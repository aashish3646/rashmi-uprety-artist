import { ReactNode, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { useAdminData } from '../../context/AdminDataContext';

export interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { toasts, dismissToast } = useAdminData();

  return (
    <div className="min-h-screen bg-[#FFFFFF] font-sans text-[#0A0A0A] flex">
      {/* Fixed Admin Sidebar */}
      <AdminSidebar
        isOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <AdminHeader onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Editorial Toast Stack */}
      <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none pb-safe">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto bg-[#0A0A0A] text-[#FFFFFF] border border-[#FFFFFF]/15 px-4 py-3.5 shadow-xl flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 text-xs font-sans">
                {toast.tone === 'success' && <CheckCircle2 className="w-4 h-4 text-[#E5E5E5] shrink-0" />}
                {toast.tone === 'info' && <Info className="w-4 h-4 text-[#E5E5E5] shrink-0" />}
                {toast.tone === 'danger' && <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />}
                <span>{toast.message}</span>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="text-[#FFFFFF]/60 hover:text-[#FFFFFF] p-1 cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
