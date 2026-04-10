'use client';

import Link from 'next/link';
import { useAuth } from './AuthContext';
import { usePathname } from 'next/navigation';

const publicNav = [
  { label: 'About', href: '/' },
  { label: 'Team', href: '/our-team' },
  { label: 'Events', href: '/events' },
  { label: 'Prospective Members', href: '/prospective-members' },
];

const portalNav = [
  { label: 'Alumni Network', href: '/portal/alumni' },
  { label: "Mentor's Corner", href: '/portal/mentors' },
  { label: 'Resources', href: '/portal/resources' },
  { label: 'Projects', href: '/portal/projects' },
];

export default function Masthead() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const isPortal = pathname.startsWith('/portal');
  const navItems = isPortal ? portalNav : publicNav;

  return (
    <header>
      {/* Top Masthead */}
      <div style={{ borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          {/* Left meta */}
          <div className="meta" style={{ minWidth: 180 }}>
            {isPortal ? (
              <>
                <div>env: member-portal</div>
                <div>auth: ✓ verified</div>
              </>
            ) : (
              <>
                <div>est: 2024</div>
                <div>location: ann arbor</div>
              </>
            )}
          </div>

          {/* Center logotype */}
          <div style={{ textAlign: 'center', flex: 1 }}>
            <Link href={isPortal ? '/portal/alumni' : '/'} style={{ textDecoration: 'none', color: 'var(--ink)' }}>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 42, fontWeight: 600, fontStyle: 'italic', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                Product Motion
              </h1>
            </Link>
            <div className="meta" style={{ marginTop: 4 }}>
              {isPortal
                ? '// member portal · authorized access only'
                : "// michigan's premier pm organization"}
            </div>
          </div>

          {/* Right meta */}
          <div className="meta" style={{ textAlign: 'right', minWidth: 180 }}>
            {user ? (
              <>
                <div>user: {user.name.toLowerCase()}</div>
                <div>cohort: {user.cohort.toLowerCase()}</div>
              </>
            ) : (
              <>
                <div>apps: sept &apos;26</div>
                <div>site: product-motion.com</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 0, overflow: 'auto' }}>
            {navItems.map(item => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: isActive ? 'var(--violet)' : 'var(--dim)',
                    padding: '14px 16px',
                    borderBottom: isActive ? '2px solid var(--violet)' : '2px solid transparent',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.15s',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {user ? (
              <>
                {!isPortal && (
                  <Link href="/portal/alumni" className="btn-primary" style={{ fontSize: 10, padding: '8px 16px' }}>
                    Portal →
                  </Link>
                )}
                {isPortal && (
                  <Link href="/" className="btn-secondary" style={{ fontSize: 10, padding: '8px 16px' }}>
                    Public Site →
                  </Link>
                )}
                <button
                  onClick={logout}
                  style={{
                    background: 'var(--ink)',
                    color: 'var(--cream)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    padding: '8px 16px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link href="/apply-now" className="btn-secondary" style={{ fontSize: 10, padding: '8px 16px' }}>
                  apply_now() →
                </Link>
                <Link href="/login" className="btn-primary" style={{ fontSize: 10, padding: '8px 16px' }}>
                  Member Login →
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Ticker */}
      <div style={{ background: 'var(--ink)', padding: '6px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div className="ticker-animate" style={{ display: 'inline-block' }}>
          {isPortal ? (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em' }}>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>NEW THIS WEEK</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>3 new interview bank entries added</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>Mentor Sarah Kim posted new resources</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>2 new project submissions this week</span>
              <span style={{ color: 'var(--cream)', margin: '0 48px' }}></span>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>NEW THIS WEEK</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>3 new interview bank entries added</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>Mentor Sarah Kim posted new resources</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>2 new project submissions this week</span>
            </span>
          ) : (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em' }}>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>PLACEMENTS</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>Google · Capital One · Microsoft · Ford</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>100% PM PLACEMENT</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>Applications open Sept 2026</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>15+ MENTORS</span>
              <span style={{ color: 'var(--cream)', margin: '0 48px' }}></span>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>PLACEMENTS</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>Google · Capital One · Microsoft · Ford</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>100% PM PLACEMENT</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--cream)' }}>Applications open Sept 2026</span>
              <span style={{ color: 'var(--cream)', margin: '0 24px' }}>·</span>
              <span style={{ color: 'var(--violet-hi)', fontWeight: 500 }}>15+ MENTORS</span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
