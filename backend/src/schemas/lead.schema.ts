import { z } from "zod";
import { LEAD_SOURCES, LEAD_STATUSES } from "../models/lead.model";

export const createLeadSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Lead name must be at least 2 characters long")
      .max(80, "Lead name cannot exceed 80 characters"),

    email: z.string().trim().email("Please provide a valid lead email"),

    status: z
      .enum([
        LEAD_STATUSES.NEW,
        LEAD_STATUSES.CONTACTED,
        LEAD_STATUSES.QUALIFIED,
        LEAD_STATUSES.LOST
      ])
      .optional()
      .default(LEAD_STATUSES.NEW),

    source: z.enum([
      LEAD_SOURCES.WEBSITE,
      LEAD_SOURCES.INSTAGRAM,
      LEAD_SOURCES.REFERRAL
    ])
  })
});

export const updateLeadSchema = z.object({
  body: z
    .object({
      name: z
        .string()
        .trim()
        .min(2, "Lead name must be at least 2 characters long")
        .max(80, "Lead name cannot exceed 80 characters")
        .optional(),

      email: z.string().trim().email("Please provide a valid lead email").optional(),

      status: z
        .enum([
          LEAD_STATUSES.NEW,
          LEAD_STATUSES.CONTACTED,
          LEAD_STATUSES.QUALIFIED,
          LEAD_STATUSES.LOST
        ])
        .optional(),

      source: z
        .enum([
          LEAD_SOURCES.WEBSITE,
          LEAD_SOURCES.INSTAGRAM,
          LEAD_SOURCES.REFERRAL
        ])
        .optional()
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field is required for update"
    }),

  params: z.object({
    id: z.string().min(1, "Lead ID is required")
  })
});

export const leadIdParamSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Lead ID is required")
  })
});

export const getLeadsQuerySchema = z.object({
  query: z.object({
    status: z
      .enum([
        LEAD_STATUSES.NEW,
        LEAD_STATUSES.CONTACTED,
        LEAD_STATUSES.QUALIFIED,
        LEAD_STATUSES.LOST
      ])
      .optional(),

    source: z
      .enum([
        LEAD_SOURCES.WEBSITE,
        LEAD_SOURCES.INSTAGRAM,
        LEAD_SOURCES.REFERRAL
      ])
      .optional(),

    search: z.string().trim().optional(),

    sort: z.enum(["latest", "oldest"]).optional().default("latest"),

    page: z.string().optional().default("1"),

    limit: z.string().optional().default("10")
  })
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>["body"];
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>["body"];
export type GetLeadsQuery = z.infer<typeof getLeadsQuerySchema>["query"];