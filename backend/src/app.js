import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "../src/routes/auth.routes.js";

const app = express();

const getAllowedOrigins = () => (
    process.env.FRONTEND_ORIGINS ||
    "http://localhost:5173,http://127.0.0.1:5173,https://codepen-clone-yur8.vercel.app"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        callback(null, !origin || getAllowedOrigins().includes(origin));
    },
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Auth routes
app.use("/api/auth", authRoutes);

export default app;