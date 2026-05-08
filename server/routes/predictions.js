const express = require('express');
const router = express.Router();
const Prediction = require('../models/Prediction');

router.post('/', async (req, res) => {
    const { patient, symptoms, disease, confidence } = req.body;

    try {
        const prediction = await Prediction.create({
            patient, symptoms, disease, confidence
        });
        res.status(201).json(prediction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:patientId', async (req, res) => {
    try {
        const predictions = await Prediction.find({ patient: req.params.patientId }).sort({ date: -1 });
        res.json(predictions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
