const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Store } = require('../models');

// Regex for password validation
// 8-16 chars, at least one uppercase, at least one special char
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;

const validatePassword = (password) => {
    return passwordRegex.test(password);
};

exports.signup = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        // Validate Password
        if (!validatePassword(password)) {
            return res.status(400).json({
                message: 'Password must be 8-16 characters, include at least one uppercase letter and one special character.'
            });
        }

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already in use.' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        // Use default 'user' role if not specified or if strictly enforcing normal signup
        // Requirement: "Normal users should be able to sign up... System Admin can add new users... "
        // So public signup is likely only for 'user' or maybe 'store_owner' if allowed?
        // Let's assume public signup is for 'user' role primarily.

        // For the sake of the challenge, let's allow passing role, but restrict 'admin' creation to admins only?
        // Requirement says Admin adds admin users.
        // So public signup -> 'user' (default).

        const userRole = 'user'; // Force user role for public signup

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
            role: userRole
        });

        res.status(201).json({ message: 'User registered successfully.' });
    } catch (error) {
        console.error(error);
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
        }
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: 'Invalid password.' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: '24h',
        });

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                address: user.address // returning address too as it might be useful
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.userId;

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        const isValidPassword = await bcrypt.compare(currentPassword, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: 'Invalid current password.' });
        }

        if (!validatePassword(newPassword)) {
            return res.status(400).json({
                message: 'Password must be 8-16 characters, include at least one uppercase letter and one special character.'
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.json({ message: 'Password updated successfully.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
