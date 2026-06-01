import React from 'react';
import '../styles/glass.css';

const Footer = () => {
    return (
        <footer className="glass-container" style={{ margin: '40px 20px 20px 20px', padding: '40px 20px' }}>
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                justifyContent: 'space-between', 
                gap: '40px',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                <div style={{ flex: '1 1 250px' }}>
                    <h3 style={{ fontWeight: '800', marginBottom: '20px', letterSpacing: '1px' }}>GOODCHOICE</h3>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.6' }}>
                        The ultimate destination for premium products. Experience the future of shopping with our unique glassmorphism interface.
                    </p>
                </div>

                <div style={{ flex: '1 1 200px' }}>
                    <h4 style={{ marginBottom: '20px', fontSize: '1rem' }}>QUICK LINKS</h4>
                    <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem', opacity: 0.8, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <li><a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
                        <li><a href="/cart" style={{ color: 'white', textDecoration: 'none' }}>My Cart</a></li>
                        <li><a href="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</a></li>
                    </ul>
                </div>

                <div style={{ flex: '1 1 200px' }}>
                    <h4 style={{ marginBottom: '20px', fontSize: '1rem' }}>SOCIAL MEDIA</h4>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <a href="https://facebook.com" className="glass-button" style={{ padding: '10px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>Fb</a>
                        <a href="https://twitter.com" className="glass-button" style={{ padding: '10px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>Tw</a>
                        <a href="https://instagram.com" className="glass-button" style={{ padding: '10px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>Ig</a>
                        <a href="https://linkedin.com" className="glass-button" style={{ padding: '10px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>In</a>
                    </div>
                </div>
            </div>
            
            <div style={{ 
                marginTop: '40px', 
                paddingTop: '20px', 
                borderTop: '1px solid rgba(255,255,255,0.1)', 
                textAlign: 'center',
                fontSize: '0.8rem',
                opacity: 0.6
            }}>
                &copy; 2026 GOODCHOICE SHOP. ALL RIGHTS RESERVED.
            </div>
        </footer>
    );
};

export default Footer;
