import { Application } from "../models/Application.js";

export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["applied", "reviewed", "rejected", "selected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const app = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!app)
      return res.status(404).json({ success: false, message: "Application not found" });

    res.json({ success: true, message: "Status updated", data: app });
  } catch (error) {
    console.error("❌ updateApplicationStatus error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
