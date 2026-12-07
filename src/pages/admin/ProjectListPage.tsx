import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FilterBar } from '../../components/admin/FilterBar';
import { SearchBar } from '../../components/admin/SearchBar';
import { DataTable, Column } from '../../components/admin/DataTable';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { useAdminData } from '../../context/AdminDataContext';
import { AdminProject } from '../../types/admin';
import { Plus, Trash2 } from 'lucide-react';

export function ProjectListPage() {
  const { projects, deleteProject } = useAdminData();
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminProject | null>(null);

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<AdminProject>[] = [
    {
      key: 'title',
      header: 'Project',
      render: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-11 h-14 bg-[#E2DACB] overflow-hidden border border-[#1C1917]/10 shrink-0">
            <img
              src={item.featuredImage}
              alt={item.title}
              className="w-full h-full object-cover object-[center_20%]"
            />
          </div>
          <div>
            <span className="font-medium text-[#1C1917] block">{item.title}</span>
            <span className="text-[11px] uppercase tracking-wider text-[#665E54]">
              {item.category}
            </span>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role' },
    { key: 'year', header: 'Year' },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex items-center gap-3">
          <Link
            to={`/admin/projects/${item.id}`}
            className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#9E472A] hover:underline"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => setDeleteTarget(item)}
            className="text-[#665E54] hover:text-red-700 p-1 cursor-pointer"
            aria-label={`Delete ${item.title}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="SCREEN ARCHIVE"
        title="Film & Screen Projects"
        subtitle="Manage feature films, short cinema, and dramatic screen performances."
        actions={
          <Link
            to="/admin/projects/new"
            className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#F5F1E8] bg-[#1C1917] hover:bg-[#9E472A] transition-colors flex items-center gap-2"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Project</span>
          </Link>
        }
      />

      <FilterBar>
        <SearchBar value={search} onChange={setSearch} placeholder="Search projects by title or role..." />
        <span className="text-[11px] tracking-[0.18em] uppercase text-[#665E54]">
          {filtered.length} Credits
        </span>
      </FilterBar>

      <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteProject(deleteTarget.id);
        }}
        title="Remove Project Credit"
        description={`Are you sure you want to remove "${deleteTarget?.title}" from the film archive?`}
        confirmText="Remove Project"
        isDanger
      />
    </AdminLayout>
  );
}
