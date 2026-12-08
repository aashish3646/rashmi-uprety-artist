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
import { AdminTheatreProduction } from '../../types/admin';
import { Plus, Trash2, Star, ArrowUp, ArrowDown, Image as ImageIcon } from 'lucide-react';

export function TheatreListPage() {
  const {
    productions,
    deleteProduction,
    toggleProductionStatus,
    toggleProductionFeatured,
    moveProduction,
  } = useAdminData();
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminTheatreProduction | null>(null);

  const sorted = [...productions].sort((a, b) => a.sortOrder - b.sortOrder);

  const filtered = sorted.filter(
    (t) =>
      t.production.toLowerCase().includes(search.toLowerCase()) ||
      t.character.toLowerCase().includes(search.toLowerCase()) ||
      t.venue.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<AdminTheatreProduction>[] = [
    {
      key: 'sortOrder',
      header: 'Order',
      render: (item) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => moveProduction(item.id, -1)}
            className="p-1.5 border border-[#0A0A0A]/12 text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
            aria-label="Move up"
          >
            <ArrowUp className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => moveProduction(item.id, 1)}
            className="p-1.5 border border-[#0A0A0A]/12 text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
            aria-label="Move down"
          >
            <ArrowDown className="w-3 h-3" />
          </button>
        </div>
      ),
    },
    {
      key: 'production',
      header: 'Production',
      render: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-14 bg-[#E2DACB] overflow-hidden border border-[#0A0A0A]/10 shrink-0 flex items-center justify-center">
            {item.featuredImage ? (
              <img
                src={item.featuredImage}
                alt={item.production}
                className="w-full h-full object-cover object-[center_20%]"
              />
            ) : (
              <ImageIcon className="w-4 h-4 text-[#525252]" />
            )}
          </div>
          <div>
            <span className="font-medium text-[#0A0A0A] block">{item.production}</span>
            <span className="text-[11px] uppercase tracking-wider text-[#525252]">
              {item.category}
            </span>
          </div>
        </div>
      ),
    },
    { key: 'character', header: 'Role' },
    { key: 'year', header: 'Year' },
    {
      key: 'status',
      header: 'Status',
      render: (item) => (
        <button
          type="button"
          onClick={() => toggleProductionStatus(item.id)}
          className="cursor-pointer"
          title="Toggle Published / Draft"
        >
          <StatusBadge status={item.status} />
        </button>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleProductionFeatured(item.id)}
            className={`p-1.5 border transition-colors cursor-pointer ${
              item.featured
                ? 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A]'
                : 'border-[#0A0A0A]/12 text-[#525252] hover:text-[#0A0A0A]'
            }`}
            aria-label="Toggle featured"
          >
            <Star className={`w-3.5 h-3.5 ${item.featured ? 'fill-current' : ''}`} />
          </button>
          <Link
            to={`/admin/theatre/${item.id}`}
            className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#0A0A0A] hover:underline"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => setDeleteTarget(item)}
            className="text-[#525252] hover:text-red-700 p-1 cursor-pointer"
            aria-label={`Delete ${item.production}`}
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
        eyebrow="PORTFOLIO ARCHIVE"
        title="Productions Manager"
        subtitle="Add, edit, reorder, feature, publish, or remove theatre and performance productions."
        actions={
          <Link
            to="/admin/theatre/new"
            className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#FFFFFF] bg-[#0A0A0A] hover:bg-[#0A0A0A] transition-colors flex items-center gap-2"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Production</span>
          </Link>
        }
      />

      <FilterBar>
        <SearchBar value={search} onChange={setSearch} placeholder="Search by title, role, or venue..." />
        <span className="text-[11px] tracking-[0.18em] uppercase text-[#525252]">
          {filtered.length} Productions
        </span>
      </FilterBar>

      <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteProduction(deleteTarget.id);
        }}
        title="Remove Production"
        description={`Are you sure you want to remove "${deleteTarget?.production}" from the portfolio?`}
        confirmText="Remove Production"
        isDanger
      />
    </AdminLayout>
  );
}
