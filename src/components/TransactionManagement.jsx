import React, { useState } from 'react';
import './TransactionManagement.css';

const TransactionManagement = ({ transactions, addTransaction, updateTransaction, deleteTransaction }) => {
  const emptyForm = { id: '', date: '', category: '', description: '', income: '', expense: '' };
  const [formData, setFormData] = useState(emptyForm);
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');

  const handleSelect = (t) => {
    setFormData({ ...t });
    setEditMode(true);
    setError('');
  };

  const handleClear = () => {
    setFormData(emptyForm);
    setEditMode(false);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.id || !formData.date || !formData.category || !formData.description) {
      setError('ID, Date, Category, and Description are required.');
      return;
    }

    const incomeVal = formData.income === '' ? 0 : Number(formData.income);
    const expenseVal = formData.expense === '' ? 0 : Number(formData.expense);

    if (isNaN(incomeVal) || isNaN(expenseVal) || incomeVal < 0 || expenseVal < 0) {
      setError('Income and Expense must be valid positive numbers.');
      return;
    }

    if (incomeVal === 0 && expenseVal === 0) {
      setError('Please provide an amount for either Income or Expense.');
      return;
    }

    const submissionData = { 
      ...formData, 
      income: incomeVal, 
      expense: expenseVal 
    };

    if (editMode) {
      updateTransaction(submissionData);
    } else {
      if (transactions.some(t => t.id === submissionData.id)) {
        setError('Transaction ID already exists. Use edit mode to change it.');
        return;
      }
      addTransaction(submissionData);
    }
    
    handleClear();
  };

  return (
    <div className="transaction-management-container">
      {/* FORM ON THE LEFT */}
      <div className="tm-form-area glass-card">
        <h2>{editMode ? `Edit TXN: ${formData.id}` : 'Add New Transaction'}</h2>
        {error && <div className="error-banner">{error}</div>}
        
        <form onSubmit={handleSubmit} className="minimal-form">
          <div className="input-group">
            <label>Transaction ID</label>
            <input 
              type="text" 
              placeholder="T2024..." 
              value={formData.id} 
              onChange={(e) => setFormData({...formData, id: e.target.value})} 
              disabled={editMode} 
            />
          </div>

          <div className="input-group">
            <label>Date</label>
            <input 
              type="date" 
              value={formData.date} 
              onChange={(e) => setFormData({...formData, date: e.target.value})} 
            />
          </div>
          
          <div className="input-group">
            <label>Category</label>
            <input 
              type="text" 
              placeholder="e.g. Food, Salary" 
              value={formData.category} 
              onChange={(e) => setFormData({...formData, category: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <input 
              type="text" 
              placeholder="What was this for?" 
              value={formData.description} 
              onChange={(e) => setFormData({...formData, description: e.target.value})} 
            />
          </div>

          <div className="amount-grid">
            <div className="input-group">
              <label>Income ($)</label>
              <input 
                type="number" 
                placeholder="0" 
                value={formData.income} 
                onChange={(e) => setFormData({...formData, income: e.target.value, expense: 0})} 
              />
            </div>
            <div className="input-group">
              <label>Expense ($)</label>
              <input 
                type="number" 
                placeholder="0" 
                value={formData.expense} 
                onChange={(e) => setFormData({...formData, expense: e.target.value, income: 0})} 
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">{editMode ? 'Save Edit' : 'Add'}</button>
            {editMode ? (
              <button type="button" className="delete-btn" onClick={() => { deleteTransaction(formData.id); handleClear(); }}>Delete</button>
            ) : (
              <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
            )}
          </div>
        </form>
      </div>

      {/* HISTORY ON THE RIGHT */}
      <div className="tm-sidebar">
        <div className="history-header">
          <h3>Transaction History</h3>
          <span>({transactions.length})</span>
        </div>
        <div className="txn-scroll-list">
          {transactions.map(t => {
            const isIncome = Number(t.income) > 0;
            const amountStr = isIncome ? `+₹${t.income}` : `-₹${t.expense}`;
            
            return (
              <div 
                key={t.id} 
                className={`txn-min-item ${formData.id === t.id && editMode ? 'active' : ''}`}
                onClick={() => handleSelect(t)}
              >
                <div className="split-line">
                  <strong>{t.description}</strong> 
                  <span className={isIncome ? 'income-text' : 'expense-text'}>{amountStr}</span>
                </div>
                <div className="split-line sub">
                  <span>{t.date}</span>
                  <span className="badge-cat">{t.category}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TransactionManagement;
