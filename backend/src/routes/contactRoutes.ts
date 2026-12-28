import { Router } from "express";
import { createContactMessage } from "../controllers/contactController";
import { validate } from "../middleware/validate";
import { contactSchema } from "../utils/schemas/contactSchema";

const router = Router();

router.post("/", validate(contactSchema), createContactMessage);

export default router;
