import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: "Driver" },
  pickup: String,
  drop: String,
  price: Number,
  status: String,  // completed, cancelled, ongoing
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Ride", rideSchema);
