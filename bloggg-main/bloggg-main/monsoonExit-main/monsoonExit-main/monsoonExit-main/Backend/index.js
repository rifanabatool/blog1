const express = require("express");
const cors = require("cors");
require("./connection");
const BlogModel = require("./model");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.post("/add", async (req, res) => {
  try {
    await BlogModel.create(req.body);
    res.status(201).json({ message: "Blog added" });
  } catch (error) {
    console.error("Add error:", error);
    res.status(500).json({ message: "Failed to add blog" });
  }
});


app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.json(data);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
});


app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Failed to delete blog" });
  }
});


app.put("/update/:id", async (req, res) => {
  try {
    const updated = await BlogModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.json({ message: "Blog updated", data: updated });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Failed to update blog" });
  }
});
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});