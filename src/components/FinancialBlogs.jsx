import React, { useState, useEffect } from 'react';

const FinancialBlogs = () => {
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/blogs')
            .then(res => res.json())
            .then(data => setBlogs(Array.isArray(data) ? data : []))
            .catch(console.error);
    }, []);

    if (selectedBlog) {
        return (
            <div className="financial-blogs glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', padding: '30px' }}>
                <button 
                    onClick={() => setSelectedBlog(null)}
                    style={{ alignSelf: 'flex-start', background: 'transparent', border: 'none', color: '#3b82f6', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem', padding: '0' }}
                >
                    ← Back to Blogs
                </button>
                <div style={{ marginTop: '10px' }}>
                    <h2 style={{ margin: '0 0 10px 0', color: 'var(--text-primary)' }}>{selectedBlog.title}</h2>
                    <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{selectedBlog.date}</span>
                </div>
                <div style={{ marginTop: '10px', color: 'var(--text-primary)', lineHeight: '1.8', fontSize: '1.05rem' }}>
                    <p>{selectedBlog.excerpt}</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="financial-blogs glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div className="section-header" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>Financial Blogs & Insights</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Latest news and articles curated for you</p>
            </div>
            
            <div className="blogs-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {blogs.map(blog => (
                    <div 
                        key={blog.id} 
                        className="blog-card" 
                        style={{ padding: '20px', background: 'var(--input-bg, #fdfdfd)', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.08))', transition: 'all 0.3s ease', cursor: 'pointer' }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.05)'; e.currentTarget.style.borderColor = 'var(--text-primary)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border-color, rgba(0,0,0,0.08))'; }}
                        onClick={() => setSelectedBlog(blog)}
                    >
                        <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-primary)', fontSize: '1.1rem' }}>{blog.title}</h4>
                        <p style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{blog.excerpt}</p>
                        <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{blog.date}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FinancialBlogs;
