'use client';

import Reveal from '@/components/Reveal';
import { leadership } from '@/data/team';

export default function OurTeamPage() {
  return (
    <div style={{ paddingTop: 48, paddingBottom: 64 }}>
      <Reveal>
        <span
          className="tag-accent"
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            background: 'var(--accent-bg)',
            color: 'var(--accent-text)',
            fontFamily: 'var(--sans)',
            fontSize: 12,
            fontWeight: 600,
            borderRadius: 20,
            marginBottom: 16,
          }}
        >
          2025—2026
        </span>

        <h2
          className="headline"
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--text)',
            margin: 0,
            marginBottom: 8,
          }}
        >
          The team behind it all.
        </h2>

        <p
          className="subtext"
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 16,
            color: 'var(--text2)',
            margin: 0,
            marginBottom: 40,
            maxWidth: 480,
            lineHeight: 1.5,
          }}
        >
          Meet the people building Michigan&apos;s PM community.
        </p>
      </Reveal>

      <Reveal delay={1}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}
        >
          {leadership.map((member) => {
            const initials = member.name
              .split(' ')
              .map((n) => n[0])
              .join('');
            return (
              <div
                key={member.name}
                className="card"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  padding: 24,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: 'var(--accent-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    fontWeight: 600,
                    color: 'var(--accent-text)',
                    margin: '0 auto',
                  }}
                >
                  {initials}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 16,
                    fontWeight: 600,
                    color: 'var(--text)',
                    marginTop: 12,
                  }}
                >
                  {member.name}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'var(--accent)',
                    marginTop: 4,
                  }}
                >
                  {member.role}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 13,
                    color: 'var(--text2)',
                    marginTop: 4,
                  }}
                >
                  {member.major}
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
