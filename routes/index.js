// routes/index.js
import express from "express";
import userRoutes from "./users.js";
import studentRoutes from "./students.js";
import interviewRoutes from "./interview.js";

const routers = express.Router();

// user routes
routers.use("/", userRoutes);

// student routes
routers.use("/student", studentRoutes);

// interview routes
routers.use("/interview", interviewRoutes);

export default routers;
