import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/glass.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await login(email, password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.error);
        }
    };

    return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '80vh',
            padding: '20px'
        }}>
            <div className="glass-container full-width-mobile" style={{ 
                padding: 'clamp(20px, 5vw, 40px)', 
                width: '100%', 
                maxWidth: '450px' 
            }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '300', letterSpacing: '2px' }}>WELCOME BACK</h2>
                {error && <div style={{ 
                    background: 'rgba(255, 77, 77, 0.2)', 
                    padding: '10px', 
                    borderRadius: '8px', 
                    marginBottom: '20px', 
                    textAlign: 'center',
                    fontSize: '0.9rem'
                }}>{error}</div>}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.8rem', opacity: 0.8, marginLeft: '5px' }}>EMAIL ADDRESS</label>
                        <input 
                            type="email" 
                            className="glass-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.8rem', opacity: 0.8, marginLeft: '5px' }}>PASSWORD</label>
                        <input 
                            type="password" 
                            className="glass-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ marginTop: '10px' }}>SIGN IN</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.9rem', opacity: 0.8 }}>
                    Don't have an account? <Link to="/register" style={{ color: 'white', fontWeight: 'bold' }}>Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
