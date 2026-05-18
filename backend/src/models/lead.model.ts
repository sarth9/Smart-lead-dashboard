import { model, Schema, type InferSchemaType } from "mongoose";

export const LEAD_STATUSES = {
  NEW: "New",
  CONTACTED: "Contacted",
  QUALIFIED: "Qualified",
  LOST: "Lost"
} as const;

export const LEAD_SOURCES = {
  WEBSITE: "Website",
  INSTAGRAM: "Instagram",
  REFERRAL: "Referral"
} as const;

export type LeadStatus = (typeof LEAD_STATUSES)[keyof typeof LEAD_STATUSES];
export type LeadSource = (typeof LEAD_SOURCES)[keyof typeof LEAD_SOURCES];

const leadSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Lead name is required"],
      trim: true,
      minlength: [2, "Lead name must be at least 2 characters long"],
      maxlength: [80, "Lead name cannot exceed 80 characters"]
    },

    email: {
      type: String,
      required: [true, "Lead email is required"],
      lowercase: true,
      trim: true,
      index: true
    },

    status: {
      type: String,
      enum: Object.values(LEAD_STATUSES),
      default: LEAD_STATUSES.NEW,
      index: true
    },

    source: {
      type: String,
      enum: Object.values(LEAD_SOURCES),
      required: [true, "Lead source is required"],
      index: true
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

leadSchema.index({ name: "text", email: "text" });

export type LeadDocument = InferSchemaType<typeof leadSchema>;

export const Lead = model("Lead", leadSchema);