const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  email:       { type: String, trim: true, lowercase: true },
  phone:       { type: String, required: true, trim: true },
  city:        { type: String, trim: true },
  serviceType: { type: String, enum: ['residential','commercial','industrial','other'], default: 'residential' },
  message:     { type: String, trim: true },
  monthlyBill: { type: Number },
  source:      { type: String, enum: ['contact_form','callback','calculator','whatsapp'], default: 'contact_form' },
  status:      { type: String, enum: ['new','contacted','converted','closed'], default: 'new' },
  notes:       { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
