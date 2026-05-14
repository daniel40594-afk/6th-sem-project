const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Transaction = sequelize.define('Transaction', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    income: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    expense: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    }
});

module.exports = Transaction;
