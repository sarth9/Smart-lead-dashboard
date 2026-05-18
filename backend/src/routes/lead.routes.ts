import { Router } from "express";
import { USER_ROLES } from "../constants/roles";
import {
  createLead,
  deleteLead,
  exportLeadsCsv,
  getLeadById,
  getLeads,
  updateLead
} from "../controllers/lead.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { allowRoles } from "../middlewares/role.middleware";
import { validateRequest } from "../middlewares/validate.middleware";
import {
  createLeadSchema,
  getLeadsQuerySchema,
  leadIdParamSchema,
  updateLeadSchema
} from "../schemas/lead.schema";

export const leadRoutes = Router();

leadRoutes.use(authMiddleware);

leadRoutes.get(
  "/export/csv",
  validateRequest(getLeadsQuerySchema),
  exportLeadsCsv
);

leadRoutes
  .route("/")
  .post(
    allowRoles([USER_ROLES.ADMIN, USER_ROLES.SALES_USER]),
    validateRequest(createLeadSchema),
    createLead
  )
  .get(validateRequest(getLeadsQuerySchema), getLeads);

leadRoutes
  .route("/:id")
  .get(validateRequest(leadIdParamSchema), getLeadById)
  .patch(
    allowRoles([USER_ROLES.ADMIN, USER_ROLES.SALES_USER]),
    validateRequest(updateLeadSchema),
    updateLead
  )
  .delete(
    allowRoles([USER_ROLES.ADMIN]),
    validateRequest(leadIdParamSchema),
    deleteLead
  );