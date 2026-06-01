import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/glass.css';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        first_name: '',
        last_name: '',
        phone: '',
        password: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await register(formData);
        if (result.success) {
            navigate('/login');
        } else {
            setError(typeof result.error === 'object' ? JSON.stringify(result.error) : result.error);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', padding: '20px' }}>
            <div className="glass-container full-width-mobile" style={{ padding: 'clamp(20px, 5vw, 40px)', width: '100%', maxWidth: '550px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '300', letterSpacing: '2px' }}>CREATE ACCOUNT</h2>
                {error && <div style={{ background: 'rgba(255, 77, 77, 0.2)', padding: '10px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <label style={{ fontSize: '0.75rem', opacity: 0.8, marginLeft: '5px' }}>EMAIL</label>
                        <input 
                            type="email" 
                            name="email"
                            className="glass-input"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', flex: '1 1 200px' }}>
                            <label style={{ fontSize: '0.75rem', opacity: 0.8, marginLeft: '5px' }}>FIRST NAME</label>
                            <input 
                                type="text" 
                                name="first_name"
                                className="glass-input"
                                value={formData.first_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', flex: '1 1 200px' }}>
                            <label style={{ fontSize: '0.75rem', opacity: 0.8, marginLeft: '5px' }}>LAST NAME</label>
                            <input 
                                type="text" 
                                name="last_name"
                                className="glass-input"
                                value={formData.last_name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <label style={{ fontSize: '0.75rem', opacity: 0.8, marginLeft: '5px' }}>PHONE</label>
                        <input 
                            type="text" 
                            name="phone"
                            className="glass-input"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <label style={{ fontSize: '0.75rem', opacity: 0.8, marginLeft: '5px' }}>PASSWORD</label>
                        <input 
                            type="password" 
                            name="password"
                            className="glass-input"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ marginTop: '10px' }}>REGISTER</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.9rem', opacity: 0.8 }}>
                    Already have an account? <Link to="/login" style={{ color: 'white', fontWeight: 'bold' }}>Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
