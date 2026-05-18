import { BadgeCheck, Flame, Inbox, UsersRound } from "lucide-react";
import type { Lead } from "../../types/lead.types";

interface LeadStatsProps {
  leads: Lead[];
  totalRecords: number;
}

export const LeadStats = ({ leads, totalRecords }: LeadStatsProps) => {
  const qualifiedCount = leads.filter((lead) => lead.status === "Qualified").length;
  const newCount = leads.filter((lead) => lead.status === "New").length;
  const contactedCount = leads.filter((lead) => lead.status === "Contacted").length;

  const stats = [
    {
      label: "Total Leads",
      value: totalRecords,
      icon: UsersRound,
      helper: "All matching records"
    },
    {
      label: "New",
      value: newCount,
      icon: Inbox,
      helper: "On this page"
    },
    {
      label: "Contacted",
      value: contactedCount,
      icon: Flame,
      helper: "On this page"
    },
    {
      label: "Qualified",
      value: qualifiedCount,
      icon: BadgeCheck,
      helper: "On this page"
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="mt-2 text-3xl font-black text-slate-950">
                  {stat.value}
                </p>
              </div>

              <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                <Icon size={22} />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">{stat.helper}</p>
          </div>
        );
      })}
    </div>
  );
};