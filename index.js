const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const leadRoutes = require("./routes/leadRoutes");
require("dotenv").config();

const app = express();

connectDB();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api", leadRoutes);

app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`);
});