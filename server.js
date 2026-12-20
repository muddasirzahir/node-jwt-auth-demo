require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory user store for demo purposes
const users = [];

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Missing fields" });
  if (users.find((u) => u.username === username))
    return res.status(409).json({ error: "User exists" });
  const hash = await bcrypt.hash(password, 10);
  users.push({ username, password: hash });
  res.status(201).json({ message: "Registered" });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/api/profile", auth, (req, res) => {
  res.json({ username: req.user.username });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Auth demo on :${PORT}`));
