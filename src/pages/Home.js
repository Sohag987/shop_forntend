import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce';
import '../styles/glass.css';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/products/?search=${debouncedSearch}`);
                if (response.data.results) {
                    setProducts(response.data.results);
                } else {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error("Error fetching products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [debouncedSearch]);

    return (
        <div style={{ padding: '0 20px 40px 20px' }}>
            <header style={{ textAlign: 'center', paddingTop: '60px', paddingBottom: '40px' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: '800', letterSpacing: '-2px', color: '#1a2a6c', marginBottom: '10px' }}>
                    GOODCHOICE
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: '300' }}>Curated premium products for the modern lifestyle.</p>
                <div style={{ width: '80px', height: '4px', background: 'var(--accent)', margin: '30px auto', borderRadius: '2px' }}></div>
            </header>

            <div className="sticky-search">
                <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                    <input 
                        type="text" 
                        placeholder="Search our exclusive collection..." 
                        className="glass-input"
                        style={{ paddingLeft: '50px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <span style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.2rem', opacity: 0.6 }}>🔍</span>
                </div>
            </div>
            
            <div style={{ marginTop: '40px' }}>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px', fontSize: '1.2rem', fontWeight: '300' }}>Discovering products...</div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '30px',
                        maxWidth: '1400px',
                        margin: '0 auto'
                    }}>
                        {products.length > 0 ? products.map(product => (
                            <Link to={`/product/${product.slug}`} key={product.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ overflow: 'hidden', borderRadius: '12px', height: '300px', background: '#fff' }}>
                                        <img 
                                            src={product.image2 || 'https://via.placeholder.com/400'} 
                                            alt={product.product_name} 
                                            style={{ 
                                                width: '100%', 
                                                height: '100%', 
                                                objectFit: 'cover',
                                                transition: 'transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)'
                                            }}
                                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    </div>
                                    <div style={{ padding: '20px 0 0 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px', color: '#1e272e' }}>{product.product_name}</h3>
                                        <p style={{ color:'black', fontWeight: '800', fontSize: '1.3rem', marginBottom: '12px' }}>{product.price} BDT</p>
                                        <p style={{ 
                                            fontSize: '0.9rem', 
                                            color: 'var(--text-muted)', 
                                            lineHeight: '1.6',
                                            display: '-webkit-box', 
                                            WebkitLineClamp: 2, 
                                            WebkitBoxOrient: 'vertical', 
                                            overflow: 'hidden',
                                            marginBottom: '20px'
                                        }}>
                                            {product.description}
                                        </p>
                                        <button className="glass-button" style={{ marginTop: 'auto', width: '100%' }}>
                                            VIEW PRODUCT
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        )) : (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '100px', background: 'var(--glass-milk)', borderRadius: '20px' }}>
                                <h3 style={{ fontWeight: '300' }}>No results for "{search}"</h3>
                                <p style={{ opacity: 0.6 }}>Try checking your spelling or use more general terms.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
