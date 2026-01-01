const express = require("express");
const cors = require("cors");
const db = require("./connection");

const app = express();
app.use(cors());
app.use(express.json());

// --------------------
// Test API
// --------------------
app.get("/", (req, res) => {
  res.send("Backend running successfully!");
});

// --------------------
// ✅ GET WORDS BY LEVEL
// GET /words/:level
// --------------------
app.get("/words/:level", (req, res) => {
  const { level } = req.params;

  const query = "SELECT word FROM word_tb WHERE level = ?";

  db.query(query, [level], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json(result); // [{word:"CAT"}, {word:"DOG"}]
  });
});

// --------------------
// ADD PLAYER
// --------------------
app.post("/player", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name required" });
  }

  const query = "INSERT INTO player (name) VALUES (?)";

  db.query(query, [name], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ pid: result.insertId });
  });
});

// --------------------
// GET PLAYER NAME BY PID
// --------------------
app.get("/player/:pid", (req, res) => {
  const { pid } = req.params;

  const query = "SELECT name FROM player WHERE pid = ?";

  db.query(query, [pid], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Player not found" });
    }

    res.json(result[0]); // { name: "akku" }
  });
});

// --------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
