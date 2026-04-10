const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true, min: 0 },
  category:    { type: String, required: true, enum: ['Coffee', 'Beverages', 'Food', 'Desserts'] },
  image:       { type: String, default: '' },
  isAvailable: { type: Boolean, default: true },
  isFeatured:  { type: Boolean, default: false },
  tags:        [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Menu', menuSchema);
