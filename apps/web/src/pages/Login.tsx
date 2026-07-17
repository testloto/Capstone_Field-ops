import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { mockLogin, demoUsers } from 'core';
import type { User } from 'core';
import { useAuth } from '../auth/AuthContext';
import Brand from '../components/Brand';
import PasswordInput from '../components/PasswordInput';
import './Form.css';

interface LoginLocationState {
  justSignedUp?: boolean;
  email?: string;
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LoginLocationState | null;

  const [email, setEmail] = useState(locationState?.email ?? '');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const loggedInUser = await mockLogin(email, password);
      login(loggedInUser);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function fillDemoUser(demoUser: User) {
    setError(null);
    setEmail(demoUser.email);
    setPassword(demoUser.password);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Brand />
        <h1 className="auth-title">Sign in</h1>
        <p className="auth-subtitle">Access the operations console.</p>

        {locationState?.justSignedUp && (
          <p className="auth-success" role="status">
            Account created. Sign in to continue.
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@fieldops.dev"
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="current-password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="auth-submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="auth-link">
            Sign up
          </Link>
        </p>

        <div className="auth-demo">
          <p>Demo accounts (mock data, no backend yet)</p>
          <div className="auth-demo-list">
            {demoUsers.map((demoUser) => (
              <button
                key={demoUser.id}
                type="button"
                className="auth-demo-chip"
                onClick={() => fillDemoUser(demoUser)}
                disabled={isSubmitting}
              >
                <span className="auth-demo-chip-name">{demoUser.name}</span>
                <span className="auth-demo-chip-role">{demoUser.role}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
