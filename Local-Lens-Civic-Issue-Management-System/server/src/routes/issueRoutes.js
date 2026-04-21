import { Router } from "express";
import {
  createIssue,
  getAllIssues,
  getMyIssues,
  getPublicIssues,
  updateIssueStatus
} from "../controllers/issueController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = Router();

router.get("/public", getPublicIssues);
router.post("/", protect, upload.single("image"), createIssue);
router.get("/me", protect, getMyIssues);
router.get("/", protect, requireAdmin, getAllIssues);
router.patch("/:id/status", protect, requireAdmin, updateIssueStatus);

export default router;
