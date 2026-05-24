import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

const router = express.Router();

router.get("/stats", protect, authorizeRoles("admin", "recruiter"), async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const shortlisted = await Application.countDocuments({ status: "shortlisted" });
    const rejected = await Application.countDocuments({ status: "rejected" });

    res.json({
      totalStudents,
      totalJobs,
      totalApplications,
      shortlisted,
      rejected
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard stats",
      error: error.message
    });
  }
});

export default router;