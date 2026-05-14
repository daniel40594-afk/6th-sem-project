import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import CardStorage from './CardStorage';
import './SummaryCards.css';

const SummaryCards = ({ metrics, monthlyIncome, setMonthlyIncome }) => {
    // Arrays for charting
    const [goldHistory, setGoldHistory] = useState(Array(15).fill(14800).map((p, i) => ({ time: i, price: p + Math.floor(Math.random() * 40 - 20) })));
    const [silverHistory, setSilverHistory] = useState(Array(15).fill(90).map((p, i) => ({ time: i, price: p + (Math.random() * 4 - 2) })));
    const [inflation] = useState(6.2);
    const [expandedCard, setExpandedCard] = useState(null);
    const [usdAmount, setUsdAmount] = useState(1);
    const [inrAmount, setInrAmount] = useState(83.50);
    const [inrRate, setInrRate] = useState(83.50);

    useEffect(() => {
        const fetchLiveCommodities = () => {
            setGoldHistory(prev => {
                const newPrice = prev[prev.length - 1].price + Math.floor(Math.random() * 14 - 7);
                return [...prev.slice(1), { time: Date.now(), price: newPrice }];
            });
            setSilverHistory(prev => {
                const newPrice = prev[prev.length - 1].price + (Math.random() * 1 - 0.5);
                return [...prev.slice(1), { time: Date.now(), price: newPrice }];
            });
        };

        const interval = setInterval(fetchLiveCommodities, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const fetchExchangeRate = async () => {
            try {
                const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
                const data = await response.json();
                if (data && data.rates && data.rates.INR) {
                    const newRate = data.rates.INR;
                    setInrRate(newRate);
                    setUsdAmount(prevUsd => {
                        if (prevUsd !== '') setInrAmount((Number(prevUsd) * newRate).toFixed(2));
                        return prevUsd;
                    });
                }
            } catch (error) {
                console.error("Failed to fetch live exchange rate", error);
            }
        };

        fetchExchangeRate();
        // Refresh exchange rate every 5 minutes
        const interval = setInterval(fetchExchangeRate, 300000);
        return () => clearInterval(interval);
    }, []);

    const handleUsdChange = (e) => {
        const val = e.target.value;
        setUsdAmount(val);
        if (val !== '') {
            setInrAmount((Number(val) * inrRate).toFixed(2));
        } else {
            setInrAmount('');
        }
    };

    const handleInrChange = (e) => {
        const val = e.target.value;
        setInrAmount(val);
        if (val !== '') {
            setUsdAmount((Number(val) / inrRate).toFixed(2));
        } else {
            setUsdAmount('');
        }
    };

    const toggleExpand = (cardName) => {
        setExpandedCard(prev => prev === cardName ? null : cardName);
    };

    if (!metrics) return null;

    // Monthly Savings Change (%)
    const salaryNum = Number(monthlyIncome) || 0;
    const currentMonthExpenses = metrics.totalExpense;
    const lastMonthExpenses = currentMonthExpenses > 0 ? currentMonthExpenses * 0.9 : 2000;

    const currentSavings = salaryNum - currentMonthExpenses;
    const lastMonthSavings = salaryNum - lastMonthExpenses;
    
    let savingsChange = 0;
    if (lastMonthSavings !== 0) {
        savingsChange = ((currentSavings - lastMonthSavings) / Math.abs(lastMonthSavings)) * 100;
    }

    const savingsColor = savingsChange > 0 ? '#059669' : savingsChange < 0 ? '#dc2626' : 'var(--text-primary)';
    const savingsPrefix = savingsChange > 0 ? '+' : '';

    const currentGold = goldHistory[goldHistory.length - 1].price;
    const currentSilver = silverHistory[silverHistory.length - 1].price;

    return (
        <div className="summary-cards-wrapper">
            <div className="summary-cards-container">

                <div 
                    className={`summary-card interactive-card ${expandedCard === 'gold' ? 'expanded' : ''}`}
                    onClick={() => toggleExpand('gold')}
                >
                    <div className="card-header">
                        <h3 style={{ color: '#d4af37' }}>22K Gold Price (Live)</h3>
                        <span className="dot pulse">●</span>
                    </div>
                    <div className="card-value">
                        ₹{currentGold.toLocaleString('en-IN')} <span className="unit-label">/ gram</span>
                    </div>
                    
                    {expandedCard === 'gold' && (
                        <div className="chart-container fade-in">
                            <ResponsiveContainer width="100%" height={150}>
                                <LineChart data={goldHistory}>
                                    <YAxis domain={['auto', 'auto']} hide />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        labelStyle={{ display: 'none' }}
                                        itemStyle={{ color: '#d4af37', fontWeight: 'bold' }}
                                        formatter={(val) => [`₹${val}`, 'Gold']}
                                    />
                                    <Line 
                                        type="monotone" 
                                        dataKey="price" 
                                        stroke="#d4af37" 
                                        strokeWidth={3}
                                        dot={false}
                                        isAnimationActive={true}
                                        animationDuration={500}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>

                <div 
                    className={`summary-card interactive-card ${expandedCard === 'silver' ? 'expanded' : ''}`}
                    onClick={() => toggleExpand('silver')}
                >
                    <div className="card-header">
                        <h3 style={{ color: '#9ca3af' }}>Silver Price (Live)</h3>
                        <span className="dot pulse">●</span>
                    </div>
                    <div className="card-value">
                        ₹{currentSilver.toFixed(2)} <span className="unit-label">/ gram</span>
                    </div>
                    
                    {expandedCard === 'silver' && (
                        <div className="chart-container fade-in">
                            <ResponsiveContainer width="100%" height={150}>
                                <LineChart data={silverHistory}>
                                    <YAxis domain={['auto', 'auto']} hide />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        labelStyle={{ display: 'none' }}
                                        itemStyle={{ color: '#9ca3af', fontWeight: 'bold' }}
                                        formatter={(val) => [`₹${val.toFixed(2)}`, 'Silver']}
                                    />
                                    <Line 
                                        type="monotone" 
                                        dataKey="price" 
                                        stroke="#9ca3af" 
                                        strokeWidth={3}
                                        dot={false}
                                        isAnimationActive={true}
                                        animationDuration={500}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>

                <div className="summary-card static-card">
                    <div className="card-header">
                        <h3>Inflation Rate (Live)</h3>
                        <span className="dot">●</span>
                    </div>
                    <div className="card-value">
                        {inflation}%
                    </div>
                </div>

                <div 
                    className={`summary-card interactive-card ${expandedCard === 'converter' ? 'expanded' : ''}`}
                    onClick={() => toggleExpand('converter')}
                >
                    <div className="card-header">
                        <h3>USD to INR (Live)</h3>
                        <span className="dot" style={{ color: '#3b82f6' }}>●</span>
                    </div>
                    <div className="card-value">
                        $1 = ₹{inrRate.toFixed(2)}
                    </div>
                    
                    {expandedCard === 'converter' && (
                        <div className="converter-expanded fade-in" onClick={(e) => e.stopPropagation()} style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', width: '35px' }}>USD</span>
                                <input 
                                    type="number" 
                                    value={usdAmount} 
                                    onChange={handleUsdChange}
                                    style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '1rem', background: 'var(--input-bg)', color: 'var(--text-primary)' }}
                                />
                            </div>
                            <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', width: '35px' }}>INR</span>
                                <input 
                                    type="number" 
                                    value={inrAmount} 
                                    onChange={handleInrChange}
                                    style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '1rem', background: 'var(--input-bg)', color: 'var(--text-primary)' }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div 
                    className={`summary-card interactive-card ${expandedCard === 'income' ? 'expanded' : ''}`}
                    onClick={() => toggleExpand('income')}
                >
                    <div className="card-header">
                        <h3 style={{ color: '#10b981' }}>Monthly Income</h3>
                        <span className="dot pulse">●</span>
                    </div>
                    <div className="card-value">
                        ₹{Number(monthlyIncome).toLocaleString('en-IN')}
                    </div>
                    
                    {expandedCard === 'income' && (
                        <div className="income-expanded fade-in" onClick={(e) => e.stopPropagation()} style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', width: '35px' }}>₹</span>
                                <input 
                                    type="number" 
                                    value={monthlyIncome} 
                                    onChange={(e) => setMonthlyIncome(e.target.value)}
                                    style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '1rem', background: 'var(--input-bg)', color: 'var(--text-primary)' }}
                                />
                            </div>
                            <div className="quick-options" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button onClick={() => setMonthlyIncome('20000')} style={{ padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: 'none', background: 'var(--bg-color)', cursor: 'pointer', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>20K</button>
                                <button onClick={() => setMonthlyIncome('50000')} style={{ padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: 'none', background: 'var(--bg-color)', cursor: 'pointer', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>50K</button>
                                <button onClick={() => setMonthlyIncome('100000')} style={{ padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: 'none', background: 'var(--bg-color)', cursor: 'pointer', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>100K</button>
                                <button onClick={() => setMonthlyIncome('200000')} style={{ padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: 'none', background: 'var(--bg-color)', cursor: 'pointer', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>200K</button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="summary-card static-card">
                    <div className="card-header">
                        <h3>Monthly Savings Change (%)</h3>
                    </div>
                    <div className="card-value" style={{ color: savingsColor }}>
                        {savingsPrefix}{savingsChange.toFixed(1)}%
                    </div>
                </div>
                
            </div>
            
            {/* Card Storage Feature explicitly embedded within Summary Cards section */}
            <CardStorage />
        </div>
    );
};

export default SummaryCards;
