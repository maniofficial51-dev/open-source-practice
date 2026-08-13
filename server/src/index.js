import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { notes } from "./data.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

app.get("/api/notes", (_req, res) => {
  res.json([...notes].sort((a, b) => b.id - a.id));
});

app.post("/api/notes", (req, res) => {
  const title = String(req.body.title || "").trim();
  const content = String(req.body.content || "").trim();

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required."
    });
  }

  const note = {
    id: notes.length ? Math.max(...notes.map((item) => item.id)) + 1 : 1,
    title,
    content,
    createdAt: new Date().toISOString()
  };

  notes.push(note);
  return res.status(201).json(note);
});

app.put("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found." });
  }

  const title = String(req.body.title || "").trim();
  const content = String(req.body.content || "").trim();

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required."
    });
  }

  note.title = title;
  note.content = content;

  return res.json(note);
});

app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Note not found." });
  }

  notes.splice(index, 1);
  return res.status(204).send();
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error." });
});

app.listen(port, () => {
  console.log(`Open Source Practice API running on port ${port}`);
});
