const mongoose = require('mongoose');

const websiteContentSchema = new mongoose.Schema({
  key:     { type: String, required: true, unique: true, trim: true },
  value:   { type: String, required: true },
  section: { type: String, trim: true },
  type:    { type: String, enum: ['text','image','url'], default: 'text' },
}, { timestamps: true });

module.exports = mongoose.model('WebsiteContent', websiteContentSchema);
