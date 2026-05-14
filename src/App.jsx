import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Home from './components/Home';
import TransitionSplash from './components/TransitionSplash';

// Create Auth Context to bypass localStorage restrictions
export const AuthContext = createContext(null);
export const ThemeContext = createContext(null);

export const useAuth = () => useContext(AuthContext);
export const useTheme = () => useContext(ThemeContext);

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return children;
};



function App() {
  // Initialize state from localStorage but rely on React State to bypass strict browser policies
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => !!localStorage.getItem('auth_token')
  );

  const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
    // Initial fetch of user settings
    const email = localStorage.getItem('currentUserEmail');
    if (!email) return;

    fetch('http://localhost:5000/api/user', {
      headers: { 'x-user-email': email }
    })
      .then(res => res.json())
      .then(data => {
        if (data) {
          setIsDarkMode(data.isDarkMode);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    const email = localStorage.getItem('currentUserEmail');
    if (!email) return;

    fetch('http://localhost:5000/api/user', {
        method: 'PUT',
        headers: { 
            'Content-Type': 'application/json',
            'x-user-email': email
        },
        body: JSON.stringify({ isDarkMode: newMode })
    }).catch(console.error);
  };

  const login = (email) => {
      try {
          localStorage.setItem('auth_token', 'finguard_mock_token_xyz123');
          if (email) localStorage.setItem('currentUserEmail', email);
      } catch (e) {
          console.warn("localStorage is blocked, relying on memory state.");
      }
      setIsAuthenticated(true);
  };

  const logout = () => {
      try {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('currentUserEmail');
      } catch (e) {}
      setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/login" element={<Login />} />
            
            <Route path="/transition" element={
                <ProtectedRoute>
                    <TransitionSplash />
                </ProtectedRoute>
            } />
            
            <Route path="/dashboard" element={
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute>
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

export default App;
