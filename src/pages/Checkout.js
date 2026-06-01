import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/glass.css';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        if (!user) {
            alert('Please login to place an order.');
            navigate('/login');
            return;
        }

        setIsSubmitting(true);
        try {
            const orderData = {
                items: cartItems.map(item => ({
                    product: item.id,
                    quantity: item.quantity
                }))
            };
            
            await api.post('/order/create/', orderData);
            alert('Order placed successfully!');
            clearCart();
            
            navigate('/');
        } catch (error) {
            console.error("Error placing order", error);
            alert('Failed to place order. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (cartItems.length === 0) {
        return <div style={{ padding: '40px', textAlign: 'center' }}>No items to checkout.</div>;
    }

    return (
        <div style={{ padding: 'clamp(20px, 5vw, 40px)', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontWeight: '200', letterSpacing: '2px', marginBottom: '30px', textAlign: 'center' }}>CHECKOUT</h2>
            
            <div className="glass-container" style={{ padding: '30px' }}>
                <h3 style={{ fontWeight: '400', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
                    Order Summary
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
                    {cartItems.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span>{item.product_name} x {item.quantity}</span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <div style={{ 
                        marginTop: '10px', 
                        paddingTop: '15px', 
                        borderTop: '1px solid rgba(255,255,255,0.2)', 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        fontSize: '1.2rem',
                        fontWeight: 'bold'
                    }}>
                        <span>Total</span>
                        <span>${getCartTotal()}</span>
                    </div>
                </div>

                <div style={{ marginBottom: '30px' }}>
                    <h3 style={{ fontWeight: '400', marginBottom: '15px', fontSize: '1rem' }}>Shipping Information</h3>
                    {user ? (
                        <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                            <p>{user.first_name} {user.last_name}</p>
                            <p>{user.email}</p>
                            <p>{user.phone || 'No phone provided'}</p>
                        </div>
                    ) : (
                        <p style={{ color: '#ff4d4d' }}>Please login to provide shipping details.</p>
                    )}
                </div>

                <button 
                    className="glass-button" 
                    style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting || !user}
                >
                    {isSubmitting ? 'PLACING ORDER...' : 'PLACE ORDER'}
                </button>
            </div>
        </div>
    );
};

export default Checkout;
