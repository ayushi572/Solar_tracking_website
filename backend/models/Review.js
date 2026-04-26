const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  authorName:  { type: String, required: true },
  authorPhoto: { type: String },
  rating:      { type: Number, required: true, min: 1, max: 5 },
  text:        { type: String },
  time:        { type: Date },
  googleId:    { type: String, unique: true, sparse: true },
  source:      { type: String, enum: ['google','manual'], default: 'google' },
  isApproved:  { type: Boolean, default: true },
  isFeatured:  { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
