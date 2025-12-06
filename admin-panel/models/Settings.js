import mongoose from "mongoose";

const settingSchema = new mongoose.Schema({
  surgeMultiplier: { type: Number, default: 1 },
  rainMode: { type: Boolean, default: false }
});

export default mongoose.model("Settings", settingSchema);
