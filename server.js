import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load variables from .env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());          // allows our React app (different port) to call this API
app.use(express.json());  // lets us parse JSON request bodies later

// A simple route to confirm the server is alive and reachable
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
