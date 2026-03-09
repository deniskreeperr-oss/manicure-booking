const express = require('express');
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

const router = express.Router();

// @route POST /api/bookings
// @desc Create a new booking (Customer)
router.post('/', auth(['customer', 'admin']), async (req, res) => {
    try {
        const { technicianId, serviceName, price, date, notes } = req.body;

        const newBooking = new Booking({
            customer: req.user.id,
            technician: technicianId,
            serviceName,
            price,
            date,
            notes
        });

        const booking = await newBooking.save();
        res.json(booking);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route GET /api/bookings/me
// @desc Get logged-in user's bookings (Customer or Technician)
router.get('/me', auth(), async (req, res) => {
    try {
        let bookings;
        if (req.user.role === 'customer') {
            bookings = await Booking.find({ customer: req.user.id })
                .populate('technician', 'firstName lastName username')
                .sort({ date: 1 });
        } else if (req.user.role === 'technician') {
            bookings = await Booking.find({ technician: req.user.id })
                .populate('customer', 'firstName lastName username')
                .sort({ date: 1 });
        } else {
            // Admin sees all
            bookings = await Booking.find().sort({ date: -1 });
        }

        res.json(bookings);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route PUT /api/bookings/:id/status
// @desc Update booking status (Technician or Admin or Customer to cancel)
router.put('/:id/status', auth(), async (req, res) => {
    try {
        const { status } = req.body;
        let booking = await Booking.findById(req.params.id);

        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        // Authorization checks
        if (req.user.role === 'customer' && status !== 'cancelled') {
            return res.status(403).json({ message: 'Customers can only cancel bookings' });
        }
        if (req.user.role === 'technician' && booking.technician.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to change this booking' });
        }

        booking.status = status;
        await booking.save();
        res.json(booking);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
