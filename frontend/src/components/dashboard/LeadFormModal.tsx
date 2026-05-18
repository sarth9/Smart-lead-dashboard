import { X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { LEAD_SOURCES, LEAD_STATUSES } from "../../constants/leadOptions";
import type {
  CreateLeadPayload,
  Lead,
  LeadSource,
  LeadStatus
} from "../../types/lead.types";

interface LeadFormModalProps {
  isOpen: boolean;
  mode: "create" | "edit";
  lead: Lead | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateLeadPayload) => Promise<void>;
}

interface LeadFormState {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
}

const defaultFormState: LeadFormState = {
  name: "",
  email: "",
  status: "New",
  source: "Website"
};

const getInitialFormState = (
  mode: "create" | "edit",
  lead: Lead | null
): LeadFormState => {
  if (mode === "edit" && lead) {
    return {
      name: lead.name,
      email: lead.email,
      status: lead.status,
      source: lead.source
    };
  }

  return defaultFormState;
};

export const LeadFormModal = ({
  isOpen,
  mode,
  lead,
  isSubmitting,
  onClose,
  onSubmit
}: LeadFormModalProps) => {
  const [formData, setFormData] = useState<LeadFormState>(() =>
    getInitialFormState(mode, lead)
  );
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setFormData(getInitialFormState(mode, lead));
      setFormError("");
    }, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [isOpen, mode, lead]);

  if (!isOpen) {
    return null;
  }

  const updateField = <Key extends keyof LeadFormState>(
    key: Key,
    value: LeadFormState[Key]
  ) => {
    setFormData((current) => ({
      ...current,
      [key]: value
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    if (formData.name.trim().length < 2) {
      setFormError("Name must be at least 2 characters long.");
      return;
    }

    if (!formData.email.includes("@")) {
      setFormError("Please enter a valid email address.");
      return;
    }

    await onSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      status: formData.status,
      source: formData.source
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
      <section className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
              {mode === "create" ? "New Lead" : "Edit Lead"}
            </p>
            <h2 className="mt-1 text-2xl font-black text-slate-950">
              {mode === "create" ? "Create lead" : "Update lead"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {formError ? (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Lead Name
            </label>
            <input
              value={formData.name}
              onChange={(event) => updateField("name", event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="Rahul Sharma"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(event) => updateField("email", event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="rahul@example.com"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(event) =>
                  updateField("status", event.target.value as LeadStatus)
                }
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                {LEAD_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Source
              </label>
              <select
                value={formData.source}
                onChange={(event) =>
                  updateField("source", event.target.value as LeadSource)
                }
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                {LEAD_SOURCES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? mode === "create"
                  ? "Creating..."
                  : "Updating..."
                : mode === "create"
                  ? "Create Lead"
                  : "Save Changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};