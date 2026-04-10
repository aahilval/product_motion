'use client';

import Reveal from '@/components/Reveal';
import { recruitmentTimeline, applicationTips } from '@/data/team';

export default function ApplyNowPage() {
  return (
    <div style={{ paddingTop: 48, paddingBottom: 64 }}>
      {/* CTA Banner */}
      <Reveal>
        <div
          style={{
            background: 'var(--accent)',
            borderRadius: 16,
            padding: 40,
            marginBottom: 24,
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 28,
              fontWeight: 700,
              color: '#FFFFFF',
              margin: 0,
              marginBottom: 8,
            }}
          >
            Ready to apply?
          </h2>
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 15,
              color: 'rgba(255, 255, 255, 0.85)',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            No PM experience required. We welcome curious minds from every major and background.
          </p>
        </div>
      </Reveal>

      {/* Timeline */}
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
          <span
            className="panel-label"
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--text3)',
              display: 'block',
              marginBottom: 20,
            }}
          >
            Recruitment Timeline
          </span>

          <div style={{ position: 'relative', paddingLeft: 24 }}>
            {/* Vertical line */}
            <div
              style={{
                position: 'absolute',
                left: 5,
                top: 8,
                bottom: 8,
                width: 2,
                background: 'var(--border)',
                borderRadius: 1,
              }}
            />

            {recruitmentTimeline.map((r, i) => (
              <div
                key={i}
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  padding: '10px 0',
                }}
              >
                {/* Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: -22,
                    top: 16,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                  }}
                />

                <span
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 12,
                    color: 'var(--accent)',
                  }}
                >
                  {r.date}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'var(--text)',
                  }}
                >
                  {r.stage}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 13,
                    color: 'var(--text2)',
                  }}
                >
                  {r.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Tips */}
      <Reveal delay={2}>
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
          <span
            className="panel-label"
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--text3)',
              display: 'block',
              marginBottom: 20,
            }}
          >
            Application Tips
          </span>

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

      {/* Contact */}
      <Reveal delay={3}>
        <div
          className="card"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: 28,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 18,
              fontWeight: 600,
              color: 'var(--text)',
              margin: 0,
              marginBottom: 8,
            }}
          >
            Questions? Reach out.
          </h3>
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 14,
              color: 'var(--text2)',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            Email us at{' '}
            <a
              href="mailto:product.motion.umich@gmail.com"
              style={{
                color: 'var(--accent)',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              product.motion.umich@gmail.com
            </a>
          </p>
        </div>
      </Reveal>
    </div>
  );
}
