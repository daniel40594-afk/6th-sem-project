const { Blog, Highlight } = require('./models');

const seedData = async () => {
    try {
        await Blog.bulkCreate([
            {
                title: 'Understanding Mutual Funds',
                excerpt: 'A beginner\'s guide to investing in mutual funds and how they can compound your wealth over time.',
                content: 'Mutual funds pool money from many investors to purchase broad portfolios of stocks, bonds, or other securities...',
                date: 'May 12, 2026'
            },
            {
                title: 'Top 5 Index Funds for 2026',
                excerpt: 'Discover the best performing index funds to secure your retirement and outpace inflation.',
                content: 'Index funds offer broad market exposure, low operating expenses, and low portfolio turnover...',
                date: 'May 10, 2026'
            },
            {
                title: 'How to Build an Emergency Fund',
                excerpt: 'Learn the practical steps to save 6 months of living expenses without stretching your budget.',
                content: 'An emergency fund is a stash of money set aside to cover the financial surprises life throws your way...',
                date: 'May 05, 2026'
            },
            {
                title: 'Navigating the Crypto Market',
                excerpt: 'Key strategies for diversifying your portfolio with digital assets while minimizing risk.',
                content: 'Cryptocurrency is highly volatile, so diversification and risk management are paramount...',
                date: 'Apr 28, 2026'
            }
        ]);

        await Highlight.bulkCreate([
            {
                title: 'S&P 500 Hits Record High',
                description: 'Driven by strong tech sector earnings and steady inflation data.',
                category: 'Market'
            },
            {
                title: 'Gold Prices Stabilize at 22K Levels',
                description: 'Precious metals see a plateau after a week of aggressive trading.',
                category: 'Commodities'
            },
            {
                title: 'Interest Rates Unchanged',
                description: 'The central bank maintains current rates, signaling economic confidence.',
                category: 'Economy'
            },
            {
                title: 'Tech Giants Announce AI Expansions',
                description: 'Major players increase R&D budgets for the upcoming fiscal year.',
                category: 'Tech'
            },
            {
                title: 'Real Estate Growth Slows',
                description: 'Mortgage rates lead to a cooling effect in the housing market.',
                category: 'Real Estate'
            }
        ]);

        console.log('Seed data inserted successfully!');
    } catch (err) {
        console.error('Failed to seed data:', err);
    }
};

seedData();
