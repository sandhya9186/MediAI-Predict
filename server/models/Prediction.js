const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    symptoms: [{ type: String, required: true }],
    disease: { type: String, required: true },
    confidence: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prediction', predictionSchema);
