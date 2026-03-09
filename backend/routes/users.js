const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route GET /api/users/technicians
// @desc Get all technicians or search by rating
router.get('/technicians', async (req, res) => {
    try {
        const technicians = await User.find({ role: 'technician' })
            .select('-__v')
            .sort({ rating: -1 });
        res.json(technicians);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route GET /api/users/technician/:id
// @desc Get technician profile and portfolio
router.get('/technician/:id', async (req, res) => {
    try {
        const tech = await User.findOne({ _id: req.params.id, role: 'technician' }).select('-__v');
        if (!tech) return res.status(404).json({ message: 'Technician not found' });
        res.json(tech);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route PUT /api/users/technician/portfolio
// @desc Add item to portfolio (Technician only)
router.put('/technician/portfolio', auth(['technician']), async (req, res) => {
    try {
        const { imageUrl, description } = req.body;
        const user = await User.findById(req.user.id);

        user.portfolio.unshift({ imageUrl, description });
        await user.save();
        res.json(user.portfolio);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route PUT /api/users/technician/services
// @desc Add or update service (Technician only)
router.put('/technician/services', auth(['technician']), async (req, res) => {
    try {
        const { name, price, duration } = req.body;
        const user = await User.findById(req.user.id);

        user.services.push({ name, price, duration });
        await user.save();
        res.json(user.services);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
