import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../styles/glass.css';

const emptyAddress = {
    detail: '',
    district: '',
    division: '',
};

const Dashboard = () => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [address, setAddress] = useState(emptyAddress);
    const [pageLoading, setPageLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingSlug, setDeletingSlug] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const loadProfile = async () => {
        setPageLoading(true);
        setError('');
        try {
            const response = await api.get('/userupdate/');
            setProfile(response.data);
        } catch (err) {
            setError('Could not load your dashboard.');
        } finally {
            setPageLoading(false);
        }
    };

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
            return;
        }

        if (user) {
            loadProfile();
        }
    }, [loading, user, navigate]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setAddress((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage('');
        setError('');

        try {
            await api.post('/address/create/', address);
            setAddress(emptyAddress);
            setMessage('Address saved.');
            await loadProfile();
        } catch (err) {
            setError('Could not save the address. Please check the fields and try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (slug) => {
        setDeletingSlug(slug);
        setMessage('');
        setError('');

        try {
            await api.delete(`/address/delete/${slug}/`);
            setMessage('Address removed.');
            await loadProfile();
        } catch (err) {
            setError('Could not remove the address.');
        } finally {
            setDeletingSlug('');
        }
    };

    if (loading || pageLoading) {
        return <div style={{ padding: '40px', textAlign: 'center' }}>Loading dashboard...</div>;
    }

    if (!profile) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <p>{error || 'Dashboard unavailable.'}</p>
                <button className="glass-button" onClick={loadProfile}>Try again</button>
            </div>
        );
    }

    const addresses = profile.addresses || [];

    return (
        <main style={{ padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1120px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '28px' }}>
                <div>
                    <p style={{ margin: '0 0 8px', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.82rem' }}>MY ACCOUNT</p>
                    <h1 style={{ margin: 0, fontWeight: '300', letterSpacing: '1px', fontSize: 'clamp(2rem, 5vw, 3.4rem)' }}>
                        Dashboard
                    </h1>
                </div>
                <Link to="/checkout" className="glass-button" style={{ textDecoration: 'none', padding: '12px 22px' }}>
                    Continue Checkout
                </Link>
            </div>

            {(message || error) && (
                <div
                    className="glass-container"
                    style={{
                        padding: '14px 18px',
                        marginBottom: '24px',
                        background: error ? 'rgba(255, 77, 77, 0.16)' : 'rgba(46, 213, 115, 0.18)',
                    }}
                >
                    {error || message}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)', gap: '24px' }} className="dashboard-grid">
                <section className="glass-container" style={{ padding: '28px', alignSelf: 'start' }}>
                    <h2 style={{ margin: '0 0 20px', fontWeight: '400' }}>Profile</h2>
                    <div style={{ display: 'grid', gap: '16px', fontSize: '0.95rem' }}>
                        <div>
                            <p style={{ margin: '0 0 5px', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: '700' }}>NAME</p>
                            <p style={{ margin: 0 }}>{profile.first_name} {profile.last_name}</p>
                        </div>
                        <div>
                            <p style={{ margin: '0 0 5px', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: '700' }}>EMAIL</p>
                            <p style={{ margin: 0 }}>{profile.email}</p>
                        </div>
                        <div>
                            <p style={{ margin: '0 0 5px', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: '700' }}>PHONE</p>
                            <p style={{ margin: 0 }}>{profile.phone || 'No phone added'}</p>
                        </div>
                    </div>
                </section>

                <section className="glass-container" style={{ padding: '28px' }}>
                    <h2 style={{ margin: '0 0 20px', fontWeight: '400' }}>Set Up Address</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)' }}>ADDRESS DETAIL</label>
                            <textarea
                                name="detail"
                                className="glass-input"
                                value={address.detail}
                                onChange={handleChange}
                                rows="4"
                                required
                                style={{ resize: 'vertical', minHeight: '110px', fontFamily: 'inherit' }}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px' }} className="address-fields">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)' }}>DISTRICT</label>
                                <input
                                    name="district"
                                    className="glass-input"
                                    value={address.district}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)' }}>DIVISION</label>
                                <input
                                    name="division"
                                    className="glass-input"
                                    value={address.division}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="glass-button" disabled={saving} style={{ justifySelf: 'start' }}>
                            {saving ? 'Saving...' : 'Save Address'}
                        </button>
                    </form>

                    <div style={{ marginTop: '32px' }}>
                        <h3 style={{ margin: '0 0 16px', fontWeight: '400' }}>Saved Addresses</h3>
                        {addresses.length === 0 ? (
                            <p style={{ margin: 0, color: 'var(--text-muted)' }}>No address saved yet.</p>
                        ) : (
                            <div style={{ display: 'grid', gap: '14px' }}>
                                {addresses.map((item) => (
                                    <div key={item.slug || item.id} className="glass-card" style={{ borderRadius: '12px', transform: 'none' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                                            <div>
                                                <p style={{ margin: '0 0 8px', fontWeight: '700' }}>{item.district}, {item.division}</p>
                                                <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.detail}</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(item.slug)}
                                                disabled={deletingSlug === item.slug}
                                                style={{
                                                    border: '1px solid rgba(255, 77, 77, 0.35)',
                                                    background: 'rgba(255, 77, 77, 0.1)',
                                                    color: '#c0392b',
                                                    borderRadius: '10px',
                                                    padding: '10px 14px',
                                                    cursor: 'pointer',
                                                    fontWeight: '700',
                                                }}
                                            >
                                                {deletingSlug === item.slug ? 'Removing...' : 'Remove'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </div>

            <style>{`
                @media (max-width: 860px) {
                    .dashboard-grid {
                        grid-template-columns: 1fr !important;
                    }

                    .address-fields {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </main>
    );
};

export default Dashboard;
