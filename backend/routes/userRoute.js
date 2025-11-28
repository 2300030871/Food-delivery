// Existing imports
import express from "express";
import User from "../models/userModel.js";
import { loginUser, registerUser } from "../controllers/userController.js";

const userRouter = express.Router();

// POST routes
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// ✅ Add GET route to fetch all users
userRouter.get("/", async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default userRouter;
