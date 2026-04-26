const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:          { type: String, required: true, trim: true },
  client:         { type: String, trim: true },
  location:       { type: String, trim: true },
  capacity:       { type: String, trim: true },
  type:           { type: String, enum: ['residential','commercial','industrial'], default: 'residential' },
  description:    { type: String, trim: true },
  beforeImageUrl: { type: String },
  afterImageUrl:  { type: String },
  mainImageUrl:   { type: String },
  galleryImages:  [{ url: String, publicId: String }],
  completedDate:  { type: Date },
  savings:        { type: String },
  featured:       { type: Boolean, default: false },
  order:          { type: Number, default: 0 },
  isActive:       { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
