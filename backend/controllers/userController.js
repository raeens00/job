import User from "../models/User.js";
import { sendResponse } from "../utils/response.js";

export const updateProfile = async (req, res) => {
  try {
    const user = req.user;
    const updates = req.body;
    if (updates.password) delete updates.password; // password update via separate endpoint if needed

    Object.assign(user, updates);
    await user.save();
    return sendResponse(res, 200, true, "Profile updated", user);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

export const getMyApplications = async (req, res) => {
  // can be implemented later; placeholder
  return sendResponse(res, 200, true, "Not implemented yet");
};
