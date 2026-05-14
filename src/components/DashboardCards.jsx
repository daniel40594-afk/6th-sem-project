import React from 'react';
import './SummaryCards.css';

const DashboardCards = ({ metrics }) => {
    if (!metrics) return null;

    return (
        <div className="summary-cards-wrapper">
            <div className="summary-cards-container" style={{ flexWrap: 'wrap', gap: '16px', display: 'flex' }}>
                <div className="summary-card">
                    <div className="card-header">
                        <h3>Total Transactions</h3>
                        <span className="dot">:</span>
                    </div>
                    <div className="card-value">
                        {metrics.totalTxns.toLocaleString()}
                    </div>
                </div>

                <div className="summary-card accent">
                    <div className="card-header">
                        <h3>Total Income</h3>
                        <span className="dot">:</span>
                    </div>
                    <div className="card-value">
                        ₹{metrics.totalIncome.toLocaleString()}
                    </div>
                </div>

                <div className="summary-card">
                    <div className="card-header">
                        <h3>Total Expense</h3>
                        <span className="dot">:</span>
                    </div>
                    <div className="card-value">
                        ₹{metrics.totalExpense.toLocaleString()}
                    </div>
                </div>

                <div className="summary-card balance">
                    <div className="card-header">
                        <h3>Net Balance</h3>
                        <span className="dot">:</span>
                    </div>
                    <div className="card-value">
                        ₹{metrics.netBalance.toLocaleString('en-IN')}
                    </div>
                </div>

                <div className="summary-card">
                    <div className="card-header">
                        <h3>High-Value TXNs</h3>
                        <span className="dot">:</span>
                    </div>
                    <div className="card-value">
                        {metrics.highValueTxns.toLocaleString()}
                    </div>
                    <div className="card-sub-info">
                        <span className="sub-label">&gt; ₹50,000</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardCards;
