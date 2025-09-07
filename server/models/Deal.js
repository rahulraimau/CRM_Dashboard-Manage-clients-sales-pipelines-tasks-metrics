const mongoose = require('mongoose');
const DealSchema = new mongoose.Schema({
  title: { type: String, required: true },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
  value: { type: Number },
  stage: { type: String },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Deal', DealSchema);
