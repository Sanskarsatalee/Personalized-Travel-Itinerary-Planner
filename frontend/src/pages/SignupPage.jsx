import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export default function SignupPage({ onSwitchToLogin }) {
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await signUp(email.trim(), password);
      if (!data?.session) {
        setNotice('Account created. Check your email and confirm it before signing in.');
        setPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setError(err?.message || 'Account creation failed. Try a different email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-mark" aria-hidden="true">
            <Compass size={22} />
          </div>
          <div>
            <div className="auth-brand-title">Personalized Travel</div>
            <div className="auth-brand-subtitle">Itinerary Planner</div>
          </div>
        </div>

        <h1>Create your account</h1>
        <p className="auth-lead">Your trips and saved places stay with this account.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="auth-message auth-message-error" role="alert">
              {error}
            </div>
          )}
          {notice && (
            <div className="auth-message auth-message-success" role="status">
              {notice}
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-confirm">Confirm password</label>
            <input
              id="signup-confirm"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary auth-submit" type="submit" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?
          <button type="button" onClick={onSwitchToLogin} disabled={submitting}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
