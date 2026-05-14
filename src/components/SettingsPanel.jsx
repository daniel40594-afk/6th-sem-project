import React, { useState } from 'react';
import { useTheme } from '../App';
import './SecurityPanel.css'; // Reusing existing panel styles

const SettingsPanel = ({ user, onUpdateUser }) => {
    const { isDarkMode, toggleDarkMode } = useTheme();
    const [name, setName] = useState(user.name || '');
    const [profilePic, setProfilePic] = useState(user.profilePic || '');
    const [accountEmail, setAccountEmail] = useState(user.email || 'test@gmail.com');
    const [password, setPassword] = useState('');
    
    const handleSave = (e) => {
        e.preventDefault();
        const emailLocal = localStorage.getItem('currentUserEmail');
        if (!emailLocal) return;
        
        fetch('http://localhost:5000/api/user', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'x-user-email': emailLocal },
            body: JSON.stringify({ name, profilePic, email: accountEmail })
        }).then(() => {
            if (onUpdateUser) {
                onUpdateUser({ ...user, name, profilePic, email: accountEmail });
            }
            alert('Settings saved successfully!');
        }).catch(err => console.error(err));
    };

    return (
        <div className="security-panel glass-card" style={{ width: '100%' }}>
            <div className="section-header">
                <h3>Account Settings</h3>
            </div>

            <form onSubmit={handleSave} className="minimal-form" style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Profile Name</label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))', background: 'var(--input-bg, #fdfdfd)', color: 'var(--text-primary)', fontSize: '0.95rem' }}
                    />
                </div>
                
                <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Profile Picture (URL)</label>
                    <input 
                        type="text" 
                        placeholder="https://example.com/avatar.jpg" 
                        value={profilePic} 
                        onChange={(e) => setProfilePic(e.target.value)} 
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))', background: 'var(--input-bg, #fdfdfd)', color: 'var(--text-primary)', fontSize: '0.95rem' }}
                    />
                </div>

                <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Account Email (Account Change)</label>
                    <input 
                        type="email" 
                        value={accountEmail} 
                        onChange={(e) => setAccountEmail(e.target.value)} 
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))', background: 'var(--input-bg, #fdfdfd)', color: 'var(--text-primary)', fontSize: '0.95rem' }}
                    />
                </div>

                <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>New Password</label>
                    <input 
                        type="password" 
                        placeholder="Leave blank to keep current" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))', background: 'var(--input-bg, #fdfdfd)', color: 'var(--text-primary)', fontSize: '0.95rem' }}
                    />
                </div>

                <div className="section-header" style={{ marginTop: '24px' }}>
                    <h3>Preferences</h3>
                </div>

                <div className="input-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--input-bg, #fdfdfd)', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <label style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)' }}>Email Notifications</label>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Receive weekly summary reports</span>
                    </div>
                    <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
                </div>

                <div className="input-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--input-bg, #fdfdfd)', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <label style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)' }}>Two-Factor Authentication</label>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Add an extra layer of security</span>
                    </div>
                    <input type="checkbox" style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
                </div>

                <div className="input-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--input-bg, #fdfdfd)', borderRadius: '8px', border: '1px solid var(--border-color, rgba(0,0,0,0.1))' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <label style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)' }}>Dark Mode</label>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Toggle dark theme</span>
                    </div>
                    <input type="checkbox" checked={isDarkMode} onChange={toggleDarkMode} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
                </div>

                <div className="form-actions" style={{ marginTop: '16px' }}>
                    <button type="submit" className="submit-btn" style={{ background: '#111827', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', width: '100%' }}>Save Changes</button>
                </div>
            </form>
        </div>
    );
};

export default SettingsPanel;
