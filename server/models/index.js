const sequelize = require('../config/db');
const User = require('./User');
const Transaction = require('./Transaction');
const Category = require('./Category');
const Goal = require('./Goal');
const { Highlight, Blog } = require('./Content');

// Define Relationships
User.hasMany(Transaction, { foreignKey: 'userId', onDelete: 'CASCADE' });
Transaction.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Category, { foreignKey: 'userId', onDelete: 'CASCADE' });
Category.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Goal, { foreignKey: 'userId', onDelete: 'CASCADE' });
Goal.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
    sequelize,
    User,
    Transaction,
    Category,
    Goal,
    Highlight,
    Blog
};
