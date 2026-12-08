import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FilterBar } from '../../components/admin/FilterBar';
import { SearchBar } from '../../components/admin/SearchBar';
import { DataTable, Column } from '../../components/admin/DataTable';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { useAdminData } from '../../context/AdminDataContext';
import { AdminPageSummary } from '../../types/admin';

export function ContentListPage() {
  const { pages, togglePageStatus } = useAdminData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredPages = pages.filter((page) => {
    const matchesSearch =
      page.title.toLowerCase().includes(search.toLowerCase()) || page.path.includes(search);
    const matchesStatus = statusFilter === 'All' || page.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getTargetRoute = (item: AdminPageSummary) => {
    if (item.title === 'Home') return '/admin/content/home';
    if (item.title === 'About') return '/admin/content/about';
    if (item.path === '/work') return '/admin/projects';
    if (item.path === '/theatre') return '/admin/theatre';
    if (item.path === '/gallery') return '/admin/gallery';
    if (item.path === '/contact') return '/admin/inquiries';
    return '/admin/content/home';
  };

  const columns: Column<AdminPageSummary>[] = [
    {
      key: 'title',
      header: 'Page Route',
      render: (item) => (
        <div>
          <span className="font-medium text-[#0A0A0A] block">{item.title} Page</span>
          <span className="text-[11px] text-[#525252] font-mono">{item.path}</span>
        </div>
      ),
    },
    {
      key: 'sectionsCount',
      header: 'Sections',
      render: (item) => <span className="text-xs text-[#525252]">{item.sectionsCount} blocks</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => (
        <button
          type="button"
          onClick={() => togglePageStatus(item.id)}
          className="cursor-pointer"
          title="Click to toggle Published / Draft"
        >
          <StatusBadge status={item.status} />
        </button>
      ),
    },
    {
      key: 'lastUpdated',
      header: 'Last Updated',
      render: (item) => <span className="text-xs text-[#525252]">{item.lastUpdated}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <Link
          to={getTargetRoute(item)}
          className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#0A0A0A] hover:underline"
        >
          Manage →
        </Link>
      ),
    },
  ];

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="MONOGRAPH STRUCTURE"
        title="Page Content Management"
        subtitle="Manage section visibility, publication states, and copy across all public routes."
      />

      <FilterBar>
        <SearchBar value={search} onChange={setSearch} placeholder="Search pages or paths..." />
        <div className="flex items-center gap-3">
          <label className="text-[11px] tracking-[0.18em] uppercase text-[#525252] font-sans">
            Status:
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 min-h-[42px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-sm sm:text-xs font-sans text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
      </FilterBar>

      <DataTable columns={columns} data={filteredPages} keyExtractor={(item) => item.id} />
    </AdminLayout>
  );
}
