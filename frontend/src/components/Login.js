import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { login } from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const history = useHistory();

    const validate = () => {
        if (!email) return 'Email is required';
        if (!password) return 'Password is required';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const v = validate();
        if (v) return setError(v);

        try {
            setLoading(true);
            const data = await login({ email, password });
            setLoading(false);
            if (data && data.token) {
                localStorage.setItem('token', data.token);
                history.push('/');
            } else {
                setError('Login failed');
            }
        } catch (err) {
            setLoading(false);
            setError(err?.message || 'Invalid email or password');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">Student Portfolio</div>

                <h2 className="auth-title">Sign in</h2>
                <p className="auth-sub">Welcome back — sign in to continue</p>

                {error && <div className="auth-error">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    <label className="field">
                        <span>Email</span>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                        />
                    </label>

                    <label className="field">
                        <span>Password</span>
                        <div className="password-row">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                            />
                            <button
                                type="button"
                                className="show-btn"
                                onClick={() => setShowPassword((s) => !s)}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </label>

                    <button className="primary" type="submit" disabled={loading}>
                        {loading ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>

                <div className="auth-footer">
                    <span>New to the site?</span>
                    <Link to="/signup" className="link">Create an account</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;