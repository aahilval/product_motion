'use client';

import Link from 'next/link';
import { useAuth } from './AuthContext';
import { usePathname } from 'next/navigation';

const publicNav = [
  { label: 'About', href: '/' },
  { label: 'Team', href: '/our-team' },
  { label: 'Events', href: '/events' },
  { label: 'Apply', href: '/apply-now' },
];

const portalNav = [
  { label: 'Alumni Network', href: '/portal/alumni' },
  { label: "Mentor's Corner", href: '/portal/mentors' },
  { label: 'Resources', href: '/portal/resources' },
  { label: 'Projects', href: '/portal/projects' },
];

export default function FloatingNav() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const isPortal = pathname.startsWith('/portal');
  const navItems = isPortal ? portalNav : publicNav;

  return (
    <nav style={{
      position: 'sticky',
      top: 12,
      zIndex: 100,
      maxWidth: 1080,
      margin: '12px auto 0',
      background: 'rgba(255,255,255,0.82)',
      backdropFilter: 'blur(16px) saturate(1.4)',
      WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      height: 52,
      padding: '0 8px 0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <Link href={isPortal ? '/portal/alumni' : '/'} style={{
          fontFamily: 'var(--sans)',
          fontSize: 15,
          fontWeight: 700,
          color: 'var(--text)',
          textDecoration: 'none',
          marginRight: 20,
          letterSpacing: '-0.02em',
        }}>
          Product Motion
        </Link>

        {navItems.map(item => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontFamily: 'var(--sans)',
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--accent)' : 'var(--text2)',
                textDecoration: 'none',
                padding: '8px 12px',
                borderRadius: 8,
                transition: 'all 0.15s',
                whiteSpace: 'nowrap',
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {user ? (
          <>
            {isPortal ? (
              <Link href="/" style={{
                fontSize: 13, color: 'var(--text2)', textDecoration: 'none', padding: '8px 12px',
              }}>
                ← Public Site
              </Link>
            ) : (
              <Link href="/portal/alumni" className="btn-secondary" style={{ fontSize: 13, padding: '8px 16px' }}>
                Member Portal
              </Link>
            )}
            <span style={{ fontSize: 13, color: 'var(--text2)', padding: '0 8px' }}>
              {user.name}
            </span>
            <button
              onClick={logout}
              style={{
                fontFamily: 'var(--sans)', fontSize: 13, fontWeight: 400,
                color: 'var(--text3)', background: 'none', border: 'none',
                cursor: 'pointer', padding: '8px 12px',
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" style={{
              fontSize: 13, fontWeight: 500, color: 'var(--text2)',
              textDecoration: 'none', padding: '8px 14px',
            }}>
              Log in
            </Link>
            <Link href="/apply-now" className="btn-primary" style={{ fontSize: 13, padding: '9px 20px' }}>
              Apply →
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
