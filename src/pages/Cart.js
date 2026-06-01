import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/glass.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <h2 style={{ fontWeight: '300' }}>Your cart is empty</h2>
                <Link to="/" className="glass-button" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>
                    START SHOPPING
                </Link>
            </div>
        );
    }

    return (
        <div style={{ padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontWeight: '200', letterSpacing: '2px', marginBottom: '30px' }}>YOUR SHOPPING CART</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {cartItems.map(item => (
                    <div key={item.id} className="glass-card" style={{ 
                        display: 'flex', 
                        gap: '20px', 
                        alignItems: 'center',
                        flexWrap: 'wrap'
                    }}>
                        <img 
                            src={item.image1 || 'https://via.placeholder.com/100'} 
                            alt={item.product_name} 
                            style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} 
                        />
                        <div style={{ flex: '1 1 200px' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '400' }}>{item.product_name}</h3>
                            <p style={{ opacity: 0.8 }}>${item.price}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', padding: '5px' }}>
                                <button 
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0 5px' }}
                                >-</button>
                                <span>{item.quantity}</span>
                                <button 
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0 5px' }}
                                >+</button>
                            </div>
                            <button 
                                onClick={() => removeFromCart(item.id)}
                                style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '0.8rem' }}
                            >REMOVE</button>
                        </div>
                        <div style={{ fontWeight: 'bold', minWidth: '80px', textAlign: 'right' }}>
                            ${(item.price * item.quantity).toFixed(2)}
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-container" style={{ marginTop: '40px', padding: '30px', textAlign: 'right' }}>
                <h3 style={{ fontWeight: '300', marginBottom: '20px' }}>
                    TOTAL: <span style={{ fontWeight: 'bold', marginLeft: '20px' }}>${getCartTotal()}</span>
                </h3>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
                    <Link to="/" style={{ textDecoration: 'none', color: 'white', alignSelf: 'center' }}>Continue Shopping</Link>
                    <button 
                        className="glass-button" 
                        style={{ padding: '15px 40px' }}
                        onClick={() => navigate('/checkout')}
                    >
                        CHECKOUT
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
