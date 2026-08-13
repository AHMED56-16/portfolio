import { Router } from "express";
import Project from "../models/Project.js";
import requirePasscode from "../middleware/requirePasscode.js";

const router = Router();

// GET all projects, sorted by "order" then most recent
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch projects." });
  }
});

// GET one project
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found." });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch project." });
  }
});

// CREATE a project (protected)
router.post("/", requirePasscode, async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: "Could not create project.", details: err.message });
  }
});

// UPDATE a project (protected)
router.put("/:id", requirePasscode, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return res.status(404).json({ error: "Project not found." });
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: "Could not update project.", details: err.message });
  }
});

// DELETE a project (protected)
router.delete("/:id", requirePasscode, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found." });
    res.json({ message: "Project deleted." });
  } catch (err) {
    res.status(500).json({ error: "Could not delete project." });
  }
});

export default router;
