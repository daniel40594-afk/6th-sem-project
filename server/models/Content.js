const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Highlight = sequelize.define('Highlight', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    category: { type: DataTypes.STRING }
});

const Blog = sequelize.define('Blog', {
    title: { type: DataTypes.STRING, allowNull: false },
    excerpt: { type: DataTypes.TEXT, allowNull: false },
    content: { type: DataTypes.TEXT },
    date: { type: DataTypes.STRING }
});

module.exports = { Highlight, Blog };
