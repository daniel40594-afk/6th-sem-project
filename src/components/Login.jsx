import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuth();
    const [isSignUp, setIsSignUp] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    

    
    const [isInitialMount, setIsInitialMount] = useState(true);

    useEffect(() => {
        setIsInitialMount(false);
    }, []);



    // UI States
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Vanta.js
    const vantaRef = useRef(null);
    const [vantaEffect, setVantaEffect] = useState(null);

    useEffect(() => {
        const loadScript = (src) => {
            return new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = src;
                script.async = true;
                script.onload = resolve;
                script.onerror = reject;
                document.body.appendChild(script);
            });
        };

        const initVanta = async () => {
            if (!window.THREE) {
                await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js');
            }
            if (!window.VANTA || !window.VANTA.GLOBE) {
                await loadScript('https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.globe.min.js');
            }

            if (!vantaEffect && vantaRef.current) {
                setVantaEffect(
                    window.VANTA.GLOBE({
                        el: vantaRef.current,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        color: 0x60203,
                        color2: 0x150404,
                        size: 0.50,
                        backgroundColor: 0xffffff
                    })
                );
            }
        };

        initVanta();

        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [vantaEffect]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Inline Validation
        if (!email || !password || (isSignUp && !name)) {
            setError('Please fill out all required fields.');
            return;
        }

        setIsLoading(true);
        setError('');

        // Simulate async API call
        setTimeout(() => {
            const cleanEmail = email.trim().toLowerCase();
            const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
            
            if (isSignUp) {
                // REGISTRATION FLOW
                try {
                    // Fetch existing users or initialize empty array
                    const existingUsers = JSON.parse(localStorage.getItem('finguard_users') || '[]');
                    
                    // Check if user already exists
                    if (existingUsers.some(u => u.email === cleanEmail)) {
                        setError('An account with this email already exists.');
                        setIsLoading(false);
                        return;
                    }

                    // Save new user
                    existingUsers.push({ name, email: cleanEmail, password });
                    localStorage.setItem('finguard_users', JSON.stringify(existingUsers));
                    
                    // Auto-login after registration
                    login(cleanEmail);
                    navigate('/transition', { replace: true });
                } catch (err) {
                    // Fallback if localStorage is blocked
                    login();
                    navigate('/transition', { replace: true });
                }
            } else {
                // LOGIN FLOW
                let isValidUser = false;
                
                // 1. Check Admin Credentials
                if (cleanEmail === 'test@gmail.com' && password === 'test123123') {
                    isValidUser = true;
                }
                // 2. Check API Key Bypass
                else if (apiKey && password === apiKey) {
                    isValidUser = true;
                }
                // 3. Check Registered Users (Local Storage)
                else {
                    try {
                        const existingUsers = JSON.parse(localStorage.getItem('finguard_users') || '[]');
                        if (existingUsers.some(u => u.email === cleanEmail && u.password === password)) {
                            isValidUser = true;
                        }
                    } catch (err) {} // Ignore localStorage errors
                }

                if (isValidUser) {
                    login(cleanEmail);
                    navigate('/transition', { replace: true });
                } else {
                    setError('Invalid email or password.');
                    setIsLoading(false);
                }
            }
        }, 1200); // 1.2s simulated loading
    };

    const toggleMode = () => {
        setIsSignUp(!isSignUp);
        setError('');
        setName('');
        setEmail('');
        setPassword('');
    };

    if (isAuthenticated && isInitialMount) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="auth-wrapper" ref={vantaRef}>
            <div className="auth-card" style={{ position: 'relative', zIndex: 1 }}>
                <div className="auth-header">
                    <h1>{isSignUp ? 'Create Account' : 'Finguard'}</h1>
                    <p>{isSignUp ? 'Sign up to manage your finances securely.' : 'Welcome back! Please enter your details.'}</p>
                </div>
                
                {error && (
                    <div className="auth-error-box">
                        <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        <span>{error}</span>
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    {isSignUp && (
                        <div className="input-group">
                            <label htmlFor="name">Full Name</label>
                            <input 
                                type="text" 
                                id="name" 
                                className={error && !name ? 'input-error' : ''}
                                placeholder="Daniel Finance" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                    )}

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            className={error && !email ? 'input-error' : ''}
                            placeholder="test@gmail.com" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                    
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <div className="password-wrapper">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                id="password" 
                                className={error && !password ? 'input-error' : ''}
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />
                            <button 
                                type="button" 
                                className="toggle-password-btn" 
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={isLoading}
                            >
                                {showPassword ? (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {!isSignUp && (
                        <div className="forgot-password">
                            <span>Forgot password?</span>
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className={`auth-submit-btn ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                    >
                        {isLoading ? <div className="spinner"></div> : (isSignUp ? 'Sign Up' : 'Sign In')}
                    </button>
                </form>

                <div className="auth-footer">
                    {isSignUp ? (
                        <p>Already have an account? <span className="auth-link" onClick={toggleMode}>Sign in</span></p>
                    ) : (
                        <p>Don't have an account? <span className="auth-link" onClick={toggleMode}>Sign up</span></p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
