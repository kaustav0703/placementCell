import express from "express";
import passport from "passport";
import { checkAuthentication } from "../config/passport.js";
import { dashboard } from "../controllers/dashBoardController.js";
import { downloadCSVReport } from "../controllers/reportController.js";

// requiring files
import {
  profile,
  updateUser,
  signIn,
  signUp,
  create,
  createSession,
  destroySession,
} from "../controllers/userController.js";
const router = express.Router();

// router for checking up the profile
router.get("/profile", checkAuthentication, profile);

//updating user profile
router.post("/update", checkAuthentication, updateUser);

// route for dashboard
router.get("/dashboard", dashboard);

// router for sign in page
router.get("/", signIn);

// route for sign up page
router.get("/sign-up", signUp);

// route for creating a new User
router.post("/create", create);

// use passport as middleware to authenticate
router.post(
  "/create-session",
  passport.authenticate("local", { failureRedirect: "/" }),
  createSession
);

// route for logout button
router.get("/sign-out", destroySession);

// route for downloading csv reports
router.get("/download", downloadCSVReport);

export default router;
