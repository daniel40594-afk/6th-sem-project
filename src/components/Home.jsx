import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import heroBg from '../assets/hero_bg.png';
import dashboardPreview from '../assets/dashboard_preview.png';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <header className="home-header">
                <div className="home-logo">
                    <div className="logo-dot"></div>
                    Finguard
                </div>
                <button className="home-cta-btn" onClick={() => navigate('/login')}>
                    Login
                </button>
            </header>

            <main>
                <section className="home-hero">
                    <div className="hero-badge">New: Wealth Tracking 2.0</div>
                    <h1>A New Standard in<br />Wealth Management</h1>
                    <p>
                        Experience a professional-grade financial dashboard designed for clarity, 
                        security, and performance. Manage your assets like never before.
                    </p>
                    <button className="home-cta-btn" style={{ padding: '16px 40px', fontSize: '1.1rem' }} onClick={() => navigate('/login')}>
                        Get Started Free
                    </button>
                </section>

                <section className="home-preview">
                    <div className="preview-container">
                        <img src={heroBg} alt="Nature Background" className="hero-bg-img" />
                        <img src={dashboardPreview} alt="Dashboard Mockup" className="mockup-overlay" />
                    </div>
                </section>


            </main>

            <footer style={{ padding: '80px', textAlign: 'center', color: '#6b7280', borderTop: '1px solid #f3f4f6', backgroundColor: '#fff' }}>
                <p>&copy; 2026 Finguard Finance. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Home;
