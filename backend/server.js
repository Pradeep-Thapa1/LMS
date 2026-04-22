import express, { application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./configs/mongodb.js";
import { clerkWebhooks } from "./controller/webhooks.js";

const app = express();
dotenv.config();
await connectDB();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/clerk", express.json(), clerkWebhooks);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
