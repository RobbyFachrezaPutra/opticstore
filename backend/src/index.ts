import express from "express";
import cors from "cors";
import { PORT } from "./config";



const app = express();

app.use(cors());
app.use(express.json());

app.get("/ping", (req, res) => {
  res.json({ message: "pong 🚀" });
});

const port = PORT || 5000;

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
