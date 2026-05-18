export type LeadStatus = "New" | "Contacted" | "Qualified" | "Lost";

export type LeadSource = "Website" | "Instagram" | "Referral";

export type LeadSort = "latest" | "oldest";

export interface CreatedByUser {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: string;
}

export interface Lead {
  _id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  createdBy?: CreatedByUser;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface LeadsResponse {
  success: boolean;
  message: string;
  data: {
    leads: Lead[];
    pagination: PaginationMeta;
  };
}

export interface LeadResponse {
  success: boolean;
  message: string;
  data: {
    lead: Lead;
  };
}

export interface CreateLeadPayload {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
}

export type UpdateLeadPayload = Partial<CreateLeadPayload>;

export interface LeadFilters {
  status?: LeadStatus | "";
  source?: LeadSource | "";
  search?: string;
  sort?: LeadSort;
  page?: number;
}