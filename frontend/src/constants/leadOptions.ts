import type { LeadSource, LeadStatus } from "../types/lead.types";

export const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Lost"
];

export const LEAD_SOURCES: LeadSource[] = ["Website", "Instagram", "Referral"];

export const STATUS_BADGE_CLASSES: Record<LeadStatus, string> = {
  New: "bg-blue-50 text-blue-700 ring-blue-200",
  Contacted: "bg-amber-50 text-amber-700 ring-amber-200",
  Qualified: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Lost: "bg-red-50 text-red-700 ring-red-200"
};