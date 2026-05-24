
/*import express from "express";
import protect from "../middleware/authMiddleware.js";
import Application from "../models/Application.js";
import Job from "../models/Job.js";


const router = express.Router();

// APPLY FOR JOB
router.post("/apply", protect, async (req, res) => {
  try {
    const { jobId } = req.body;

    const application = await Application.create({
      job: jobId,
      student: req.user.id
    });

    res.status(201).json({
      message: "Applied successfully",
      application
    });
  } catch (error) {
    res.status(500).json({
      message: "Application failed",
      error: error.message
    });
  }
});

// GET MY APPLICATIONS
router.get("/my", protect, async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.id })
      .populate("job");

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message
    });
  }
});

export default router;*/
import express from "express";
import protect from "../middleware/authMiddleware.js";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// APPLY FOR JOB
router.post("/apply", protect, async (req, res) => {
  try {
    const { jobId } = req.body;

    // 1. Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    // 2. Check duplicate application
    const existingApplication = await Application.findOne({
      job: jobId,
      student: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You already applied for this job"
      });
    }

    // 3. Create application
    const application = await Application.create({
      job: jobId,
      student: req.user.id
    });

    res.status(201).json({
      message: "Applied successfully",
      application
    });
  } catch (error) {
    res.status(500).json({
      message: "Application failed",
      error: error.message
    });
  }
});

// GET MY APPLICATIONS
router.get("/my", protect, async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.id })
      .populate("job");

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message
    });
  }
});

router.get("/", protect, authorizeRoles("admin", "recruiter"), async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("job")
      .populate("student", "name email branch cgpa role");

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all applications",
      error: error.message
    });
  }
});

router.put("/:id/status", protect, authorizeRoles("admin", "recruiter"), async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = status;
    await application.save();

    res.json({
      message: "Application status updated successfully",
      application
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update application status",
      error: error.message
    });
  }
});

export default router;