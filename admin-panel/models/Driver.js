import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
  name: String,
  phone: String,

  documents: {
    dl: String,
    rc: String,
    insurance: String,
    tyrePhoto: String,
    powerCheck: Boolean,
    helmet2: Boolean
  },

  status: {
    type: String,
    enum: ["PENDING", "APPROVED", "REJECTED"],
    default: "PENDING"
  },

  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Driver", driverSchema);
