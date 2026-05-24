/*import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// CREATE JOB (only admin or recruiter)
router.post("/create", protect, authorizeRoles("admin", "recruiter"), (req, res) => {
  res.json({
    message: "Job created successfully",
    user: req.user
  });
});

export default router;*/

/*import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import Job from "../models/Job.js";

const router = express.Router();

router.post("/create", protect, authorizeRoles("admin", "recruiter"), async (req, res) => {
  try {
    const { title, company, location, salary, description } = req.body;

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Job created successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      message: "Job creation failed",
      error: error.message
    });
  }
});

router.get("/", protect, async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message
    });
  }
});

export default router;*/

import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import Job from "../models/Job.js";

const router = express.Router();

// CREATE JOB
router.post("/create", protect, authorizeRoles("admin", "recruiter"), async (req, res) => {
  try {
    const { title, company, location, salary, description } = req.body;

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Job created successfully",
      job   // ✅ THIS IS IMPORTANT
    });

  } catch (error) {
    res.status(500).json({
      message: "Job creation failed",
      error: error.message
    });
  }
});
// GET ALL JOBS
router.get("/", protect, async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message
    });
  }
});

export default router;