const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Category = sequelize.define('Category', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    budgetLimit: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    }
});

module.exports = Category;
