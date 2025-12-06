import express from "express";
import {
  approveDriver,
  rejectDriver,
  getPendingDrivers,
  updateSurge,
  updateWeatherMode,
  getUsers,
  getRides
} from "../controllers/adminController.js";

import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Driver APIs
router.get("/drivers/pending", adminAuth, getPendingDrivers);
router.post("/drivers/approve", adminAuth, approveDriver);
router.post("/drivers/reject", adminAuth, rejectDriver);

// Settings
router.post("/settings/surge", adminAuth, updateSurge);
router.post("/settings/weather", adminAuth, updateWeatherMode);

// Overview
router.get("/users", adminAuth, getUsers);
router.get("/rides", adminAuth, getRides);

export default router;
