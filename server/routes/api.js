const express = require('express');
const router = express.Router();
const { User, Transaction, Category, Highlight, Blog } = require('../models');

// Middleware to isolate users based on x-user-email header
router.use(async (req, res, next) => {
    const email = req.headers['x-user-email'];
    if (!email && req.path !== '/blogs' && req.path !== '/highlights') {
        return res.status(401).json({ error: 'Unauthorized: No user email provided' });
    }
    
    if (email) {
        let user = await User.findOne({ where: { email } });
        if (!user) {
            // Auto-create missing user (e.g. registered locally)
            user = await User.create({
                name: email.split('@')[0],
                email: email,
                monthlyIncome: 20000,
                isDarkMode: false,
                role: 'user'
            });
        }
        req.user = user;
    }
    next();
});

// User & Settings Routes
router.get('/user', async (req, res) => {
    try {
        res.json(req.user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/user', async (req, res) => {
    try {
        await req.user.update(req.body);
        res.json(req.user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Transactions Routes
router.get('/transactions', async (req, res) => {
    try {
        const transactions = await Transaction.findAll({ where: { userId: req.user.id }, order: [['date', 'DESC']] });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/transactions', async (req, res) => {
    try {
        const transaction = await Transaction.create({ ...req.body, userId: req.user.id });
        res.json(transaction);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/transactions/:id', async (req, res) => {
    try {
        // Only delete if it belongs to the user
        const deleted = await Transaction.destroy({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ success: deleted > 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Categories Routes
router.get('/categories', async (req, res) => {
    try {
        const categories = await Category.findAll({ where: { userId: req.user.id } });
        res.json(categories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/categories', async (req, res) => {
    try {
        const category = await Category.create({ ...req.body, userId: req.user.id });
        res.json(category);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Content Routes (Highlights & Blogs)
router.get('/highlights', async (req, res) => {
    try {
        const highlights = await Highlight.findAll();
        res.json(highlights);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/blogs', async (req, res) => {
    try {
        const blogs = await Blog.findAll({ order: [['createdAt', 'DESC']] });
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
