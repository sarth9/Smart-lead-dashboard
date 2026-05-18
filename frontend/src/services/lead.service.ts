import { api } from "../api/axios";
import type {
  CreateLeadPayload,
  LeadFilters,
  LeadResponse,
  LeadsResponse,
  UpdateLeadPayload
} from "../types/lead.types";

const buildLeadQuery = (filters: LeadFilters): string => {
  const params = new URLSearchParams();

  if (filters.status) {
    params.set("status", filters.status);
  }

  if (filters.source) {
    params.set("source", filters.source);
  }

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.sort) {
    params.set("sort", filters.sort);
  }

  if (filters.page) {
    params.set("page", String(filters.page));
  }

  return params.toString();
};

export const leadService = {
  async getLeads(filters: LeadFilters): Promise<LeadsResponse> {
    const query = buildLeadQuery(filters);
    const response = await api.get<LeadsResponse>(`/leads?${query}`);
    return response.data;
  },

  async getLeadById(id: string): Promise<LeadResponse> {
    const response = await api.get<LeadResponse>(`/leads/${id}`);
    return response.data;
  },

  async createLead(payload: CreateLeadPayload): Promise<LeadResponse> {
    const response = await api.post<LeadResponse>("/leads", payload);
    return response.data;
  },

  async updateLead(id: string, payload: UpdateLeadPayload): Promise<LeadResponse> {
    const response = await api.patch<LeadResponse>(`/leads/${id}`, payload);
    return response.data;
  },

  async deleteLead(id: string): Promise<void> {
    await api.delete(`/leads/${id}`);
  },

  async exportCsv(filters: LeadFilters): Promise<Blob> {
    const query = buildLeadQuery(filters);

    const response = await api.get(`/leads/export/csv?${query}`, {
      responseType: "blob"
    });

    return response.data as Blob;
  }
};