const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize, User } = require('./models');
const apiRoutes = require('./routes/api');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', apiRoutes);

// Database connection and server start
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(async () => {
    console.log('Database synced successfully');
    
    // Create default user if not exists
    const userCount = await User.count();
    if (userCount === 0) {
        await User.create({
            name: 'Daniel Finance',
            email: 'test@gmail.com',
            monthlyIncome: 20000,
            isDarkMode: false
        });
        console.log('Default user created.');
    }

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error('Failed to sync database:', err);
});
