import { useState, useEffect } from 'react';
import api from '../api/axios';

function OwnerDashboard() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const res = await api.get('/owner/dashboard');
            setData(res.data);
        } catch (err) { console.error(err); }
    };

    if (!data) return <div>Loading...</div>;

    if (!data.storeName && data.message) return <div className="card">{data.message}</div>;

    return (
        <div>
            <h1>Owner Dashboard: {data.storeName}</h1>
            <div className="card">
                <h3>Average Rating: {data.averageRating ? parseFloat(data.averageRating).toFixed(2) : 'N/A'}</h3>
            </div>

            <div className="card">
                <h3>User Ratings</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>User</th><th>Email</th><th>Rating</th><th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.users.map((u, idx) => (
                                <tr key={idx}>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>{u.rating}</td>
                                    <td>{new Date(u.date).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default OwnerDashboard;
