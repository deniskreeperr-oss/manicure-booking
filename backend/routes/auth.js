const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

/**
 * Validates Telegram WebApp InitData.
 */
function validateTelegramWebAppData(initData, botToken) {
    const urlParams = new URLSearchParams(initData);
    const hash = urlParams.get('hash');
    urlParams.delete('hash');

    const dataCheckString = Array.from(urlParams.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, value]) => `${key}=${value}`)
        .join('\n');

    const secretKey = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
    const calculatedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

    return calculatedHash === hash;
}

// @route POST /api/auth/telegram
// @desc Authenticate user via Telegram WebApp data
router.post('/telegram', async (req, res) => {
    try {
        const { initData, start_param } = req.body;

        // In a real environment, you should validate the initData via botToken:
        // const IS_VALID = validateTelegramWebAppData(initData, process.env.BOT_TOKEN);
        // if (!IS_VALID) return res.status(401).json({ message: 'Invalid Telegram data' });

        // Since we receive JSON directly from the client during mock/testing:
        const urlParams = new URLSearchParams(initData || '');
        const userStr = urlParams.get('user');

        // For development fallback (if not using real Telegram initData):
        let tgUser;
        if (userStr) {
            tgUser = JSON.parse(userStr);
        } else {
            // Mock user if run locally without Telegram
            tgUser = {
                id: '123456789',
                first_name: 'Test',
                last_name: 'User',
                username: 'testuser'
            };
        }

        let user = await User.findOne({ telegramId: tgUser.id.toString() });

        if (!user) {
            // Create new user (default role: customer)
            // Check if start_param says 'technician' if we want invite links
            let role = 'customer';
            if (start_param === 'technician_invite') {
                role = 'technician';
            }

            user = new User({
                telegramId: tgUser.id.toString(),
                username: tgUser.username || '',
                firstName: tgUser.first_name || '',
                lastName: tgUser.last_name || '',
                role
            });
            await user.save();
        }

        // Generate JWT
        const payload = {
            user: {
                id: user.id,
                telegramId: user.telegramId,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '7d' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, user });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route GET /api/auth/me
// @desc Get current user
const auth = require('../middleware/auth');
router.get('/me', auth(), async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json(user);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
