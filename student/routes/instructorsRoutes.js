import express from "express";
import {
  getInstructors,
  createInstructor,
} from "../controllers/instructorsController.js";

const router = express.Router();

router.get("/", getInstructors);
router.post("/", createInstructor);

export default router;