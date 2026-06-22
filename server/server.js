const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const medicineRoutes = require("./routes/medicineRoutes");


dotenv.config();

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/medicines", medicineRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MediQ Backend Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
