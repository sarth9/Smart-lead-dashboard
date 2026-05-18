import { AxiosError } from "axios";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { STATUS_BADGE_CLASSES } from "../constants/leadOptions";
import { leadService } from "../services/lead.service";
import type { Lead } from "../types/lead.types";

interface ApiErrorResponse {
  message?: string;
}

const formatDate = (dateValue: string): string => {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dateValue));
};

export const LeadDetails = () => {
  const { id } = useParams();

  const [lead, setLead] = useState<Lead | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLead = async () => {
      if (!id) {
        setError("Lead ID is missing.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await leadService.getLeadById(id);
        setLead(response.data.lead);
      } catch (err) {
        const error = err as AxiosError<ApiErrorResponse>;
        setError(error.response?.data.message || "Unable to fetch lead details.");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchLead();
  }, [id]);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        {isLoading ? (
          <p className="mt-8 text-sm text-slate-500">Loading lead details...</p>
        ) : error ? (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : lead ? (
          <div className="mt-8">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                  Lead Details
                </p>
                <h1 className="mt-2 text-3xl font-black text-slate-950">
                  {lead.name}
                </h1>
                <p className="mt-2 text-slate-500">{lead.email}</p>
              </div>

              <span
                className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold ring-1 ${STATUS_BADGE_CLASSES[lead.status]}`}
              >
                {lead.status}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Source
                </p>
                <p className="mt-2 font-semibold text-slate-950">{lead.source}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Created By
                </p>
                <p className="mt-2 font-semibold text-slate-950">
                  {lead.createdBy?.name || "Unknown"}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Created At
                </p>
                <p className="mt-2 font-semibold text-slate-950">
                  {formatDate(lead.createdAt)}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Updated At
                </p>
                <p className="mt-2 font-semibold text-slate-950">
                  {formatDate(lead.updatedAt)}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </main>
  );
};