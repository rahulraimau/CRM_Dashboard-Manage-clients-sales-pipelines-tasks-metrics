const mongoose = require('mongoose');
const ClientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  company: { type: String },
  stage: { type: String },
  region: { type: String },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Client', ClientSchema);
