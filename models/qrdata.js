const mongoose = require("mongoose");

const qrDataSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },

  name: String,
  phone: String,
  carname: String,
  numberplate: String,

  status: {
    type: String,
    enum: ["Not Parked", "Parked"],
    default: "Not Parked"
  },

  parkedAt: Date,
  unparkedAt: Date,

  parkingFee: {
    type: Number,
    default: 0
  },

  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending"
  }
});

module.exports = mongoose.model("QRData", qrDataSchema);
