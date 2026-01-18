const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Store = sequelize.define('Store', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isEmail: true,
        },
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [0, 400],
        },
    },
    rating: {
        type: DataTypes.FLOAT,
        defaultValue: 0,
    },
    ratingCount: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    ownerId: {
        type: DataTypes.INTEGER,
        allowNull: true,
    }
});

module.exports = Store;
