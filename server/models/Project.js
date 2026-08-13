import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    partNumber: { type: String, required: true }, // e.g. "REV-2026-01" (datasheet-style ID)
    title: { type: String, required: true },
    category: { type: String, required: true }, // e.g. "Personal Hardware Project"
    year: { type: String, required: true },
    summary: { type: String, required: true },
    highlights: [{ type: String }], // bullet points
    stack: [{ type: String }], // tools/components used
    order: { type: Number, default: 0 }, // controls display order
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
