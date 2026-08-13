import { Router } from "express";
import Achievement from "../models/Achievement.js";
import requirePasscode from "../middleware/requirePasscode.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const items = await Achievement.find().sort({ order: 1, createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch achievements." });
  }
});

router.post("/", requirePasscode, async (req, res) => {
  try {
    const item = await Achievement.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Could not create achievement.", details: err.message });
  }
});

router.put("/:id", requirePasscode, async (req, res) => {
  try {
    const item = await Achievement.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ error: "Achievement not found." });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Could not update achievement.", details: err.message });
  }
});

router.delete("/:id", requirePasscode, async (req, res) => {
  try {
    const item = await Achievement.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Achievement not found." });
    res.json({ message: "Achievement deleted." });
  } catch (err) {
    res.status(500).json({ error: "Could not delete achievement." });
  }
});

export default router;
