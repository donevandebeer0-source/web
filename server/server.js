require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// routes
app.use("/api/products", productRoutes);

// test route
app.get("/", (req, res) => {
  res.json({ message: "Backend running" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});