const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log("BIT MongoDB Connected"))
  .catch(err => console.log("Connection Error:", err));

const Person = mongoose.model(
  "Person",
  new mongoose.Schema({ name: String, age: Number, roll_num: String, email: String, department: String, phone: Number, address: String, year: String }),
  "students"
);

// Read
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Create
app.post("/", async (req, res) => {
  try {
    const people = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
      roll_num: req.body.roll_num,
      email: req.body.email,
      department: req.body.department,
      phone: Number(req.body.phone),
      address: req.body.address,
      year: req.body.year
    });
    res.status(201).json(people);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Update
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        roll_num: req.body.roll_num,
        email: req.body.email,
        department: req.body.department,
        phone: Number(req.body.phone),
        address: req.body.address,
        year: req.body.year
      },
      { new: true }
    );
    if (!updated)
      return res.status(400).json({ error: "not found" });

    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete
app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(400).json({ error: "not found" });

    res.json({ message: "Deleted successfully" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.listen(4000, () => console.log("Server is running at http://localhost:4000"));
