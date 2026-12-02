import express from "express"
import cors from "cors"
import authRoutes from "../src/Routes/authRoutes.js"

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({status: "OK", message: "AnnamConnect API is running"});
});

app.use("/api/auth", authRoutes);

export default app;