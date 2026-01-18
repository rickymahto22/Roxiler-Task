const { User, Store, Rating } = require('../models');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');

// Regex from authController, maybe should utils it, but copying is fine for now
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
const validatePassword = (password) => passwordRegex.test(password);

exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();

        res.json({
            totalUsers,
            totalStores,
            totalRatings,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.addUser = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        if (!validatePassword(password)) {
            return res.status(400).json({
                message: 'Password must be 8-16 characters, include at least one uppercase letter and one special character.'
            });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
            role: role || 'user', // Default to user if not specified, though admin should specify
        });

        res.status(201).json({ message: 'User created successfully.', user });
    } catch (error) {
        console.error(error);
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
        }
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.addStore = async (req, res) => {
    try {
        // Admin adds store. Who is the owner?
        // Requirement says "Can add new stores... " and "Store Owner" exists.
        // Usually a store is linked to a Store Owner.
        // The requirement is vague on *linking* at creation. 
        // Maybe we just create the store and assign an owner? Or owner is optional?
        // "Store Owner... View a list of users who have submitted ratings for their store."
        // This implies a relationship.
        // Let's assume we pass `ownerId` in body if available, or we can assign later.
        // For now, let's just create the store.

        const { name, email, address, ownerId } = req.body;

        const store = await Store.create({
            name,
            email,
            address,
            ownerId: ownerId || null // Optional if not provided
        });

        res.status(201).json({ message: 'Store created successfully.', store });
    } catch (error) {
        console.error(error);
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
        }
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const { search, role, sortBy, order } = req.query;

        const where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { email: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } },
            ];
        }
        if (role) {
            where.role = role;
        }

        const users = await User.findAll({
            where,
            include: [
                {
                    model: Store,
                    // If the user is a Store Owner, their Rating should also be displayed. 
                    // Store model has `rating`.
                    required: false
                }
            ],
            order: [[sortBy || 'name', order === 'desc' ? 'DESC' : 'ASC']],
            attributes: { exclude: ['password'] }
        });

        // Format response to flatten store rating if needed, but returning nested Store object is fine.
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.getStores = async (req, res) => {
    try {
        const { search, sortBy, order } = req.query;

        const where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { email: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } },
            ];
        }

        const stores = await Store.findAll({
            where,
            order: [[sortBy || 'name', order === 'desc' ? 'DESC' : 'ASC']],
        });

        res.json(stores);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
