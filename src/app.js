import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/greeting", (req, res) => {
    const rawName = typeof req.query.name === "string" ? req.query.name.trim() : "";
    const name = rawName.length > 0 ? rawName.slice(0, 80) : "world";
    res.json({ message: `Hello, ${name}!`, name });
  });

  app.use(express.static(publicDir));

  return app;
}
