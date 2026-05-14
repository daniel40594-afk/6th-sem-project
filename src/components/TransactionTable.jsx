import React, { useState, useMemo } from 'react';
import './TransactionTable.css';

const TransactionTable = ({ transactions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'time', direction: 'desc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const processedTransactions = useMemo(() => {
    let filtered = transactions.filter(t => {
      // Search
      const matchesSearch = t.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.description.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchesSearch) return false;

      // Amount Filter
      const amount = Math.max(Number(t.income) || 0, Number(t.expense) || 0);
      if (minAmount !== '' && amount < Number(minAmount)) return false;
      if (maxAmount !== '' && amount > Number(maxAmount)) return false;

      return true;
    });

        filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      
      if (sortConfig.key === 'amount') {
        aVal = Math.max(Number(a.income) || 0, Number(a.expense) || 0);
        bVal = Math.max(Number(b.income) || 0, Number(b.expense) || 0);
      } else if (sortConfig.key === 'time') {
        aVal = new Date(a.date).getTime();
        bVal = new Date(b.date).getTime();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [transactions, searchTerm, filterStatus, minAmount, maxAmount, sortConfig]);

  return (
    <div className="transaction-table-container glass-card">
      <div className="table-controls">
        <input 
          type="text" 
          placeholder="Search Description or ID..." 
          value={searchTerm} 
          onChange={e => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <div className="amount-filters">
          <input type="number" placeholder="Min ₹" value={minAmount} onChange={e => setMinAmount(e.target.value)} />
          <span>-</span>
          <input type="number" placeholder="Max ₹" value={maxAmount} onChange={e => setMaxAmount(e.target.value)} />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="txn-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Description</th>
              <th onClick={() => handleSort('amount')} className="sortable">Amount {sortConfig.key === 'amount' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
              <th onClick={() => handleSort('time')} className="sortable">Date {sortConfig.key === 'time' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {processedTransactions.length > 0 ? processedTransactions.map(t => {
              const displayAmount = Number(t.income) > 0 ? t.income : t.expense;
              const isIncome = Number(t.income) > 0;
              return (
              <tr key={t.id}>
                <td className="font-mono">{t.id}</td>
                <td>{t.description}</td>
                <td className={isIncome ? 'amount-income' : 'amount-expense'}>₹{Number(displayAmount).toLocaleString()}</td>
                <td>{t.date}</td>
                <td>{t.category}</td>
              </tr>
              );
            }) : (
              <tr>
                <td colSpan="5" className="empty-state">No transactions found matching criteria.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
