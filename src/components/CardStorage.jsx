import React, { useState, useEffect } from 'react';
import './CardStorage.css';

// SVG Icons
const EyeIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);
const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);

const detectBrand = (number) => {
    if (number.startsWith('4')) return 'visa';
    if (/^5[1-5]/.test(number)) return 'mastercard';
    if (/^3[47]/.test(number)) return 'amex';
    return 'unknown';
};

const maskCardNumber = (number) => {
    if (!number || number.length < 4) return number;
    const last4 = number.slice(-4);
    return `•••• •••• •••• ${last4}`;
};

const formatCardNumber = (value) => {
    return value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
};

const CardStorage = () => {
    const [cards, setCards] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [revealedCards, setRevealedCards] = useState({});

    // Form State
    const [name, setName] = useState('');
    const [number, setNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const email = localStorage.getItem('currentUserEmail') || 'default';
        const saved = localStorage.getItem(`finguard_cards_${email}`);
        if (saved) {
            try { setCards(JSON.parse(saved)); } catch (e) {}
        }
    }, []);

    const saveCards = (newCards) => {
        const email = localStorage.getItem('currentUserEmail') || 'default';
        setCards(newCards);
        localStorage.setItem(`finguard_cards_${email}`, JSON.stringify(newCards));
    };

    const handleDelete = (id) => {
        const updated = cards.filter(c => c.id !== id);
        saveCards(updated);
        
        // Cleanup revealed state
        const newRevealed = { ...revealedCards };
        delete newRevealed[id];
        setRevealedCards(newRevealed);
    };

    const toggleReveal = (id) => {
        setRevealedCards(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleAddCard = (e) => {
        e.preventDefault();
        setError('');

        const cleanNumber = number.replace(/\s/g, '');
        if (cleanNumber.length < 15 || cleanNumber.length > 16) {
            setError('Card number must be 15 or 16 digits.');
            return;
        }
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
            setError('Expiry must be MM/YY format.');
            return;
        }
        if (cvv.length < 3 || cvv.length > 4) {
            setError('CVV must be 3 or 4 digits.');
            return;
        }

        const newCard = {
            id: Date.now().toString(),
            name,
            number: cleanNumber,
            expiry,
            brand: detectBrand(cleanNumber)
        }; // CVV is intentionally NOT saved to localStorage for security simulation

        saveCards([...cards, newCard]);
        closeModal();
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setName('');
        setNumber('');
        setExpiry('');
        setCvv('');
        setError('');
    };

    const handleNumberChange = (e) => {
        const formatted = formatCardNumber(e.target.value.replace(/[^\d]/g, ''));
        if (formatted.length <= 19) setNumber(formatted);
    };

    const handleExpiryChange = (e) => {
        let val = e.target.value.replace(/[^\d]/g, '');
        if (val.length >= 2) {
            val = val.substring(0, 2) + '/' + val.substring(2, 4);
        }
        setExpiry(val);
    };

    return (
        <div className="card-storage-section">
            <div className="card-storage-header">
                <h2>Saved Cards</h2>
                <button className="add-card-btn" onClick={() => setIsModalOpen(true)}>
                    <span>+</span> Add Card
                </button>
            </div>

            {cards.length === 0 ? (
                <div className="empty-state">
                    <p>No cards saved yet. Click 'Add Card' to store a payment method.</p>
                </div>
            ) : (
                <div className="cards-grid">
                    {cards.map(card => (
                        <div key={card.id} className={`fin-card brand-${card.brand}`}>
                            <div className="card-top">
                                <span className="card-brand">{card.brand.toUpperCase()}</span>
                                <button className="delete-card-btn" onClick={() => handleDelete(card.id)} title="Delete Card">
                                    <TrashIcon />
                                </button>
                            </div>
                            
                            <div className="card-middle">
                                <div className="card-number-row">
                                    <span className="card-number">
                                        {revealedCards[card.id] ? formatCardNumber(card.number) : maskCardNumber(card.number)}
                                    </span>
                                    <button className="eye-btn" onClick={() => toggleReveal(card.id)} title={revealedCards[card.id] ? "Hide Number" : "Reveal Number"}>
                                        {revealedCards[card.id] ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>
                            
                            <div className="card-bottom">
                                <div className="card-holder">
                                    <span className="card-label">Card Holder</span>
                                    <span className="card-name">{card.name}</span>
                                </div>
                                <div className="card-expiry">
                                    <span className="card-label">Expires</span>
                                    <span className="card-name">{card.expiry}</span>
                                </div>
                            </div>
                            <span className="demo-badge">Demo Only</span>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="add-card-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Add New Card</h3>
                            <button className="close-modal-btn" onClick={closeModal}>&times;</button>
                        </div>
                        
                        {error && <div className="form-error">{error}</div>}

                        <form className="add-card-form" onSubmit={handleAddCard}>
                            <div className="form-group">
                                <label>Cardholder Name</label>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="John Doe" />
                            </div>
                            
                            <div className="form-group">
                                <label>Card Number</label>
                                <input type="text" value={number} onChange={handleNumberChange} required placeholder="0000 0000 0000 0000" />
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Expiry Date</label>
                                    <input type="text" value={expiry} onChange={handleExpiryChange} required placeholder="MM/YY" />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>CVV</label>
                                    <input type="password" value={cvv} onChange={e => setCvv(e.target.value.replace(/[^\d]/g, '').substring(0, 4))} required placeholder="123" />
                                </div>
                            </div>

                            <button type="submit" className="submit-card-btn">Save Card</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CardStorage;
