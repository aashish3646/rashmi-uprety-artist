import { ReactNode } from 'react';

export interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  className?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyTitle = 'No records found',
  emptyDescription = 'There are currently no items to display.',
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-10 text-center text-sm text-[#665E54] font-sans">
        <p className="font-serif text-xl text-[#1C1917]">{emptyTitle}</p>
        <p className="text-xs text-[#665E54] mt-1">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#ECE6DA] border border-[#1C1917]/12 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm font-sans">
          <thead className="bg-[#E4DDD0] border-b border-[#1C1917]/12 text-[10px] font-medium text-[#665E54] uppercase tracking-[0.22em]">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className={`px-4 sm:px-5 py-3.5 ${col.className || ''}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1917]/10 text-[#1C1917]">
            {data.map((item) => (
              <tr key={keyExtractor(item)} className="hover:bg-[#F5F1E8]/60 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className={`px-4 sm:px-5 py-4 align-middle ${col.className || ''}`}>
                    {col.render ? col.render(item) : (item as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
