import express from "express";
import { getGrades, createGrade } from "../controllers/gradesController.js";

const router = express.Router();

router.get("/", getGrades);
router.post("/", createGrade);

export default router;