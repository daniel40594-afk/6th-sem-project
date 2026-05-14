const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    profilePic: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    role: {
        type: DataTypes.STRING,
        defaultValue: 'user'
    },
    monthlyIncome: {
        type: DataTypes.FLOAT,
        defaultValue: 20000
    },
    isDarkMode: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    notificationsEnabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    twoFactorEnabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

module.exports = User;
