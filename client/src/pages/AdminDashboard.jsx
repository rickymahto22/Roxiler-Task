import { useState, useEffect } from 'react';
import api from '../api/axios';

function AdminDashboard() {
    const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);

    // Filter states
    const [userSearch, setUserSearch] = useState('');
    const [storeSearch, setStoreSearch] = useState('');

    // Sorting
    const [userSort, setUserSort] = useState({ sortBy: 'name', order: 'asc' });
    const [storeSort, setStoreSort] = useState({ sortBy: 'name', order: 'asc' });

    // New Entity states
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
    const [newStore, setNewStore] = useState({ name: '', email: '', address: '' });

    useEffect(() => {
        fetchStats();
        fetchUsers();
        fetchStores();
    }, [userSort, storeSort]); // Re-fetch when sort changes

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data);
        } catch (err) { console.error(err); }
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get(`/admin/users?search=${userSearch}&sortBy=${userSort.sortBy}&order=${userSort.order}`);
            setUsers(res.data);
        } catch (err) { console.error(err); }
    };

    const fetchStores = async () => {
        try {
            const res = await api.get(`/admin/stores?search=${storeSearch}&sortBy=${storeSort.sortBy}&order=${storeSort.order}`);
            setStores(res.data);
        } catch (err) { console.error(err); }
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/users', newUser);
            alert('User added');
            fetchUsers();
            fetchStats();
            setNewUser({ name: '', email: '', password: '', address: '', role: 'user' });
        } catch (err) { alert(err.response?.data?.message || 'Error adding user'); }
    };

    const handleAddStore = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/stores', newStore);
            alert('Store added');
            fetchStores();
            fetchStats();
            setNewStore({ name: '', email: '', address: '' });
        } catch (err) { alert(err.response?.data?.message || 'Error adding store'); }
    };

    const handleUserSort = (field) => {
        const order = userSort.sortBy === field && userSort.order === 'asc' ? 'desc' : 'asc';
        setUserSort({ sortBy: field, order });
    };

    const handleStoreSort = (field) => {
        const order = storeSort.sortBy === field && storeSort.order === 'asc' ? 'desc' : 'asc';
        setStoreSort({ sortBy: field, order });
    };

    return (
        <div>
            <h1>Admin Dashboard</h1>

            <div className="card" style={{ display: 'flex', gap: '2rem' }}>
                <div>Total Users: {stats.totalUsers}</div>
                <div>Total Stores: {stats.totalStores}</div>
                <div>Total Ratings: {stats.totalRatings}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* User Management */}
                <div className="card">
                    <h3>Manage Users</h3>
                    <div style={{ marginBottom: '1rem' }}>
                        <input
                            placeholder="Search Users..."
                            value={userSearch}
                            onChange={e => setUserSearch(e.target.value)}
                        />
                        <button onClick={fetchUsers}>Search</button>
                    </div>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th onClick={() => handleUserSort('name')} style={{ cursor: 'pointer' }}>Name {userSort.sortBy === 'name' && (userSort.order === 'asc' ? '↑' : '↓')}</th>
                                    <th onClick={() => handleUserSort('email')} style={{ cursor: 'pointer' }}>Email {userSort.sortBy === 'email' && (userSort.order === 'asc' ? '↑' : '↓')}</th>
                                    <th onClick={() => handleUserSort('role')} style={{ cursor: 'pointer' }}>Role {userSort.sortBy === 'role' && (userSort.order === 'asc' ? '↑' : '↓')}</th>
                                    <th>Address</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>
                                            {u.name}
                                            {/* Requirement: If Store Owner, Rating should be displayed */}
                                            {u.role === 'store_owner' && u.Store && (
                                                <div style={{ fontSize: '0.8em', color: '#fbbf24' }}>
                                                    ★ {u.Store.rating ? parseFloat(u.Store.rating).toFixed(1) : 'N/A'}
                                                </div>
                                            )}
                                        </td>
                                        <td>{u.email}</td>
                                        <td>{u.role}</td>
                                        <td>{u.address}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h4>Add New User</h4>
                    <form onSubmit={handleAddUser}>
                        <input placeholder="Name (20-60 chars)" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} required minLength={20} maxLength={60} />
                        <input placeholder="Email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} required type="email" />
                        <input placeholder="Password (8-16, 1 Up, 1 Special)" value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} required type="password" />
                        <input placeholder="Address (Max 400)" value={newUser.address} onChange={e => setNewUser({ ...newUser, address: e.target.value })} maxLength={400} />
                        <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
                            <option value="user">Normal User</option>
                            <option value="store_owner">Store Owner</option>
                            <option value="admin">Admin</option>
                        </select>
                        <button type="submit">Add User</button>
                    </form>
                </div>

                {/* Store Management */}
                <div className="card">
                    <h3>Manage Stores</h3>
                    <div style={{ marginBottom: '1rem' }}>
                        <input
                            placeholder="Search Stores..."
                            value={storeSearch}
                            onChange={e => setStoreSearch(e.target.value)}
                        />
                        <button onClick={fetchStores}>Search</button>
                    </div>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th onClick={() => handleStoreSort('name')} style={{ cursor: 'pointer' }}>Name {storeSort.sortBy === 'name' && (storeSort.order === 'asc' ? '↑' : '↓')}</th>
                                    <th onClick={() => handleStoreSort('email')} style={{ cursor: 'pointer' }}>Email {storeSort.sortBy === 'email' && (storeSort.order === 'asc' ? '↑' : '↓')}</th>
                                    <th>Address</th>
                                    <th>Rating</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stores.map(s => (
                                    <tr key={s.id}>
                                        <td>{s.name}</td>
                                        <td>{s.email}</td>
                                        <td>{s.address}</td>
                                        <td>{s.rating ? parseFloat(s.rating).toFixed(1) : 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h4>Add New Store</h4>
                    <form onSubmit={handleAddStore}>
                        <input placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({ ...newStore, name: e.target.value })} required />
                        <input placeholder="Email" value={newStore.email} onChange={e => setNewStore({ ...newStore, email: e.target.value })} required type="email" />
                        <input placeholder="Address" value={newStore.address} onChange={e => setNewStore({ ...newStore, address: e.target.value })} required />
                        <button type="submit">Add Store</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
