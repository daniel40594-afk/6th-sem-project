import React from 'react';
import './Sidebar.css';
import projectLogo from '../assets/project-logo.webp';

const Sidebar = ({ user, currentView, setCurrentView, onLogout }) => {
    return (
        <aside className="sidebar">
            <div className="logo-container" onClick={() => setCurrentView('transaction-list')} title="Quick Add Transaction">
                <img src={projectLogo} alt="Project Logo" className="logo-img" />
            </div>

            <nav className="nav-menu">
                <div className={`nav-item ${currentView === 'overview' ? 'active' : ''}`} onClick={() => setCurrentView('overview')}>
                    <span className="icon">⌂</span>
                    <span className="tooltip">Dashboard</span>
                </div>
                <div className={`nav-item ${currentView === 'summary-cards' ? 'active' : ''}`} onClick={() => setCurrentView('summary-cards')}>
                    <span className="icon">💳</span>
                    <span className="tooltip">Summary Cards</span>
                </div>
                <div className={`nav-item ${currentView === 'transaction-list' ? 'active' : ''}`} onClick={() => setCurrentView('transaction-list')}>
                    <span className="icon">📋</span>
                    <span className="tooltip">Transaction List</span>
                </div>
                <div className={`nav-item ${currentView === 'categories' ? 'active' : ''}`} onClick={() => setCurrentView('categories')}>
                    <span className="icon">📊</span>
                    <span className="tooltip">Categories</span>
                </div>
                {user.role?.toLowerCase() === 'user' ? (
                    <>
                        <div className={`nav-item ${currentView === 'financial-blogs' ? 'active' : ''}`} onClick={() => setCurrentView('financial-blogs')}>
                            <span className="icon">📰</span>
                            <span className="tooltip">Financial Blogs</span>
                        </div>
                        <div className={`nav-item ${currentView === 'financial-highlights' ? 'active' : ''}`} onClick={() => setCurrentView('financial-highlights')}>
                            <span className="icon">🌟</span>
                            <span className="tooltip">Financial Highlights</span>
                        </div>
                    </>
                ) : (
                    <div className={`nav-item ${currentView === 'security-panel' ? 'active' : ''}`} onClick={() => setCurrentView('security-panel')}>
                        <span className="icon">🛡️</span>
                        <span className="tooltip">Security Panel</span>
                    </div>
                )}
            </nav>

            <div className="user-profile" onClick={() => setCurrentView('settings')} style={{ cursor: 'pointer' }}>
                <div className="avatar" style={{ overflow: 'hidden' }}>
                    {user?.profilePic ? (
                        <img src={user.profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        user?.name?.charAt(0) || 'U'
                    )}
                </div>
                <div className="user-info">
                    <span className="user-name">{user?.name || 'Loading...'}</span>
                    <button className="logout-btn" onClick={(e) => { e.stopPropagation(); onLogout(); }}>Log out</button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
