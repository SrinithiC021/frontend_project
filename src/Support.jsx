import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { API_BASE_URL } from './api';
import './Support.css';

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address')),
  password: z.string().min(1, 'Enter your password').max(72, 'Password must be 72 characters or fewer'),
});

function Support() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const validation = loginSchema.safeParse({ email, password });
  const errors = validation.success ? {} : z.flattenError(validation.error).fieldErrors;

  async function sendLoginDetails(event) {
    event.preventDefault();
    setSubmitted(true);
    setMessage('');

    if (!validation.success) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: validation.data.email,
          password: validation.data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMessage =
          response.status === 401
            ? 'That email and password combination did not match.'
            : response.status === 429
              ? 'Too many attempts. Please wait a little before trying again.'
              : result.msg || 'We could not sign you in. Please try again.';
        throw new Error(errorMessage);
      }

      if (!result.token) {
        throw new Error('The server did not return a sign-in token. Please try again.');
      }

      localStorage.setItem('token', result.token);
      navigate('/products');
    } catch (error) {
      setMessage(
        error instanceof TypeError
          ? 'We could not reach the store. Check your connection and try again.'
          : error.message,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="support-page">
      <section className="support-card" aria-labelledby="support-title">
        <div className="support-story">
          <div className="support-brand">
            <span className="support-brand-mark" aria-hidden="true">
              s
            </span>
            <span>SECE Market</span>
          </div>

          <div className="support-story-copy">
            <p className="support-eyebrow">A little more you</p>
            <h1>Good things are just around the corner.</h1>
            <p className="support-story-description">
              Sign in to find your favourites, discover something new, and keep
              your marketplace close.
            </p>
          </div>

          <div className="support-note" aria-hidden="true">
            <span className="support-note-sparkle">✳</span>
            <span>Made for the things you love.</span>
          </div>

          <span className="support-orbit support-orbit-one" aria-hidden="true" />
          <span className="support-orbit support-orbit-two" aria-hidden="true" />
          <span className="support-orbit support-orbit-three" aria-hidden="true" />
        </div>

        <div className="support-form-panel">
          <div className="support-form-heading">
            <p className="support-eyebrow">Welcome back</p>
            <h2 id="support-title">Sign in to your account</h2>
            <p>Pick up right where you left off.</p>
          </div>

          <form className="support-form" onSubmit={sendLoginDetails} noValidate>
            <label className="support-field" htmlFor="support-email">
              <span>Email address</span>
              <input
                autoComplete="email"
                id="support-email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                type="email"
                value={email}
                aria-invalid={submitted && Boolean(errors.email)}
                aria-describedby={submitted && errors.email ? 'support-email-error' : undefined}
              />
              {submitted && errors.email && (
                <span className="support-field-error" id="support-email-error">
                  {errors.email[0]}
                </span>
              )}
            </label>

            <label className="support-field" htmlFor="support-password">
              <span>Password</span>
              <span className="support-password-wrap">
                <input
                  autoComplete="current-password"
                  id="support-password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  aria-invalid={submitted && Boolean(errors.password)}
                  aria-describedby={submitted && errors.password ? 'support-password-error' : undefined}
                />
                <button
                  className="support-password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>
              {submitted && errors.password && (
                <span className="support-field-error" id="support-password-error">
                  {errors.password[0]}
                </span>
              )}
            </label>

            {message && (
              <p className="support-feedback support-feedback-error" role="alert">
                {message}
              </p>
            )}

            <button className="support-submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Signing you in…' : 'Sign in'}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="support-signup">
            New to the marketplace? <Link to="/register">Create an account</Link>
          </p>

          <div className="support-trust">
            <span className="support-trust-icon" aria-hidden="true">✓</span>
            Your account, always yours.
          </div>
        </div>
      </section>
      <p className="support-footer">A good place to find your next favourite.</p>
    </main>
  );
}

export default Support;
