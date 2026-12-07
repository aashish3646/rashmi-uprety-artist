import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FilterBar } from '../../components/admin/FilterBar';
import { SearchBar } from '../../components/admin/SearchBar';
import { DataTable, Column } from '../../components/admin/DataTable';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { useAdminData } from '../../context/AdminDataContext';
import { AdminInquiry } from '../../types/admin';
import { Mail, X, Archive, Trash2 } from 'lucide-react';

export function InquiriesPage() {
  const { inquiries, updateInquiryStatus, deleteInquiry } = useAdminData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(null);

  const selectedInquiry = inquiries.find((i) => i.id === selectedInquiryId) ?? null;

  const filtered = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(search.toLowerCase()) ||
      inq.subject.toLowerCase().includes(search.toLowerCase()) ||
      inq.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openInquiry = (item: AdminInquiry) => {
    setSelectedInquiryId(item.id);
    if (item.status === 'New') {
      updateInquiryStatus(item.id, 'Read');
    }
  };

  const columns: Column<AdminInquiry>[] = [
    {
      key: 'name',
      header: 'Sender',
      render: (item) => (
        <div>
          <span className="font-medium text-[#1C1917] block">{item.name}</span>
          <span className="text-[11px] text-[#665E54] font-mono">{item.email}</span>
        </div>
      ),
    },
    { key: 'subject', header: 'Project Nature' },
    {
      key: 'date',
      header: 'Received',
      render: (item) => <span className="text-xs text-[#665E54]">{item.date}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <button
          type="button"
          onClick={() => openInquiry(item)}
          className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#9E472A] hover:underline cursor-pointer"
        >
          Inspect
        </button>
      ),
    },
  ];

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="BOOKING PORTAL INBOX"
        title="Casting & Press Inquiries"
        subtitle="Review incoming film scripts, theatrical commissions, and representation messages."
      />

      <FilterBar>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by sender, email, or subject..."
        />
        <div className="flex items-center gap-3">
          <label className="text-[11px] tracking-[0.18em] uppercase text-[#665E54] font-sans">
            Status:
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 min-h-[42px] bg-[#FAF8F3] border border-[#1C1917]/15 text-sm sm:text-xs font-sans text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
          >
            <option value="All">All Inquiries</option>
            <option value="New">Unread (New)</option>
            <option value="Read">Reviewed</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </FilterBar>

      <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />

      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/60 backdrop-blur-xs">
          <div className="bg-[#F5F1E8] border border-[#1C1917]/15 shadow-2xl max-w-lg w-full p-6 space-y-5 font-sans">
            <div className="flex items-start justify-between border-b border-[#1C1917]/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-[#9E472A]" />
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54]">
                    INQUIRY BRIEF
                  </span>
                  <h3 className="text-xl font-serif text-[#1C1917]">
                    {selectedInquiry.subject}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiryId(null)}
                className="text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-[#665E54] space-y-1">
              <p>
                <strong className="text-[#1C1917]">From:</strong> {selectedInquiry.name} (
                {selectedInquiry.email})
              </p>
              <p>
                <strong className="text-[#1C1917]">Received:</strong> {selectedInquiry.date}
              </p>
            </div>

            <div className="p-4 bg-[#ECE6DA] border border-[#1C1917]/10 text-sm text-[#1C1917] whitespace-pre-wrap leading-relaxed">
              {selectedInquiry.message}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  deleteInquiry(selectedInquiry.id);
                  setSelectedInquiryId(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-red-700 hover:text-red-800 font-medium cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedInquiryId(null)}
                  className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium text-[#1C1917] bg-[#ECE6DA] border border-[#1C1917]/15 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateInquiryStatus(selectedInquiry.id, 'Archived');
                    setSelectedInquiryId(null);
                  }}
                  className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium text-[#F5F1E8] bg-[#1C1917] hover:bg-[#9E472A] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Archive className="w-3.5 h-3.5" />
                  <span>Archive</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
