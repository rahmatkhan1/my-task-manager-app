import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Get all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add task
app.post("/tasks", (req, res) => {
  const { name } = req.body;
  db.query("INSERT INTO tasks (name) VALUES (?)", [name], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(201);
  });
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  db.query("DELETE FROM tasks WHERE id = ?", [taskId], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

app.listen(3000, () => console.log("🚀 Backend running on port 3000"));
