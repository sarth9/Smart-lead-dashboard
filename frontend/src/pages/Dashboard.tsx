import { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorMessage } from "../components/common/ErrorMessage";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { LeadFilters } from "../components/dashboard/LeadFilters";
import { LeadFormModal } from "../components/dashboard/LeadFormModal";
import { LeadStats } from "../components/dashboard/LeadStats";
import { LeadTable } from "../components/dashboard/LeadTable";
import { Pagination } from "../components/dashboard/Pagination";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { leadService } from "../services/lead.service";
import type {
  CreateLeadPayload,
  Lead,
  LeadFilters as LeadFiltersType,
  PaginationMeta
} from "../types/lead.types";
import { downloadBlob } from "../utils/csvExport";

interface ApiErrorResponse {
  message?: string;
}

const defaultPagination: PaginationMeta = {
  currentPage: 1,
  totalPages: 1,
  totalRecords: 0,
  limit: 10,
  hasNextPage: false,
  hasPreviousPage: false
};

export const Dashboard = () => {
  const { user } = useAuth();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>(defaultPagination);

  const [filters, setFilters] = useState<LeadFiltersType>({
    status: "",
    source: "",
    sort: "latest",
    page: 1
  });

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 500);

  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const activeFilters = useMemo<LeadFiltersType>(
    () => ({
      ...filters,
      search: debouncedSearch.trim(),
      page: filters.page || 1
    }),
    [filters, debouncedSearch]
  );

  const fetchLeads = useCallback(
    async (currentFilters: LeadFiltersType) => {
      setError("");
      setIsLoading(true);

      try {
        const response = await leadService.getLeads(currentFilters);
        setLeads(response.data.leads);
        setPagination(response.data.pagination);
      } catch (err) {
        const error = err as AxiosError<ApiErrorResponse>;

        setError(
          error.response?.data.message ||
            "Unable to fetch leads. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      void fetchLeads(activeFilters);
    }, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [activeFilters, fetchLeads]);

  const handleSearchInputChange = (value: string) => {
    setSearchInput(value);

    setFilters((current) => ({
      ...current,
      page: 1
    }));
  };

  const handleOpenCreateModal = () => {
    setSelectedLead(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (lead: Lead) => {
    setSelectedLead(lead);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLead(null);
  };

  const refreshCurrentPage = async () => {
    await fetchLeads(activeFilters);
  };

  const handleSubmitLead = async (payload: CreateLeadPayload) => {
    setIsMutating(true);

    try {
      if (modalMode === "edit" && selectedLead) {
        await leadService.updateLead(selectedLead._id, payload);
        toast.success("Lead updated successfully");
      } else {
        await leadService.createLead(payload);
        toast.success("Lead created successfully");
      }

      handleCloseModal();
      await refreshCurrentPage();
    } catch (err) {
      const error = err as AxiosError<ApiErrorResponse>;

      toast.error(
        error.response?.data.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteLead = async (lead: Lead) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${lead.name}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await leadService.deleteLead(lead._id);
      toast.success("Lead deleted successfully");
      await refreshCurrentPage();
    } catch (err) {
      const error = err as AxiosError<ApiErrorResponse>;
      toast.error(error.response?.data.message || "Unable to delete lead.");
    }
  };

  const handleExportCsv = async () => {
    setIsExporting(true);

    try {
      const blob = await leadService.exportCsv(activeFilters);
      downloadBlob(blob, "smart-leads-export.csv");
      toast.success("CSV exported successfully");
    } catch (err) {
      const error = err as AxiosError<ApiErrorResponse>;
      toast.error(error.response?.data.message || "Unable to export CSV.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-lg shadow-indigo-100 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-100">
            Overview
          </p>

          <h2 className="mt-2 text-3xl font-black sm:text-4xl">
            Lead Pipeline
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100">
            Search, filter, update, and export lead records with backend
            pagination and role-based access control.
          </p>
        </div>

        <LeadStats leads={leads} totalRecords={pagination.totalRecords} />

        <LeadFilters
          filters={filters}
          searchInput={searchInput}
          onSearchInputChange={handleSearchInputChange}
          onFiltersChange={setFilters}
          onOpenCreateModal={handleOpenCreateModal}
          onExportCsv={handleExportCsv}
          isExporting={isExporting}
        />

        {error ? <ErrorMessage message={error} /> : null}

        {isLoading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner label="Fetching leads..." />
          </div>
        ) : leads.length === 0 ? (
          <EmptyState
            title="No leads found"
            description="Create your first lead or adjust your search and filters."
          />
        ) : (
          <>
            <LeadTable
              leads={leads}
              userRole={user?.role}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteLead}
            />

            <Pagination
              pagination={pagination}
              onPageChange={(page) =>
                setFilters((current) => ({
                  ...current,
                  page
                }))
              }
            />
          </>
        )}
      </div>

      <LeadFormModal
        isOpen={isModalOpen}
        mode={modalMode}
        lead={selectedLead}
        isSubmitting={isMutating}
        onClose={handleCloseModal}
        onSubmit={handleSubmitLead}
      />
    </DashboardLayout>
  );
};