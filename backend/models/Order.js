const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  menuItem:  { type: mongoose.Schema.Types.ObjectId, ref: 'Menu', required: true },
  name:      { type: String, required: true },
  price:     { type: Number, required: true },
  quantity:  { type: Number, required: true, min: 1 },
});

const orderSchema = new mongoose.Schema({
  customerName:  { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  items:         [orderItemSchema],
  totalAmount:   { type: Number, required: true },
  status:        { type: String, enum: ['placed', 'preparing', 'ready', 'delivered', 'cancelled'], default: 'placed' },
  orderType:     { type: String, enum: ['dine-in', 'takeaway'], default: 'takeaway' },
  notes:         { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
