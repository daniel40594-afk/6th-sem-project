import React from 'react';

const FinancialNews = () => {
    const newsItems = [
        { id: 1, headline: 'Global Markets Rally Amid Positive Economic Data', source: 'Finance Weekly', time: '2 hours ago' },
        { id: 2, headline: 'Central Bank Announces Unchanged Interest Rates', source: 'Market Watch', time: '5 hours ago' },
        { id: 3, headline: 'Tech Stocks Surge After Earnings Reports Beat Expectations', source: 'Tech Daily', time: '8 hours ago' },
        { id: 4, headline: 'New Tax Regulations to Impact Freelancers and Small Businesses', source: 'Economy Insider', time: '1 day ago' },
        { id: 5, headline: 'Real Estate Prices Cool Down in Major Metropolitan Areas', source: 'Property News', time: '2 days ago' }
    ];

    return (
        <div className="financial-news glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div className="section-header" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--sidebar-bg)' }}>Financial News</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Live updates from the market</p>
            </div>
            
            <div className="news-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {newsItems.map(news => (
                    <div 
                        key={news.id} 
                        className="news-item" 
                        style={{ padding: '16px', background: '#fdfdfd', borderRadius: '8px', borderLeft: '4px solid #3b82f6', transition: 'all 0.2s ease', cursor: 'pointer' }}
                        onMouseOver={(e) => { e.currentTarget.style.background = '#f0f7ff'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = '#fdfdfd'; }}
                    >
                        <h4 style={{ margin: '0 0 6px 0', color: 'var(--text-primary)', fontSize: '1rem', lineHeight: '1.4' }}>{news.headline}</h4>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.8rem', color: '#111827', fontWeight: '600' }}>{news.source}</span>
                            <span style={{ fontSize: '0.75rem', color: '#888' }}>{news.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FinancialNews;
