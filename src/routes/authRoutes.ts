import express from "express";
import {
  registerUser,
  loginUser,
  resetPassword,
  getMe,
} from "../controllers/userController";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.post("/reset-password", resetPassword);

export default router;
