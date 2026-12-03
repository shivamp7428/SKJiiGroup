import express from "express";
import { createCourse, addTopic, getCourse } from "../controller/courseController.js";
import adminAuth from "../middleware/CourseAuth.js";

const router = express.Router();

router.post("/create", adminAuth, createCourse);
router.post("/:courseId/topic", adminAuth, addTopic);
router.get("/:courseId/getCourse" , getCourse);
export default router;
