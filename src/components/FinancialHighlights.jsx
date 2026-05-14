import React, { useState, useEffect } from 'react';

const FinancialHighlights = () => {
    const [highlights, setHighlights] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/highlights')
            .then(res => res.json())
            .then(data => setHighlights(Array.isArray(data) ? data : []))
            .catch(console.error);
    }, []);

    return (
        <div className="financial-highlights glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div className="section-header" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>Financial Highlights</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Key takeaways from the current market</p>
            </div>
            
            <div className="highlights-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {highlights.map(item => (
                    <div 
                        key={item.id} 
                        className="highlight-item" 
                        style={{ padding: '16px', background: 'var(--input-bg, #fdfdfd)', borderRadius: '8px', borderLeft: '4px solid #10b981', transition: 'all 0.2s ease', cursor: 'default' }}
                        onMouseOver={(e) => { e.currentTarget.style.background = 'var(--bg-color)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = 'var(--input-bg, #fdfdfd)'; }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <h4 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1rem', lineHeight: '1.4' }}>{item.title}</h4>
                            <span style={{ fontSize: '0.7rem', padding: '2px 8px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>{item.category}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FinancialHighlights;
