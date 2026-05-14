const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Goal = sequelize.define('Goal', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    targetAmount: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    currentAmount: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    deadline: {
        type: DataTypes.DATEONLY
    }
});

module.exports = Goal;
