import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function ChangePassword() {
    const [passwords, setPasswords] = useState({ current: '', new: '' });
    const [message, setMessage] = useState({ type: '', text: '' });
    const { updatePassword } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
        if (!passwordRegex.test(passwords.new)) {
            setMessage({ type: 'error', text: 'Password must be 8-16 chars, include at least one uppercase letter and one special character.' });
            return;
        }

        const result = await updatePassword(passwords.current, passwords.new);
        if (result.success) {
            setMessage({ type: 'success', text: 'Password updated successfully.' });
            setPasswords({ current: '', new: '' });
        } else {
            setMessage({ type: 'error', text: result.message });
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <h2>Change Password</h2>
            <form onSubmit={handleSubmit} className="card">
                {message.text && (
                    <div className={message.type === 'error' ? 'error-msg' : 'success-msg'}>
                        {message.text}
                    </div>
                )}
                <label>Current Password</label>
                <input
                    type="password"
                    value={passwords.current}
                    onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                    required
                />
                <label>New Password</label>
                <input
                    type="password"
                    value={passwords.new}
                    onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                    required
                />
                <button type="submit">Update Password</button>
            </form>
        </div>
    );
}

export default ChangePassword;
