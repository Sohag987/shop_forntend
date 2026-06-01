import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import '../styles/glass.css';

const ProductDetail = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${slug}`);
                setProduct(response.data);
            } catch (error) {
                console.error("Error fetching product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    const handleAddToCart = () => {
        addToCart(product);
        alert('Added to cart!');
    };

    const handleBuyNow = () => {
        addToCart(product);
        navigate('/checkout');
    };

    if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
    if (!product) return <div style={{ padding: '20px', textAlign: 'center' }}>Product not found</div>;

    return (
        <div style={{ padding: 'clamp(10px, 4vw, 40px)', display: 'flex', justifyContent: 'center' }}>
            <div className="glass-container" style={{ 
                display: 'flex', 
                gap: 'clamp(20px, 4vw, 40px)', 
                padding: 'clamp(20px, 4vw, 40px)', 
                maxWidth: '1000px', 
                width: '100%', 
                flexWrap: 'wrap' 
            }}>
                <div style={{ flex: '1 1 350px' }}>
                    <img 
                        src={product.image1 || 'https://via.placeholder.com/400'} 
                        alt={product.product_name} 
                        style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover', borderRadius: '15px' }} 
                    />
                </div>
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: '300' }}>{product.product_name}</h1>
                    <h2 style={{ fontSize: '1.8rem', color:'black', fontWeight: 'bold' }}>{product.price} BDT</h2>
                    <div style={{ width: '50px', height: '2px', background: 'rgba(255,255,255,0.3)' }}></div>
                    <p style={{ lineHeight: '1.8', fontSize: '1rem', opacity: 0.9 }}>{product.description}</p>
                    <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <button className="glass-button" style={{ flex: '1 1 150px', fontSize: '1rem', padding: '15px' }} onClick={handleAddToCart}>
                            ADD TO CART
                        </button>
                        <button className="glass-button" style={{ flex: '1 1 150px', fontSize: '1rem', padding: '15px', background: 'white', color: '#2c3e50' }} onClick={handleBuyNow}>
                            BUY NOW
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
