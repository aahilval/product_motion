'use client';

import Link from 'next/link';
import { values, benefits, placements, recruitmentTimeline } from '@/data/team';
import Reveal from '@/components/Reveal';

const launchpadSteps = [
  { num: '01', title: 'Mentor pairing', desc: 'Matched with an industry PM based on your goals.' },
  { num: '02', title: 'Resume & portfolio', desc: 'Workshops, feedback loops, and real examples.' },
  { num: '03', title: 'Project teams', desc: 'Work on a real product challenge — ideation through launch.' },
  { num: '04', title: 'Interview prep', desc: 'Mock interviews, product sense practice, behavioral coaching.' },
  { num: '05', title: 'Offer & beyond', desc: '100% placement. The network stays with you.' },
];

const valueDescriptions = [
  'We care about how you think, not your resume.',
  'Ship early, learn fast, iterate always.',
  'Growth comes from honest, direct input.',
  'We rise by lifting each other.',
];

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48, paddingTop: 48, paddingBottom: 64 }}>

      {/* ── 1. Hero ── */}
      <Reveal>
        <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 24 }}>
            <Reveal delay={1}>
              <span className="tag-accent" style={{
                display: 'inline-block',
                fontFamily: 'var(--sans)',
                fontWeight: 600,
                fontSize: 12,
                color: '#3D2FA0',
                background: '#ECEAFC',
                padding: '6px 14px',
                borderRadius: 20,
              }}>Michigan&apos;s PM Community</span>
            </Reveal>
            <Reveal delay={1}>
              <h1 style={{
                fontFamily: 'var(--sans)',
                fontWeight: 800,
                fontSize: 48,
                lineHeight: 1.08,
                letterSpacing: '-0.04em',
                color: '#1A1A1A',
                margin: 0,
              }}>
                The PM club that actually gets you placed.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p style={{
                fontFamily: 'var(--sans)',
                fontWeight: 400,
                fontSize: 15,
                lineHeight: 1.7,
                color: '#555555',
                margin: 0,
                maxWidth: 440,
              }}>
                Mentorship from industry PMs at Google, Microsoft, and beyond. Real projects from day one. A community that lifts every member into the roles they want.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div style={{ display: 'flex', gap: 12 }}>
                <Link href="/apply-now" className="btn-primary">Apply for Fall 2026 →</Link>
                <Link href="/prospective-members" className="btn-secondary">Learn more →</Link>
              </div>
            </Reveal>
          </div>

          {/* Right — Mac Terminal Window */}
          <Reveal delay={2}>
            <div style={{
              background: '#1A1A1E',
              border: '1px solid #2E2E32',
              borderRadius: 14,
              overflow: 'hidden',
            }}>
              {/* Window bar */}
              <div style={{
                background: '#222226',
                padding: '10px 14px',
                borderBottom: '1px solid #2E2E32',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28CA41' }} />
                <span style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 9,
                  color: '#444448',
                  marginLeft: 'auto',
                }}>product_motion.sh</span>
              </div>

              {/* Section 1: org.status() */}
              <div style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#9B7FEA' }}>›</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#C8C8C4' }}>org.status()</span>
                </div>
                {[
                  ['founded', '2024'],
                  ['location', 'Ann Arbor MI'],
                  ['placement_rate', '100%'],
                  ['members', '100+'],
                  ['mentors', '15+'],
                ].map(([key, val]) => (
                  <div key={key} style={{ paddingLeft: 16, fontFamily: 'var(--mono)', fontSize: 11, lineHeight: 1.8 }}>
                    <span style={{ color: '#888884' }}>{key}: </span>
                    <span style={{ color: '#C4B0F5' }}>{val}</span>
                  </div>
                ))}
              </div>

              {/* Section 2: recruiting.current() */}
              <div style={{ padding: '14px 16px', borderTop: '1px solid #2E2E32' }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#9B7FEA' }}>›</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#C8C8C4' }}>recruiting.current()</span>
                </div>
                {[
                  ['cycle', 'Fall 2026'],
                  ['apps_open', 'Sept 1'],
                  ['deadline', 'Sept 8'],
                  ['experience_req', 'false'],
                ].map(([key, val]) => (
                  <div key={key} style={{ paddingLeft: 16, fontFamily: 'var(--mono)', fontSize: 11, lineHeight: 1.8 }}>
                    <span style={{ color: '#888884' }}>{key}: </span>
                    <span style={{ color: '#C4B0F5' }}>{val}</span>
                  </div>
                ))}
              </div>

              {/* Section 3: apply() */}
              <div style={{ padding: '14px 16px', borderTop: '1px solid #2E2E32' }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#9B7FEA' }}>›</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#C8C8C4' }}>apply()</span>
                </div>
                <div style={{ paddingLeft: 16, marginTop: 6 }}>
                  <span className="cursor-blink" style={{
                    display: 'inline-block',
                    width: 6,
                    height: 12,
                    background: '#9B7FEA',
                  }} />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </Reveal>

      {/* ── 2. Stats Row ── */}
      <Reveal>
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { number: '100%', label: 'placement_rate', accent: true },
            { number: '15+', label: 'mentors', accent: false },
            { number: '100+', label: 'members', accent: false },
            { number: '5', label: 'live_projects', accent: false },
          ].map((s, i) => (
            <Reveal delay={i < 3 ? (i + 1) as 1 | 2 | 3 : 3} key={s.label}>
              <div className="stat-card" style={{
                background: '#FFFFFF',
                border: '1px solid #E8E4DC',
                borderRadius: 12,
                padding: '24px 20px',
                textAlign: 'center',
              }}>
                <div className="stat-number" style={{
                  fontFamily: 'var(--sans)',
                  fontWeight: 800,
                  fontSize: 32,
                  color: s.accent ? '#5B4CD4' : '#1A1A1A',
                  marginBottom: 4,
                }}>{s.number}</div>
                <div className="stat-label" style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 11,
                  color: '#999891',
                  letterSpacing: '0.04em',
                }}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </section>
      </Reveal>

      {/* ── 3. About Section ── */}
      <Reveal>
        <section className="card" style={{
          background: '#FFFFFF',
          border: '1px solid #E8E4DC',
          borderRadius: 16,
          padding: '40px 36px',
        }}>
          <Reveal delay={1}>
            <span className="panel-label" style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: '#999891',
              letterSpacing: '0.04em',
              display: 'block',
              marginBottom: 12,
            }}>About us</span>
            <h2 className="headline" style={{
              fontFamily: 'var(--sans)',
              fontWeight: 700,
              fontSize: 28,
              color: '#1A1A1A',
              margin: '0 0 24px 0',
              letterSpacing: '-0.02em',
            }}>We exist because the gap was real.</h2>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <Reveal delay={2}>
              <p style={{
                fontFamily: 'var(--sans)',
                fontWeight: 400,
                fontSize: 15,
                color: '#555555',
                lineHeight: 1.7,
                margin: 0,
              }}>
                Product Motion was founded in 2024 by Michigan students who looked around and saw no dedicated path into product management on campus. So they built one. Every member gets paired with an industry mentor, works on a real product team, and leaves with the resume, the reps, and the network to land competitive PM roles. No experience required. Curiosity is enough.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                background: '#E8E4DC',
                borderRadius: 12,
                overflow: 'hidden',
                gap: 1,
              }}>
                {values.map((v, i) => (
                  <div key={i} style={{
                    background: '#FFFFFF',
                    padding: 20,
                  }}>
                    <div style={{
                      fontFamily: 'var(--sans)',
                      fontWeight: 600,
                      fontSize: 15,
                      color: '#1A1A1A',
                      marginBottom: 6,
                    }}>
                      {v}
                    </div>
                    <div style={{
                      fontFamily: 'var(--sans)',
                      fontWeight: 400,
                      fontSize: 14,
                      color: '#555555',
                      lineHeight: 1.6,
                    }}>
                      {valueDescriptions[i]}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </Reveal>

      {/* ── 4. Launchpad Section ── */}
      <Reveal>
        <section className="card" style={{
          background: '#FFFFFF',
          border: '1px solid #E8E4DC',
          borderRadius: 16,
          padding: '40px 36px',
        }}>
          <Reveal delay={1}>
            <span className="tag-warm" style={{
              display: 'inline-block',
              fontFamily: 'var(--sans)',
              fontWeight: 600,
              fontSize: 12,
              color: '#E8734A',
              background: '#FDF0EB',
              padding: '6px 14px',
              borderRadius: 20,
              marginBottom: 16,
            }}>Flagship Program</span>
            <h2 className="headline" style={{
              fontFamily: 'var(--sans)',
              fontWeight: 700,
              fontSize: 28,
              color: '#1A1A1A',
              margin: '0 0 8px 0',
              letterSpacing: '-0.02em',
            }}>From zero to offer. Structured.</h2>
            <p className="subtext" style={{
              fontFamily: 'var(--sans)',
              fontWeight: 400,
              fontSize: 15,
              color: '#555555',
              lineHeight: 1.7,
              margin: '0 0 28px 0',
              maxWidth: 560,
            }}>
              Our 5-phase Launchpad program takes you from &ldquo;what even is PM?&rdquo; to interview-ready — with a mentor by your side the entire way.
            </p>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {launchpadSteps.map((step, i) => (
              <Reveal delay={i < 3 ? ((i + 1) as 1 | 2 | 3) : 3} key={step.num}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 16,
                }}>
                  <span style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: '#ECEAFC',
                    color: '#3D2FA0',
                    fontFamily: 'var(--mono)',
                    fontSize: 11,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>{step.num}</span>
                  <div>
                    <div style={{
                      fontFamily: 'var(--sans)',
                      fontWeight: 600,
                      fontSize: 15,
                      color: '#1A1A1A',
                      marginBottom: 3,
                    }}>{step.title}</div>
                    <div style={{
                      fontFamily: 'var(--sans)',
                      fontWeight: 400,
                      fontSize: 14,
                      color: '#555555',
                      lineHeight: 1.6,
                    }}>{step.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── 5. Timeline Section ── */}
      <Reveal>
        <section className="card" style={{
          background: '#FFFFFF',
          border: '1px solid #E8E4DC',
          borderRadius: 16,
          padding: '40px 36px',
        }}>
          <Reveal delay={1}>
            <span className="panel-label" style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: '#999891',
              letterSpacing: '0.04em',
              display: 'block',
              marginBottom: 12,
            }}>Fall 2026 Recruiting</span>
            <h2 className="headline" style={{
              fontFamily: 'var(--sans)',
              fontWeight: 700,
              fontSize: 28,
              color: '#1A1A1A',
              margin: '0 0 28px 0',
              letterSpacing: '-0.02em',
            }}>How to get in.</h2>
          </Reveal>
          <Reveal delay={2}>
            <div style={{ position: 'relative', paddingLeft: 32 }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute',
                left: 4,
                top: 5,
                bottom: 5,
                width: 2,
                background: '#ECEAFC',
                borderRadius: 1,
              }} />
              {recruitmentTimeline.map((r, i) => (
                <div key={i} style={{
                  position: 'relative',
                  paddingBottom: i < recruitmentTimeline.length - 1 ? 28 : 0,
                }}>
                  {/* Dot */}
                  <div style={{
                    position: 'absolute',
                    left: -32,
                    top: 4,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: i === 0 ? '#5B4CD4' : '#FFFFFF',
                    border: `2px solid ${i === 0 ? '#5B4CD4' : '#E8E4DC'}`,
                    zIndex: 1,
                  }} />
                  <div style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 12,
                    color: '#5B4CD4',
                    letterSpacing: '0.02em',
                    marginBottom: 3,
                  }}>{r.date}</div>
                  <div style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#1A1A1A',
                    letterSpacing: '-0.01em',
                    marginBottom: 3,
                  }}>{r.stage}</div>
                  <div style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#555555',
                  }}>{r.location}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      </Reveal>

      {/* ── 6. Benefits Section ── */}
      <Reveal>
        <section className="card" style={{
          background: '#FFFFFF',
          border: '1px solid #E8E4DC',
          borderRadius: 16,
          padding: '40px 36px',
        }}>
          <Reveal delay={1}>
            <span className="panel-label" style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: '#999891',
              letterSpacing: '0.04em',
              display: 'block',
              marginBottom: 12,
            }}>Membership</span>
            <h2 className="headline" style={{
              fontFamily: 'var(--sans)',
              fontWeight: 700,
              fontSize: 28,
              color: '#1A1A1A',
              margin: '0 0 20px 0',
              letterSpacing: '-0.02em',
            }}>What you actually get.</h2>
          </Reveal>
          <div>
            {benefits.map((b, i) => (
              <Reveal delay={i < 3 ? ((i + 1) as 1 | 2 | 3) : 3} key={i}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                  padding: '16px 0',
                  borderBottom: i < benefits.length - 1 ? '1px solid #E8E4DC' : 'none',
                }}>
                  <span style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 16,
                    color: '#E8734A',
                    flexShrink: 0,
                    lineHeight: 1.4,
                  }}>→</span>
                  <div>
                    <div style={{
                      fontFamily: 'var(--sans)',
                      fontWeight: 600,
                      fontSize: 15,
                      color: '#1A1A1A',
                      marginBottom: 3,
                    }}>{b.title}</div>
                    <div style={{
                      fontFamily: 'var(--sans)',
                      fontWeight: 400,
                      fontSize: 14,
                      color: '#555555',
                      lineHeight: 1.6,
                    }}>{b.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── 7. Companies Row ── */}
      <Reveal>
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {placements.map((company, i) => (
            <Reveal delay={i < 3 ? ((i + 1) as 1 | 2 | 3) : 3} key={company}>
              <div style={{
                background: '#FFFFFF',
                border: '1px solid #E8E4DC',
                borderRadius: 12,
                padding: '20px 24px',
              }}>
                <div style={{
                  fontFamily: 'var(--sans)',
                  fontWeight: 600,
                  fontSize: 15,
                  color: '#1A1A1A',
                  marginBottom: 4,
                }}>{company}</div>
                <div style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 12,
                  color: '#999891',
                }}>Alumni placed →</div>
              </div>
            </Reveal>
          ))}
        </section>
      </Reveal>

      {/* ── 8. Apply CTA ── */}
      <Reveal>
        <section style={{
          background: '#5B4CD4',
          borderRadius: 16,
          padding: 48,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}>
          <Reveal delay={1}>
            <span style={{
              display: 'inline-block',
              fontFamily: 'var(--sans)',
              fontWeight: 600,
              fontSize: 12,
              color: '#FFFFFF',
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '6px 14px',
              borderRadius: 20,
            }}>Applications Open</span>
          </Reveal>
          <Reveal delay={2}>
            <h2 style={{
              fontFamily: 'var(--sans)',
              fontWeight: 700,
              fontSize: 28,
              color: '#FFFFFF',
              margin: 0,
              letterSpacing: '-0.02em',
            }}>Open Sept 1. Close Sept 8.</h2>
          </Reveal>
          <Reveal delay={2}>
            <p style={{
              fontFamily: 'var(--sans)',
              fontWeight: 400,
              fontSize: 15,
              color: 'rgba(255, 255, 255, 0.85)',
              margin: 0,
              maxWidth: 480,
              lineHeight: 1.6,
            }}>
              No PM experience required. We care more about how you think than what you&apos;ve done.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <Link href="/apply-now" style={{
              display: 'inline-block',
              fontFamily: 'var(--sans)',
              fontWeight: 600,
              fontSize: 14,
              color: '#5B4CD4',
              background: '#FFFFFF',
              padding: '14px 32px',
              borderRadius: 10,
              textDecoration: 'none',
              marginTop: 8,
            }}>Apply Now →</Link>
          </Reveal>
        </section>
      </Reveal>

    </div>
  );
}
