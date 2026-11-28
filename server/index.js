import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 4000;
const origin = (process.env.ORIGIN && process.env.ORIGIN.split(",")) || "http://localhost:5173,http://localhost:3000".split(",");

app.use(
  cors({
    origin: origin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  }),
);

app.get("/", (_request, response) => {
  response.json({ message: "Server is running" });
});

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
