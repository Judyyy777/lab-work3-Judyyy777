import express from "express";
import {
  getEnrollments,
  createEnrollment,
} from "../controllers/enrollmentsController.js";

const router = express.Router();

router.get("/", getEnrollments);
router.post("/", createEnrollment);

export default router;