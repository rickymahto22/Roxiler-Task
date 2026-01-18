import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="logo">
                <Link to="/"><h3>RateMyStore</h3></Link>
            </div>
            <div className="nav-links">
                {!user ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                ) : (
                    <>
                        <span>Welcome, {user.name} ({user.role})</span>
                        {user.role === 'admin' && <Link to="/admin/dashboard">Dashboard</Link>}
                        {user.role === 'store_owner' && <Link to="/owner/dashboard">Dashboard</Link>}
                        {user.role === 'user' && <Link to="/stores">Stores</Link>}
                        <Link to="/change-password">Profile</Link>
                        <button onClick={handleLogout} style={{ marginLeft: '1rem', padding: '0.4em 0.8em' }}>Logout</button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
