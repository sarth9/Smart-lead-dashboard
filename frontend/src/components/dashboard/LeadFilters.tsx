import { Download, Plus, Search } from "lucide-react";
import { LEAD_SOURCES, LEAD_STATUSES } from "../../constants/leadOptions";
import type { LeadFilters as LeadFiltersType, LeadSort } from "../../types/lead.types";

interface LeadFiltersProps {
  filters: LeadFiltersType;
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  onFiltersChange: (filters: LeadFiltersType) => void;
  onOpenCreateModal: () => void;
  onExportCsv: () => void;
  isExporting: boolean;
}

export const LeadFilters = ({
  filters,
  searchInput,
  onSearchInputChange,
  onFiltersChange,
  onOpenCreateModal,
  onExportCsv,
  isExporting
}: LeadFiltersProps) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto_auto]">
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={searchInput}
            onChange={(event) => onSearchInputChange(event.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-2xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        <select
          value={filters.status || ""}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              status: event.target.value as LeadFiltersType["status"],
              page: 1
            })
          }
          className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        >
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <select
          value={filters.source || ""}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              source: event.target.value as LeadFiltersType["source"],
              page: 1
            })
          }
          className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        >
          <option value="">All Sources</option>
          {LEAD_SOURCES.map((source) => (
            <option key={source} value={source}>
              {source}
            </option>
          ))}
        </select>

        <select
          value={filters.sort || "latest"}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              sort: event.target.value as LeadSort,
              page: 1
            })
          }
          className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
        </select>

        <button
          onClick={onExportCsv}
          disabled={isExporting}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Download size={17} />
          {isExporting ? "Exporting..." : "CSV"}
        </button>

        <button
          onClick={onOpenCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
        >
          <Plus size={17} />
          Add Lead
        </button>
      </div>
    </div>
  );
};