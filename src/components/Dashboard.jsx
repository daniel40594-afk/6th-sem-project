import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import SummaryCards from './SummaryCards';
import DashboardCards from './DashboardCards';
import TransactionManagement from './TransactionManagement';
import TransactionTable from './TransactionTable';
import CategoryBreakdown from './CategoryBreakdown';
import SecurityPanel from './SecurityPanel';
import SettingsPanel from './SettingsPanel';
import FinancialBlogs from './FinancialBlogs';
import FinancialHighlights from './FinancialHighlights';

import './Dashboard.css';

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [currentUser, setCurrentUser] = useState({});
    const [advancedMetrics, setAdvancedMetrics] = useState({
        totalTxns: 0, totalIncome: 0, totalExpense: 0, netBalance: 0, highValueTxns: 0
    });
    const [monthlyIncome, setMonthlyIncome] = useState(20000);

    useEffect(() => {
        const email = localStorage.getItem('currentUserEmail');
        if (!email) return;

        // Fetch User Data
        fetch('http://localhost:5000/api/user', { headers: { 'x-user-email': email } })
            .then(res => res.json())
            .then(data => {
                if(data && data.name) {
                    setCurrentUser(data);
                    setMonthlyIncome(data.monthlyIncome);
                }
            })
            .catch(err => console.error(err));

        // Fetch Transactions
        fetch('http://localhost:5000/api/transactions', { headers: { 'x-user-email': email } })
            .then(res => res.json())
            .then(data => setTransactions(Array.isArray(data) ? data : []))
            .catch(err => console.error(err));
    }, []);

    const handleMonthlyIncomeChange = (newVal) => {
        setMonthlyIncome(newVal);
        const email = localStorage.getItem('currentUserEmail');
        if (!email) return;
        fetch('http://localhost:5000/api/user', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'x-user-email': email },
            body: JSON.stringify({ monthlyIncome: newVal })
        }).catch(err => console.error(err));
    };

    // Calculate totals whenever transactions change
    useEffect(() => {
        let totalTxns = transactions.length;
        let totalTxnIncome = 0;
        let totalExpense = 0;
        let highValueTxns = 0;

        transactions.forEach(t => {
            const inc = Number(t.income) || 0;
            const exp = Number(t.expense) || 0;
            totalTxnIncome += inc;
            totalExpense += exp;
            
            if (inc > 50000 || exp > 50000) highValueTxns += 1;
        });

        const totalIncome = totalTxnIncome + Number(monthlyIncome || 0);
        const netBalance = totalIncome - totalExpense;

        setAdvancedMetrics({
            totalTxns,
            totalIncome,
            totalExpense,
            netBalance,
            highValueTxns
        });
    }, [transactions, monthlyIncome]);

    const addTransaction = async (newTx) => {
        const email = localStorage.getItem('currentUserEmail');
        if (!email) return;
        try {
            const res = await fetch('http://localhost:5000/api/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-user-email': email },
                body: JSON.stringify(newTx)
            });
            const created = await res.json();
            setTransactions([created, ...transactions]);
        } catch(err) { console.error(err); }
    };

    const updateTransaction = async (updatedTx) => {
        try {
            // Note: Add PUT /api/transactions/:id later if needed
            setTransactions(transactions.map(t => t.id === updatedTx.id ? updatedTx : t));
        } catch(err) { console.error(err); }
    };

    const deleteTransaction = async (id) => {
        const email = localStorage.getItem('currentUserEmail');
        if (!email) return;
        try {
            await fetch(`http://localhost:5000/api/transactions/${id}`, { 
                method: 'DELETE',
                headers: { 'x-user-email': email }
            });
            setTransactions(transactions.filter(t => t.id !== id));
        } catch(err) { console.error(err); }
    };

    const [currentView, setCurrentView] = useState('overview');

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('currentUserEmail');
        window.location.href = '/login';
    };

    return (
        <div className="dashboard-container">
            <Sidebar user={currentUser} currentView={currentView} setCurrentView={setCurrentView} onLogout={handleLogout} />
            <div className="main-content">
                <header className="dashboard-header">
                    <h1><span>Finguard</span></h1>
                </header>

                <div className="dashboard-grid">
                    {currentView === 'overview' && (
                        <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DashboardCards metrics={advancedMetrics} />
                            <TransactionTable transactions={transactions} />
                        </div>
                    )}

                    {currentView === 'summary-cards' && (
                        <div style={{ gridColumn: '1 / -1' }}>
                            <SummaryCards metrics={advancedMetrics} monthlyIncome={monthlyIncome} setMonthlyIncome={handleMonthlyIncomeChange} />
                        </div>
                    )}

                    {currentView === 'transaction-list' && (
                        <div className="left-col" style={{ gridColumn: '1 / -1' }}>
                            <TransactionManagement
                                transactions={transactions}
                                addTransaction={addTransaction}
                                updateTransaction={updateTransaction}
                                deleteTransaction={deleteTransaction}
                            />
                        </div>
                    )}

                    {currentView === 'categories' && (
                        <div className="left-col" style={{ gridColumn: '1 / -1' }}>
                            <CategoryBreakdown transactions={transactions} />
                        </div>
                    )}

                    {currentView === 'security-panel' && currentUser.role?.toLowerCase() !== 'user' && (
                        <div className="left-col" style={{ gridColumn: '1 / -1' }}>
                            <SecurityPanel />
                        </div>
                    )}

                    {currentView === 'financial-blogs' && currentUser.role?.toLowerCase() === 'user' && (
                        <div className="left-col" style={{ gridColumn: '1 / -1' }}>
                            <FinancialBlogs />
                        </div>
                    )}

                    {currentView === 'financial-highlights' && currentUser.role?.toLowerCase() === 'user' && (
                        <div className="left-col" style={{ gridColumn: '1 / -1' }}>
                            <FinancialHighlights />
                        </div>
                    )}

                    {currentView === 'settings' && (
                        <div className="left-col" style={{ gridColumn: '1 / -1' }}>
                            <SettingsPanel user={currentUser} onUpdateUser={setCurrentUser} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
