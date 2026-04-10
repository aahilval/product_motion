'use client';

import Reveal from '@/components/Reveal';
import Link from 'next/link';
import { benefits, values, applicationTips } from '@/data/team';

export default function ProspectiveMembersPage() {
  return (
    <div style={{ paddingTop: 48, paddingBottom: 64 }}>
      {/* Header */}
      <Reveal>
        <span
          className="tag-warm"
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            background: 'var(--warm-bg)',
            color: 'var(--warm)',
            fontFamily: 'var(--sans)',
            fontSize: 12,
            fontWeight: 600,
            borderRadius: 20,
            marginBottom: 16,
          }}
        >
          Join Us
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
          Why Product Motion.
        </h2>

        <p
          className="subtext"
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 16,
            color: 'var(--text2)',
            margin: 0,
            marginBottom: 40,
            maxWidth: 600,
            lineHeight: 1.6,
          }}
        >
          Whether you have years of experience or are just discovering PM for the first
          time, Product Motion is where you learn, build, and launch real products alongside
          a community that pushes you to grow.
        </p>
      </Reveal>

      {/* Benefits */}
      <Reveal delay={1}>
        <div
          className="card"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: 28,
            marginBottom: 24,
          }}
        >
          {benefits.map((b, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '20px 1fr',
                gap: 14,
                padding: '14px 0',
                borderBottom:
                  i < benefits.length - 1
                    ? '1px solid var(--border)'
                    : 'none',
                alignItems: 'baseline',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: 16,
                  color: 'var(--warm)',
                }}
              >
                &rarr;
              </span>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 15,
                    fontWeight: 600,
                    color: 'var(--text)',
                    marginBottom: 4,
                  }}
                >
                  {b.title}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    color: 'var(--text2)',
                    lineHeight: 1.5,
                  }}
                >
                  {b.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Values 2x2 grid */}
      <Reveal delay={2}>
        <div
          className="card"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: 4,
            marginBottom: 24,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 1,
              background: 'var(--border)',
              borderRadius: 12,
              overflow: 'hidden',
            }}
          >
            {values.map((v, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--surface)',
                  padding: '22px 24px',
                  fontFamily: 'var(--sans)',
                  fontSize: 15,
                  fontWeight: 500,
                  color: 'var(--text)',
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Application Tips */}
      <Reveal delay={3}>
        <div
          className="card"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: 28,
            marginBottom: 40,
          }}
        >
          {applicationTips.map((tip, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '28px 1fr',
                gap: 12,
                padding: '12px 0',
                borderBottom:
                  i < applicationTips.length - 1
                    ? '1px solid var(--border)'
                    : 'none',
                alignItems: 'baseline',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--accent)',
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: 14,
                  color: 'var(--text2)',
                  lineHeight: 1.5,
                }}
              >
                {tip}
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal delay={4}>
        <div style={{ textAlign: 'center', paddingTop: 8 }}>
          <Link
            href="/apply-now"
            className="btn-primary"
            style={{
              display: 'inline-block',
              padding: '12px 32px',
              background: 'var(--accent)',
              color: '#FFFFFF',
              fontFamily: 'var(--sans)',
              fontSize: 15,
              fontWeight: 600,
              borderRadius: 12,
              textDecoration: 'none',
              border: 'none',
            }}
          >
            Apply for Fall 2026 &rarr;
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
