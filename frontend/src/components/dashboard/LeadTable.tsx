import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { STATUS_BADGE_CLASSES } from "../../constants/leadOptions";
import type { UserRole } from "../../types/auth.types";
import type { Lead } from "../../types/lead.types";

interface LeadTableProps {
  leads: Lead[];
  userRole?: UserRole;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

const formatDate = (dateValue: string): string => {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(dateValue));
};

export const LeadTable = ({
  leads,
  userRole,
  onEdit,
  onDelete
}: LeadTableProps) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-4 font-bold">Lead</th>
              <th className="px-5 py-4 font-bold">Status</th>
              <th className="px-5 py-4 font-bold">Source</th>
              <th className="px-5 py-4 font-bold">Created By</th>
              <th className="px-5 py-4 font-bold">Created</th>
              <th className="px-5 py-4 text-right font-bold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr key={lead._id} className="transition hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div className="font-bold text-slate-950">{lead.name}</div>
                  <div className="mt-1 text-sm text-slate-500">{lead.email}</div>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${STATUS_BADGE_CLASSES[lead.status]}`}
                  >
                    {lead.status}
                  </span>
                </td>

                <td className="px-5 py-4 text-sm font-medium text-slate-700">
                  {lead.source}
                </td>

                <td className="px-5 py-4 text-sm text-slate-500">
                  {lead.createdBy?.name || "Unknown"}
                </td>

                <td className="px-5 py-4 text-sm text-slate-500">
                  {formatDate(lead.createdAt)}
                </td>

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/leads/${lead._id}`}
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
                      title="View"
                    >
                      <Eye size={16} />
                    </Link>

                    <button
                      onClick={() => onEdit(lead)}
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>

                    {userRole === "ADMIN" ? (
                      <button
                        onClick={() => onDelete(lead)}
                        className="rounded-xl border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};