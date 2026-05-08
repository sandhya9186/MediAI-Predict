const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

router.post('/', async (req, res) => {
    const { room, sender, text } = req.body;
    try {
        const message = await Message.create({ room, sender, text });
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:room', async (req, res) => {
    try {
        const messages = await Message.find({ room: req.params.room }).populate('sender', 'name role').sort({ timestamp: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
