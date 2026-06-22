const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  medicineName: {
    type: String,
    required: true,
  },

  batchNumber: {
    type: String,
    required: true,
  },

  category: String,

  distributor: String,

  costPrice: Number,

  sellingPrice: Number,

  manufacturingDate: Date,

  expiryDate: Date,

  stockQuantity: Number,

  minimumStockLevel: Number,
}, {
  timestamps: true,
});

module.exports = mongoose.model("Medicine", medicineSchema);