const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: {
                args: [20, 60],
                msg: "Name must be between 20 and 60 characters long."
            }
        },
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        // Password validation (8-16 chars, 1 uppercase, 1 special) will be handled in controller/hashing
        // Storing regex here for pre-hash validation is tricky, better in service layer.
    },
    address: {
        type: DataTypes.STRING,
        validate: {
            len: [0, 400], // Max 400
        },
    },
    role: {
        type: DataTypes.ENUM('admin', 'user', 'store_owner'),
        defaultValue: 'user',
    },
});

module.exports = User;
