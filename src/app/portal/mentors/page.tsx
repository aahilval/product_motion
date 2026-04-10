'use client';

import { useState, useEffect } from 'react';
import Reveal from '@/components/Reveal';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mentorsData } from '@/data/portal';
import type { Mentor } from '@/data/portal';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { loadMentors } from '@/lib/portal-api';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

const typeLabels: Record<string, string> = {
  doc: 'DOC',
  sheet: 'SHEET',
  pdf: 'PDF',
  link: 'LINK',
  notion: 'NOTION',
};

export default function MentorsPage() {
  const [mentorsList, setMentorsList] = useState<Mentor[]>([]);
  const [dataReady, setDataReady] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCompany, setActiveCompany] = useState<string | null>(null);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      queueMicrotask(() => {
        setMentorsList(mentorsData);
        setDataReady(true);
      });
      return;
    }
    loadMentors(supabase).then(({ data }) => {
      setMentorsList(data);
      setDataReady(true);
    });
  }, []);

  const companyFilters = Array.from(
    new Set(mentorsList.map((m) => m.company))
  ).sort();

  const filtered = mentorsList.filter((m) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q || m.name.toLowerCase().includes(q) || m.company.toLowerCase().includes(q);
    const matchesCompany = !activeCompany || m.company === activeCompany;
    return matchesSearch && matchesCompany;
  });

  /* ---------- Resource detail view ---------- */
  if (selectedMentor) {
    return (
      <ProtectedRoute>
        <div style={{ padding: '48px 24px 80px' }}>
          {!dataReady && (
            <p
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '14px',
                color: '#555555',
                textAlign: 'center',
                padding: '40px 0',
              }}
            >
              Loading mentors…
            </p>
          )}
          {dataReady && (
            <>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <Reveal>
              <button
                onClick={() => setSelectedMentor(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  marginBottom: 32,
                  display: 'inline-block',
                  fontFamily: 'var(--sans, "Inter", sans-serif)',
                  fontSize: '14px',
                  color: '#555555',
                  cursor: 'pointer',
                  textDecoration: 'none',
                }}
              >
                &larr; Back to mentors
              </button>
            </Reveal>

            <Reveal delay={1}>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8E4DC',
                  borderRadius: '14px',
                  padding: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  marginBottom: 40,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: '#ECEAFC',
                    color: '#3D2FA0',
                    fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                    fontSize: 20,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {getInitials(selectedMentor.name)}
                </div>

                <div style={{ flex: 1 }}>
                  <h1
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 24,
                      fontWeight: 600,
                      color: '#1A1A1A',
                      lineHeight: 1.3,
                      margin: 0,
                    }}
                  >
                    {selectedMentor.name}
                  </h1>
                  <p
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 14,
                      color: '#555555',
                      margin: '4px 0 0',
                    }}
                  >
                    {selectedMentor.title}
                  </p>
                </div>

                <a
                  href={selectedMentor.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flexShrink: 0,
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 500,
                    padding: '10px 20px',
                    background: 'transparent',
                    color: '#1A1A1A',
                    border: '1px solid #E8E4DC',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s',
                  }}
                >
                  LinkedIn
                </a>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div
                style={{
                  fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                  fontSize: '11px',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#5B4CD4',
                  marginBottom: 16,
                }}
              >
                Resources
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {selectedMentor.resources.map((r, i) => (
                  <div
                    key={i}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E8E4DC',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 16,
                      boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                        fontSize: 10,
                        fontWeight: 500,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#3D2FA0',
                        background: '#ECEAFC',
                        borderRadius: '6px',
                        padding: '3px 8px',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      {typeLabels[r.type]}
                    </span>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontFamily: 'var(--sans, "Inter", sans-serif)',
                          fontSize: 15,
                          fontWeight: 600,
                          color: '#1A1A1A',
                          margin: 0,
                          lineHeight: 1.4,
                        }}
                      >
                        {r.title}
                      </p>
                      <p
                        style={{
                          fontFamily: 'var(--sans, "Inter", sans-serif)',
                          fontSize: 14,
                          color: '#555555',
                          margin: '4px 0 0',
                          lineHeight: 1.5,
                        }}
                      >
                        {r.description}
                      </p>
                    </div>

                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flexShrink: 0,
                        marginTop: 2,
                        fontFamily: 'var(--sans, "Inter", sans-serif)',
                        fontSize: '13px',
                        fontWeight: 500,
                        padding: '8px 18px',
                        background: '#5B4CD4',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        transition: 'background 0.2s',
                      }}
                    >
                      Open &rarr;
                    </a>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
            </>
          )}
        </div>
      </ProtectedRoute>
    );
  }

  /* ---------- Grid view ---------- */
  return (
    <ProtectedRoute>
      <div style={{ padding: '48px 24px 80px' }}>
        {!dataReady && (
          <p
            style={{
              fontFamily: 'var(--sans, "Inter", sans-serif)',
              fontSize: '14px',
              color: '#555555',
              textAlign: 'center',
              padding: '40px 0',
            }}
          >
            Loading mentors…
          </p>
        )}
        {dataReady && (
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <Reveal>
            <div
              style={{
                fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                fontSize: '11px',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#5B4CD4',
                marginBottom: '12px',
              }}
            >
              Mentors Corner
            </div>

            <h1
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: 28,
                fontWeight: 600,
                color: '#1A1A1A',
                marginBottom: 8,
              }}
            >
              Mentor&apos;s Corner
            </h1>

            <p
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: 15,
                color: '#555555',
                marginBottom: 28,
                lineHeight: 1.5,
              }}
            >
              Resources curated by industry PMs.
            </p>
          </Reveal>

          <Reveal delay={1}>
            <input
              type="text"
              placeholder="Search by name or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '14px',
                padding: '10px 14px',
                background: '#FFFFFF',
                border: '1px solid #E8E4DC',
                borderRadius: '10px',
                color: '#1A1A1A',
                outline: 'none',
                marginBottom: '16px',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#5B4CD4')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#E8E4DC')}
            />

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 32,
              }}
            >
              <button
                onClick={() => setActiveCompany(null)}
                style={{
                  fontFamily: 'var(--sans, "Inter", sans-serif)',
                  fontSize: '13px',
                  fontWeight: 500,
                  padding: '6px 16px',
                  border: '1px solid',
                  borderColor: !activeCompany ? '#5B4CD4' : '#E8E4DC',
                  cursor: 'pointer',
                  background: !activeCompany ? '#5B4CD4' : '#FFFFFF',
                  color: !activeCompany ? '#FFFFFF' : '#555555',
                  borderRadius: '8px',
                  transition: 'all 0.15s',
                }}
              >
                All
              </button>
              {companyFilters.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCompany(activeCompany === c ? null : c)}
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 500,
                    padding: '6px 16px',
                    border: '1px solid',
                    borderColor: activeCompany === c ? '#5B4CD4' : '#E8E4DC',
                    cursor: 'pointer',
                    background: activeCompany === c ? '#5B4CD4' : '#FFFFFF',
                    color: activeCompany === c ? '#FFFFFF' : '#555555',
                    borderRadius: '8px',
                    transition: 'all 0.15s',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: 16,
              }}
            >
              {filtered.map((m, idx) => (
                <button
                  key={`${m.name}-${m.company}-${idx}`}
                  onClick={() => setSelectedMentor(m)}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E8E4DC',
                    borderRadius: '14px',
                    padding: '24px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#5B4CD4';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(91,76,212,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E8E4DC';
                    e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.03)';
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: '#ECEAFC',
                      color: '#3D2FA0',
                      fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                      fontSize: 15,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {getInitials(m.name)}
                  </div>

                  <p
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 16,
                      fontWeight: 600,
                      color: '#1A1A1A',
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {m.name}
                  </p>

                  <p
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 14,
                      color: '#555555',
                      margin: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    {m.title} &middot; {m.company}
                  </p>

                  <span
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 13,
                      fontWeight: 500,
                      color: '#5B4CD4',
                      marginTop: 4,
                    }}
                  >
                    View resources &rarr;
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          {filtered.length === 0 && (
            <p
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '14px',
                color: '#555555',
                textAlign: 'center',
                marginTop: 48,
              }}
            >
              No mentors match your search.
            </p>
          )}
        </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
