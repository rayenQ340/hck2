import { useState } from 'react';
import { api, ROLES } from '../lib/api';
import './Auth.css';

export default function Auth({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ROLES.USER,
    cliniqueName: '',
    adminCode: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (mode === 'signup' && !form.name) {
      setError('Please enter your name.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup' && form.role === ROLES.CLINIQUE && !form.cliniqueName) {
      setError('Please enter the clinique name.');
      return;
    }
    if (mode === 'signup' && form.role === ROLES.ADMIN && !form.adminCode) {
      setError('Admin invite code is required.');
      return;
    }

    setLoading(true);
    try {
      const data =
        mode === 'login'
          ? await api.login({ email: form.email, password: form.password })
          : await api.register({
              name: form.name,
              email: form.email,
              password: form.password,
              role: form.role,
              cliniqueName: form.role === ROLES.CLINIQUE ? form.cliniqueName : undefined,
              adminCode: form.role === ROLES.ADMIN ? form.adminCode : undefined,
            });

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      onAuthSuccess?.(data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">
            <span className="leaf" />
          </div>
          <h1>
            save<span className="accent">Soil</span>
          </h1>
          <p className="auth-tagline">
            Join the movement to protect our planet's soil.
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'login' ? 'tab active' : 'tab'}
            onClick={() => setMode('login')}
          >
            Log In
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'tab active' : 'tab'}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <div className="field">
                <span>I am a</span>
                <div className="role-toggle">
                  <button
                    type="button"
                    className={form.role === ROLES.USER ? 'role-btn active' : 'role-btn'}
                    onClick={() => setForm({ ...form, role: ROLES.USER })}
                  >
                    User
                  </button>
                  <button
                    type="button"
                    className={form.role === ROLES.CLINIQUE ? 'role-btn active' : 'role-btn'}
                    onClick={() => setForm({ ...form, role: ROLES.CLINIQUE })}
                  >
                    Clinique
                  </button>
                  <button
                    type="button"
                    className={form.role === ROLES.ADMIN ? 'role-btn active' : 'role-btn'}
                    onClick={() => setForm({ ...form, role: ROLES.ADMIN })}
                  >
                    Admin
                  </button>
                </div>
              </div>

              <label className="field">
                <span>Full Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  autoComplete="name"
                />
              </label>

              {form.role === ROLES.CLINIQUE && (
                <label className="field">
                  <span>Clinique Name</span>
                  <input
                    type="text"
                    name="cliniqueName"
                    value={form.cliniqueName}
                    onChange={handleChange}
                    placeholder="Green Earth Clinique"
                  />
                </label>
              )}

              {form.role === ROLES.ADMIN && (
                <label className="field">
                  <span>Admin Invite Code</span>
                  <input
                    type="password"
                    name="adminCode"
                    value={form.adminCode}
                    onChange={handleChange}
                    placeholder="Enter invite code"
                    autoComplete="off"
                  />
                </label>
              )}
            </>
          )}

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </label>

          {mode === 'login' && (
            <div className="auth-meta">
              <label className="remember">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="link">Forgot password?</a>
            </div>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : mode === 'login'
              ? 'Log In'
              : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            className="link-button"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          >
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
}
