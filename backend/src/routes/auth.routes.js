import express from "express";
import {
    register,
    login,
    logout,
    getMe
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

// Logout route
router.post("/logout", logout);

// Protected route
router.get("/me", protect, getMe);

export default router;