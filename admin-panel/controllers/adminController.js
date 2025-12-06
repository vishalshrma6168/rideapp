import Driver from "../models/Driver.js";
import User from "../models/User.js";
import Ride from "../models/Ride.js";
import Settings from "../models/Settings.js";

// Fetch Pending Drivers
export const getPendingDrivers = async (req, res) => {
  const drivers = await Driver.find({ status: "PENDING" });
  res.json(drivers);
};

// Approve driver
export const approveDriver = async (req, res) => {
  await Driver.findByIdAndUpdate(req.body.driverId, { status: "APPROVED" });
  res.json({ message: "Driver Approved" });
};

// Reject driver
export const rejectDriver = async (req, res) => {
  await Driver.findByIdAndUpdate(req.body.driverId, { status: "REJECTED" });
  res.json({ message: "Driver Rejected" });
};

// Update Surge Pricing
export const updateSurge = async (req, res) => {
  const { surge } = req.body;

  await Settings.updateOne({}, { surgeMultiplier: surge });
  res.json({ message: "Surge updated" });
};

// Rain / Weather Mode
export const updateWeatherMode = async (req, res) => {
  const { mode } = req.body;

  await Settings.updateOne({}, { rainMode: mode });
  res.json({ message: "Rain Mode Updated" });
};

// All Users
export const getUsers = async (req, res) => {
  const users = await User.find({});
  res.json(users);
};

// All Rides
export const getRides = async (req, res) => {
  const rides = await Ride.find({}).populate("userId driverId");
  res.json(rides);
};
