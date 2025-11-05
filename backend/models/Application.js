import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    job_id: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    recruiter_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    fullName: String,
    email: String,
    skills: String,
    experience: String,
    resume: String,

    status: {
      type: String,
      enum: ["applied", "reviewed", "rejected", "selected"],
      default: "applied",
    },
    applied_on: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Application = mongoose.model("Application", applicationSchema);
