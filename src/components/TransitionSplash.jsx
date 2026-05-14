import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './TransitionSplash.css';

const quotes = [
    "Wealth is the ability to fully experience life.",
    "Do not save what is left after spending, but spend what is left after saving.",
    "An investment in knowledge pays the best interest.",
    "Financial peace isn't the acquisition of stuff. It's learning to live on less than you make.",
    "The stock market is a device for transferring money from the impatient to the patient."
];

const TransitionSplash = () => {
    const navigate = useNavigate();
    const [quoteIndex, setQuoteIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        // Redirect to dashboard after 7 seconds
        const redirectTimer = setTimeout(() => {
            navigate('/dashboard', { replace: true });
        }, 7000);

        // Rotate quotes every 2.3 seconds
        const quoteTimer = setInterval(() => {
            setFade(false); // trigger fade out
            setTimeout(() => {
                setQuoteIndex((prev) => (prev + 1) % quotes.length);
                setFade(true); // trigger fade in
            }, 500); // 500ms fade transition
        }, 2300);

        return () => {
            clearTimeout(redirectTimer);
            clearInterval(quoteTimer);
        };
    }, [navigate]);

    return (
        <div className="transition-splash">
            <div className="splash-content">
                <div className="logo-pulse">
                    <div className="logo-dot pulse-animation"></div>
                </div>
                <h1 className="splash-title">Finguard</h1>
                <div className="quote-container">
                    <p className={`splash-quote ${fade ? 'fade-in' : 'fade-out'}`}>
                        "{quotes[quoteIndex]}"
                    </p>
                </div>
                <div className="progress-bar-container">
                    <div className="progress-bar-fill"></div>
                </div>
                <p className="loading-text">Preparing your dashboard...</p>
            </div>
        </div>
    );
};

export default TransitionSplash;
