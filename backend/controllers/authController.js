import User from "../models/User.js";
import { generateToken } from "../utils/jwtUtils.js";
import { sendResponse } from "../utils/response.js";

// 🔹 Register User (Candidate/Recruiter)
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return sendResponse(res, 400, false, "Email already exists");

    const user = await User.create({ name, email, password, role });
    const token = generateToken(user._id, user.role);

    sendResponse(res, 201, true, "User registered successfully", {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (err) {
    sendResponse(res, 500, false, err.message);
  }
};

// 🔹 Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return sendResponse(res, 400, false, "Invalid credentials");

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return sendResponse(res, 400, false, "Invalid credentials");

    const token = generateToken(user._id, user.role);

    sendResponse(res, 200, true, "Login successful", {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (err) {
    sendResponse(res, 500, false, err.message);
  }
};
