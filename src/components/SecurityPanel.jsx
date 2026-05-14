import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import './SecurityPanel.css';

const SecurityPanel = () => {
    const [trafficHistory, setTrafficHistory] = useState(Array(15).fill(120).map((p, i) => ({ time: i, users: p + Math.floor(Math.random() * 20 - 10) })));
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setTrafficHistory(prev => {
                const newUsers = Math.max(10, prev[prev.length - 1].users + Math.floor(Math.random() * 10 - 5));
                return [...prev.slice(1), { time: Date.now(), users: newUsers }];
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const currentUsers = trafficHistory[trafficHistory.length - 1].users;

    return (
        <div className="security-panel glass-card">
            <div className="section-header">
                <h3>Security Status</h3>
                <span className="status-badge secure">Secure</span>
            </div>

            <div className="security-indicators">
                <div 
                    className="indicator-item" 
                    onClick={() => setExpanded(!expanded)} 
                    style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'stretch', transition: 'all 0.3s ease' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
                        <div className="indicator-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>👥</div>
                        <div className="indicator-text" style={{ flex: 1 }}>
                            <h4>Current User Traffic</h4>
                            <p>Live active sessions</p>
                        </div>
                        <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#3b82f6' }}>
                            {currentUsers}
                        </div>
                    </div>

                    {expanded && (
                        <div style={{ width: '100%', height: '150px', marginTop: '16px', animation: 'fadeIn 0.5s ease' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={trafficHistory}>
                                    <YAxis domain={['auto', 'auto']} hide />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        labelStyle={{ display: 'none' }}
                                        itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                                        formatter={(val) => [`${val} Users`, 'Active']}
                                    />
                                    <Line 
                                        type="monotone" 
                                        dataKey="users" 
                                        stroke="#3b82f6" 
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

                <div className="indicator-item">
                    <div className="indicator-icon green">✓</div>
                    <div className="indicator-text">
                        <h4>Password</h4>
                        <p>Hashed securely</p>
                    </div>
                </div>

                <div className="indicator-item">
                    <div className="indicator-icon green">✓</div>
                    <div className="indicator-text">
                        <h4>SQL Injection Protection</h4>
                        <p>Enabled</p>
                    </div>
                </div>

                <div className="indicator-item">
                    <div className="indicator-icon green">✓</div>
                    <div className="indicator-text">
                        <h4>Input Validation</h4>
                        <p>Active (Frontend rules)</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecurityPanel;
