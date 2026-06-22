const express = require("express");
const router = express.Router();

const {
  createMedicine,
  getMedicines,
} = require("../controllers/medicineController");

router.post("/", createMedicine);
router.get("/", getMedicines);

module.exports = router;