'use client';

import Reveal from '@/components/Reveal';
import { pastEvents, recruitmentTimeline } from '@/data/team';

export default function EventsPage() {
  return (
    <div style={{ paddingTop: 48, paddingBottom: 64 }}>
      <Reveal>
        <h2
          className="headline"
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--text)',
            margin: 0,
            marginBottom: 24,
          }}
        >
          Events
        </h2>
      </Reveal>

      <Reveal delay={1}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
          }}
        >
          {/* Left card - Past Events */}
          <div
            className="card"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: 28,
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
              Past Events
            </span>

            <div>
              {pastEvents.map((e, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    borderBottom:
                      i < pastEvents.length - 1
                        ? '1px solid var(--border)'
                        : 'none',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 15,
                        fontWeight: 500,
                        color: 'var(--text)',
                      }}
                    >
                      {e.event}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 13,
                        color: 'var(--text2)',
                      }}
                    >
                      {e.date}
                    </span>
                  </div>
                  <span
                    className="tag-accent"
                    style={{
                      display: 'inline-block',
                      padding: '3px 10px',
                      background: 'var(--accent-bg)',
                      color: 'var(--accent-text)',
                      fontFamily: 'var(--sans)',
                      fontSize: 12,
                      fontWeight: 600,
                      borderRadius: 20,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {e.attendance} attendees
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right card - Recruitment Timeline */}
          <div
            className="card"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: 28,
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
              Fall 2026 Timeline
            </span>

            <div>
              {recruitmentTimeline.map((r, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                    padding: '10px 0',
                    borderBottom:
                      i < recruitmentTimeline.length - 1
                        ? '1px solid var(--border)'
                        : 'none',
                  }}
                >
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
        </div>
      </Reveal>
    </div>
  );
}
