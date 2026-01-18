import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        address: ''
    });
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
        if (!passwordRegex.test(formData.password)) {
            setError('Password must be 8-16 chars, include at least one uppercase letter and one special character.');
            return;
        }

        // Client-side validation could be added here too, but backend handles it
        const result = await signup(formData);
        if (result.success) {
            navigate('/login');
            alert('Signup successful! Please login.');
        } else {
            setError(result.message);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit} className="card">
                {error && <div className="error-msg">{error}</div>}

                <label>Name (20-60 chars)</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    minLength={20}
                    maxLength={60}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Address (Max 400 chars)</label>
                <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    maxLength={400}
                    required
                />

                <label>Password (8-16 chars, 1 Upper, 1 Special)</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    maxLength={16}
                    required
                />

                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}

export default Signup;
