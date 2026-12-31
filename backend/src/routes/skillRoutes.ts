import { Router } from "express";

import {
  createSkill,
  getSkills,
  getSkillById,
  updateSkill,
  deleteSkill,
} from "../controllers/skillController";

import { authenticateAdmin } from "../middleware/authenticateAdmin";
import { validate } from "../middleware/validate";

import {
  createSkillSchema,
  updateSkillSchema,
} from "../utils/schemas/skillSchema";

const router = Router();

// Local development only: allow Skills management without login.
const localSkillsEditing =
  process.env.SKILLS_LOCAL_EDIT === "true" &&
  process.env.NODE_ENV === "development";

if (!localSkillsEditing) {
  router.use(authenticateAdmin);
}

router.post("/", validate(createSkillSchema), createSkill);
router.get("/", getSkills);
router.get("/:id", getSkillById);
router.patch("/:id", validate(updateSkillSchema), updateSkill);
router.delete("/:id", deleteSkill);

export default router;
