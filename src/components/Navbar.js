import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/glass.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { getCartCount } = useCart();
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navStyle = {
        margin: '15px 20px', 
        padding: '15px 30px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        position: 'sticky', 
        top: '15px', 
        zIndex: 1000,
        backgroundColor: 'var(--glass-milk-thick)',
        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.07)'
    };

    return (
        <nav className="glass-container" style={navStyle}>
            <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '900', textDecoration: 'none', color: '#1a2a6c', letterSpacing: '-1px' }}>
                GOODCHOICE
            </Link>

            {/* Desktop Menu */}
            <div className="hide-mobile" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600', fontSize: '0.95rem' }}>Home</Link>
                <Link to="/cart" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600', fontSize: '0.95rem', position: 'relative' }}>
                    Cart
                    {getCartCount() > 0 && (
                        <span style={{ 
                            position: 'absolute', 
                            top: '-10px', 
                            right: '-18px', 
                            background: 'var(--accent)', 
                            color: 'white', 
                            borderRadius: '50%', 
                            padding: '2px 6px', 
                            fontSize: '0.7rem' 
                        }}>
                            {getCartCount()}
                        </span>
                    )}
                </Link>
                {user ? (
                    <>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginLeft: '10px' }}>
                            <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600', fontSize: '0.95rem' }}>Dashboard</Link>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{user.first_name || user.email}</span>
                            <button onClick={logout} className="glass-button" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>Logout</button>
                        </div>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600', fontSize: '0.95rem' }}>Login</Link>
                        <Link to="/register" className="glass-button" style={{ textDecoration: 'none', padding: '10px 25px', fontSize: '0.85rem' }}>Register</Link>
                    </>
                )}
            </div>

            {/* Hamburger Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <Link to="/cart" className="hamburger" style={{ display: 'flex', textDecoration: 'none', position: 'relative' }}>
                     <span style={{ fontSize: '1.4rem' }}>🛒</span>
                     {getCartCount() > 0 && (
                        <span style={{ 
                            position: 'absolute', 
                            top: '-5px', 
                            right: '-8px', 
                            background: 'var(--accent)', 
                            color: 'white', 
                            borderRadius: '50%', 
                            padding: '1px 6px', 
                            fontSize: '0.65rem' 
                        }}>
                            {getCartCount()}
                        </span>
                    )}
                </Link>
                <button className="hamburger" onClick={toggleMenu}>
                    <span style={{ transform: isOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none', background: 'var(--text-main)' }}></span>
                    <span style={{ opacity: isOpen ? 0 : 1, background: 'var(--text-main)' }}></span>
                    <span style={{ transform: isOpen ? 'rotate(-45deg) translate(5px, -7px)' : 'none', background: 'var(--text-main)' }}></span>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="glass-container" style={{
                    position: 'absolute',
                    top: '80px',
                    left: '0',
                    right: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '30px',
                    gap: '25px',
                    zIndex: 999,
                    backgroundColor: 'var(--glass-milk-thick)',
                    animation: 'slideDown 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
                }}>
                    <Link to="/" onClick={toggleMenu} style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600' }}>Home</Link>
                    <Link to="/cart" onClick={toggleMenu} style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600' }}>Cart ({getCartCount()})</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" onClick={toggleMenu} style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600' }}>Dashboard</Link>
                            <button onClick={() => { logout(); toggleMenu(); }} className="glass-button">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={toggleMenu} style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600' }}>Login</Link>
                            <Link to="/register" onClick={toggleMenu} className="glass-button" style={{ textDecoration: 'none' }}>Register</Link>
                        </>
                    )}
                </div>
            )}

            <style>{`
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
