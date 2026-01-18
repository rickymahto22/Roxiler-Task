import { useState, useEffect } from 'react';
import api from '../api/axios';

function StoreList() {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchStores();
    }, []);

    const fetchStores = async () => {
        try {
            const res = await api.get(`/stores?search=${search}`);
            setStores(res.data);
        } catch (err) { console.error(err); }
    };

    const handleRate = async (storeId, rating) => {
        try {
            const res = await api.post(`/stores/${storeId}/rate`, { rating });
            alert(res.data.message);
            fetchStores(); // Refresh to show new ratings
        } catch (err) {
            alert(err.response?.data?.message || 'Error submitting rating');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>Allowed Stores</h2>
                <div>
                    <input
                        placeholder="Search Name/Address..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ marginBottom: 0, marginRight: '1rem', width: '300px' }}
                    />
                    <button onClick={fetchStores}>Search</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {stores.map(store => (
                    <div key={store.id} className="card">
                        <h3>{store.name}</h3>
                        <p><strong>Address:</strong> {store.address}</p>
                        <p><strong>Overall Rating:</strong> {store.overallRating ? parseFloat(store.overallRating).toFixed(1) : 'No ratings yet'} / 5</p>

                        <div style={{ marginTop: '1rem', borderTop: '1px solid #444', paddingTop: '1rem' }}>
                            <p>Your Rating: {store.userRating || 'Not rated'}</p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        onClick={() => handleRate(store.id, star)}
                                        style={{
                                            backgroundColor: store.userRating === star ? '#646cff' : '#1a1a1a',
                                            padding: '0.4rem 0.8rem'
                                        }}
                                    >
                                        {star}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default StoreList;
