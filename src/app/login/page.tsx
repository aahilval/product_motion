'use client';

import { useState } from 'react';
import { useAuth } from '@/components/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function LoginPage() {
  const { login, usesSupabase } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.ok) {
        router.push('/portal/alumni');
      } else {
        setError(
          result.error ||
            (usesSupabase
              ? 'Could not sign in.'
              : 'Invalid credentials. Try "demo" / "demo" or any @umich.edu email.')
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#FAF9F6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <Reveal>
        <div
          style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E8E4DC',
              borderRadius: '16px',
              padding: '44px 40px',
              width: '100%',
              maxWidth: '420px',
              boxShadow: '0 2px 16px rgba(0,0,0,0.04)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                fontSize: '11px',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#5B4CD4',
                marginBottom: '20px',
              }}
            >
              Member Portal
            </div>

            <h1
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '24px',
                fontWeight: 600,
                color: '#1A1A1A',
                marginBottom: '8px',
                lineHeight: 1.3,
              }}
            >
              Welcome back.
            </h1>

            <p
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '14px',
                color: '#555555',
                marginBottom: '32px',
                lineHeight: 1.5,
              }}
            >
              Sign in to access the member portal.
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '18px' }}>
                <label
                  htmlFor="email"
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#555555',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  Email
                </label>
                <input
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@umich.edu"
                  required
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '14px',
                    padding: '11px 14px',
                    background: '#FFFFFF',
                    border: '1px solid #E8E4DC',
                    borderRadius: '10px',
                    color: '#1A1A1A',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#5B4CD4')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '#E8E4DC')}
                />
              </div>

              <div style={{ marginBottom: '8px' }}>
                <label
                  htmlFor="password"
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#555555',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="password"
                  required
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '14px',
                    padding: '11px 14px',
                    background: '#FFFFFF',
                    border: '1px solid #E8E4DC',
                    borderRadius: '10px',
                    color: '#1A1A1A',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#5B4CD4')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '#E8E4DC')}
                />
              </div>

              {error && (
                <p
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    color: '#E8734A',
                    marginBottom: '12px',
                    marginTop: '12px',
                    lineHeight: 1.5,
                  }}
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  textAlign: 'center',
                  fontFamily: 'var(--sans, "Inter", sans-serif)',
                  fontSize: '14px',
                  fontWeight: 500,
                  padding: '12px 24px',
                  marginTop: '16px',
                  background: submitting ? '#9B92E0' : '#5B4CD4',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: submitting ? 'wait' : 'pointer',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!submitting) e.currentTarget.style.background = '#7C6FE4';
                }}
                onMouseLeave={(e) => {
                  if (!submitting) e.currentTarget.style.background = '#5B4CD4';
                }}
              >
                {submitting ? 'Signing in…' : 'Sign In →'}
              </button>
            </form>

            {!usesSupabase && (
              <div
                style={{
                  marginTop: '20px',
                  background: '#F5F3EF',
                  borderRadius: '10px',
                  padding: '16px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1A1A1A',
                    marginBottom: '6px',
                  }}
                >
                  Demo credentials
                </div>
                <div
                  style={{
                    fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                    fontSize: '12px',
                    color: '#555555',
                    lineHeight: 1.7,
                  }}
                >
                  demo / demo or any @umich.edu email
                </div>
              </div>
            )}

            {usesSupabase && (
              <p
                style={{
                  marginTop: '16px',
                  fontFamily: 'var(--sans, "Inter", sans-serif)',
                  fontSize: '12px',
                  color: '#999891',
                  lineHeight: 1.5,
                }}
              >
                Use the email and password for your Supabase user. New members can be invited from the Supabase
                dashboard (Authentication) or via your club&apos;s signup flow.
              </p>
            )}

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <Link
                href="/"
                style={{
                  fontFamily: 'var(--sans, "Inter", sans-serif)',
                  fontSize: '14px',
                  color: '#555555',
                  textDecoration: 'none',
                }}
              >
                &larr; Back to home
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
