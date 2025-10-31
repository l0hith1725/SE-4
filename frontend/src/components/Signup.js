import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { signup } from '../services/api';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const history = useHistory();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const validate = () => {
        if (!formData.name) return 'Name is required';
        if (!formData.email) return 'Email is required';
        if (!formData.password || formData.password.length < 6) return 'Password must be at least 6 characters';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const v = validate();
        if (v) return setError(v);

        try {
            setLoading(true);
            await signup(formData);
            setLoading(false);
            history.push('/login'); // Redirect to login after successful signup
        } catch (err) {
            setLoading(false);
            setError(err?.message || 'Signup failed. Please try again.');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">Student Portfolio</div>

                <h2 className="auth-title">Create your account</h2>
                <p className="auth-sub">Join the community — showcase your projects</p>

                {error && <div className="auth-error">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    <label className="field">
                        <span>Full name</span>
                        <input name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" />
                    </label>

                    <label className="field">
                        <span>Email</span>
                        <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
                    </label>

                    <label className="field">
                        <span>Password</span>
                        <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="At least 6 characters" />
                    </label>

                    <button className="primary" type="submit" disabled={loading}>
                        {loading ? 'Creating account…' : 'Create account'}
                    </button>
                </form>

                <div className="auth-footer">
                    <span>Already have an account?</span>
                    <Link to="/login" className="link">Sign in</Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;