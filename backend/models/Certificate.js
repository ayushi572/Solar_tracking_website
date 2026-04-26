const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  title:         { type: String, required: true, trim: true },
  issuer:        { type: String, trim: true },
  year:          { type: String },
  description:   { type: String, trim: true },
  imageUrl:      { type: String },
  imagePublicId: { type: String },
  order:         { type: Number, default: 0 },
  isActive:      { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Certificate', certificateSchema);
