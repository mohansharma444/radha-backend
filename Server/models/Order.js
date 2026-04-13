const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  products: Array,
  amount: Number,
  paymentId: String,
});

module.exports = mongoose.model("Order", orderSchema);