import type { Request, Response } from "express";
import { USER_ROLES } from "../constants/roles";
import { Lead, type LeadDocument } from "../models/lead.model";
import type {
  CreateLeadInput,
  GetLeadsQuery,
  UpdateLeadInput
} from "../schemas/lead.schema";
import { AppError } from "../utils/AppError";
import { sendSuccessResponse } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface LeadsListResponse {
  leads: LeadDocument[];
  pagination: PaginationMeta;
}

type LeadQueryFilter = Record<string, unknown>;

const escapeRegex = (value: string): string => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const buildLeadFilter = (
  query: Partial<GetLeadsQuery>,
  user: NonNullable<Request["user"]>
): LeadQueryFilter => {
  const filter: LeadQueryFilter = {};

  if (query.status) {
    filter.status = query.status;
  }

  if (query.source) {
    filter.source = query.source;
  }

  if (query.search) {
    const safeSearch = escapeRegex(query.search);

    filter.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { email: { $regex: safeSearch, $options: "i" } }
    ];
  }

  if (user.role === USER_ROLES.SALES_USER) {
    filter.createdBy = user.userId;
  }

  return filter;
};

export const createLead = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("User is not authenticated", 401);
    }

    const body = req.body as CreateLeadInput;

    const lead = await Lead.create({
      name: body.name,
      email: body.email,
      status: body.status,
      source: body.source,
      createdBy: req.user.userId
    });

    res.status(201).json(sendSuccessResponse("Lead created successfully", { lead }));
  }
);

export const getLeads = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("User is not authenticated", 401);
    }

    const query = req.query as Partial<GetLeadsQuery>;

    const page = Math.max(Number(query.page) || 1, 1);
    const limit = 10;
    const skip = (page - 1) * limit;
    const sortOrder = query.sort === "oldest" ? 1 : -1;

    const filter = buildLeadFilter(query, req.user);

    const [leads, totalRecords] = await Promise.all([
      Lead.find(filter)
        .sort({ createdAt: sortOrder })
        .skip(skip)
        .limit(limit)
        .populate("createdBy", "name email role")
        .lean(),

      Lead.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(totalRecords / limit) || 1;

    const response: LeadsListResponse = {
      leads: leads as LeadDocument[],
      pagination: {
        currentPage: page,
        totalPages,
        totalRecords,
        limit,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    };

    res.status(200).json(sendSuccessResponse("Leads fetched successfully", response));
  }
);

export const getLeadById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("User is not authenticated", 401);
    }

    const filter: LeadQueryFilter = {
      _id: req.params.id
    };

    if (req.user.role === USER_ROLES.SALES_USER) {
      filter.createdBy = req.user.userId;
    }

    const lead = await Lead.findOne(filter).populate("createdBy", "name email role");

    if (!lead) {
      throw new AppError("Lead not found", 404);
    }

    res.status(200).json(sendSuccessResponse("Lead fetched successfully", { lead }));
  }
);

export const updateLead = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("User is not authenticated", 401);
    }

    const body = req.body as UpdateLeadInput;

    const filter: LeadQueryFilter = {
      _id: req.params.id
    };

    if (req.user.role === USER_ROLES.SALES_USER) {
      filter.createdBy = req.user.userId;
    }

    const lead = await Lead.findOneAndUpdate(filter, body, {
      new: true,
      runValidators: true
    });

    if (!lead) {
      throw new AppError("Lead not found", 404);
    }

    res.status(200).json(sendSuccessResponse("Lead updated successfully", { lead }));
  }
);

export const deleteLead = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      throw new AppError("Lead not found", 404);
    }

    res.status(200).json(sendSuccessResponse("Lead deleted successfully"));
  }
);

export const exportLeadsCsv = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("User is not authenticated", 401);
    }

    const query = req.query as Partial<GetLeadsQuery>;
    const filter = buildLeadFilter(query, req.user);

    const leads = await Lead.find(filter)
      .sort({ createdAt: -1 })
      .populate("createdBy", "name email role")
      .lean();

    const csvHeader = "Name,Email,Status,Source,Created At\n";

    const csvRows = leads
      .map((lead) => {
        const createdAt = lead.createdAt
          ? new Date(lead.createdAt).toISOString()
          : "";

        return [
          `"${String(lead.name).replaceAll('"', '""')}"`,
          `"${String(lead.email).replaceAll('"', '""')}"`,
          `"${String(lead.status).replaceAll('"', '""')}"`,
          `"${String(lead.source).replaceAll('"', '""')}"`,
          `"${createdAt}"`
        ].join(",");
      })
      .join("\n");

    const csv = `${csvHeader}${csvRows}`;

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=smart-leads-export.csv"
    );

    res.status(200).send(csv);
  }
);