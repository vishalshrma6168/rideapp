import express from "express";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();
app.use(express.json());

// Admin API
app.use("/admin", adminRoutes);

app.listen(5000, () => {
  console.log("Admin Panel Running on port 5000");
});
