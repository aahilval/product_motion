'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthContext';
import Reveal from '@/components/Reveal';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  generalResources as staticGeneralResources,
  interviewBankData,
  type InterviewEntry,
} from '@/data/portal';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  loadGeneralResourcesByCategory,
  loadInterviewBank,
  insertInterviewBankRow,
} from '@/lib/portal-api';

type SortKey = keyof InterviewEntry;
type SortDir = 'asc' | 'desc';

const roundOptions = ['First Round', 'Second Round', 'Final', 'Phone Screen', 'OA'];
const typeOptions: InterviewEntry['type'][] = ['Behavioral', 'Product Sense', 'Estimation', 'Technical', 'Case'];

const inputStyle: React.CSSProperties = {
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
};

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  appearance: 'none' as const,
};

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--sans, "Inter", sans-serif)',
  fontSize: 13,
  fontWeight: 500,
  color: '#555555',
  display: 'block',
  marginBottom: 6,
};

export default function ResourcesPage() {
  const { user } = useAuth();
  const [generalMap, setGeneralMap] = useState(staticGeneralResources);
  const [categories, setCategories] = useState<string[]>(() =>
    Object.keys(staticGeneralResources)
  );
  const [activeCategory, setActiveCategory] = useState<string>(
    Object.keys(staticGeneralResources)[0]
  );
  const [entries, setEntries] = useState<InterviewEntry[]>(interviewBankData);
  const [dataReady, setDataReady] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<InterviewEntry>({
    company: '',
    role: '',
    round: 'First Round',
    type: 'Behavioral',
    question: '',
    tips: '',
    submitted_by: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      queueMicrotask(() => setDataReady(true));
      return;
    }
    void (async () => {
      const gr = await loadGeneralResourcesByCategory(supabase);
      const ib = await loadInterviewBank(supabase);
      setGeneralMap(gr.data);
      const cats =
        gr.categories.length > 0
          ? gr.categories
          : Object.keys(gr.data);
      setCategories(cats);
      setActiveCategory((prev) =>
        cats.includes(prev) ? prev : cats[0] ?? prev
      );
      setEntries(ib.data);
      setDataReady(true);
    })();
  }, []);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedEntries = [...entries].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const handleSubmit = async () => {
    if (!form.company || !form.question) return;
    const entry = { ...form };
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      const { error } = await insertInterviewBankRow(
        supabase,
        entry,
        user?.id
      );
      if (error) return;
    }
    setEntries((prev) => [...prev, entry]);
    setForm({
      company: '',
      role: '',
      round: 'First Round',
      type: 'Behavioral',
      question: '',
      tips: '',
      submitted_by: '',
      date: new Date().toISOString().split('T')[0],
    });
    setShowModal(false);
  };

  const resources =
    generalMap[activeCategory as keyof typeof generalMap] ?? [];

  const tdStyle: React.CSSProperties = {
    fontFamily: 'var(--sans, "Inter", sans-serif)',
    fontSize: 13,
    color: '#1A1A1A',
    padding: '12px 16px',
    borderBottom: '1px solid #E8E4DC',
    verticalAlign: 'top',
  };

  return (
    <ProtectedRoute>
      <div style={{ padding: '48px 24px 64px', maxWidth: 1080, margin: '0 auto' }}>
        {!dataReady && (
          <p
            style={{
              fontFamily: 'var(--sans, "Inter", sans-serif)',
              fontSize: '14px',
              color: '#555555',
              padding: '40px 0',
              textAlign: 'center',
            }}
          >
            Loading resources…
          </p>
        )}
        {dataReady && (
          <>
        <Reveal>
          <h1
            style={{
              fontFamily: 'var(--sans, "Inter", sans-serif)',
              fontSize: 28,
              fontWeight: 600,
              color: '#1A1A1A',
              marginBottom: 28,
            }}
          >
            Resources
          </h1>
        </Reveal>

        {/* Category Tabs */}
        <Reveal delay={1}>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #E8E4DC', marginBottom: 32 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  fontFamily: 'var(--sans, "Inter", sans-serif)',
                  fontSize: 14,
                  fontWeight: activeCategory === cat ? 600 : 400,
                  padding: '10px 20px',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeCategory === cat ? '2px solid #5B4CD4' : '2px solid transparent',
                  color: activeCategory === cat ? '#1A1A1A' : '#555555',
                  cursor: 'pointer',
                  transition: 'color 0.15s, border-color 0.15s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Resource Cards */}
        <Reveal delay={2}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 48 }}>
            {resources.map((res, i) => (
              <div
                key={i}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8E4DC',
                  borderRadius: '14px',
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: 'fit-content',
                    fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#3D2FA0',
                    background: '#ECEAFC',
                    borderRadius: '6px',
                    padding: '3px 8px',
                  }}
                >
                  {res.type}
                </span>
                <h3 style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 15, fontWeight: 600, color: '#1A1A1A', margin: 0 }}>
                  {res.title}
                </h3>
                <p style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 14, color: '#555555', lineHeight: 1.5, flex: 1, margin: 0 }}>
                  {res.description}
                </p>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    marginTop: 4,
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#5B4CD4',
                    textDecoration: 'none',
                  }}
                >
                  Open &rarr;
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Interview Bank (shown when Interview Prep is active) */}
        {activeCategory === 'Interview Prep' && (
          <Reveal>
            <div style={{ marginBottom: 48 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                <h2 style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 22, fontWeight: 600, color: '#1A1A1A', margin: 0 }}>
                  2026 Interview Bank
                </h2>
                <span
                  style={{
                    display: 'inline-block',
                    fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#E8734A',
                    background: '#FDF0EB',
                    borderRadius: '6px',
                    padding: '3px 10px',
                  }}
                >
                  Community Updated
                </span>
                <div style={{ flex: 1 }} />
                <button
                  onClick={() => setShowModal(true)}
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '14px',
                    fontWeight: 500,
                    padding: '10px 20px',
                    background: '#5B4CD4',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#7C6FE4')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#5B4CD4')}
                >
                  + Add Entry
                </button>
              </div>

              <div style={{ overflowX: 'auto', background: '#FFFFFF', border: '1px solid #E8E4DC', borderRadius: '14px', boxShadow: '0 1px 4px rgba(0,0,0,0.03)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
                  <thead>
                    <tr style={{ background: '#F5F3EF' }}>
                      {(
                        [
                          ['company', 'Company'],
                          ['role', 'Role'],
                          ['round', 'Round'],
                          ['type', 'Type'],
                          ['question', 'Question'],
                          ['tips', 'Tips'],
                          ['submitted_by', 'Submitted By'],
                          ['date', 'Date'],
                        ] as [SortKey, string][]
                      ).map(([key, label]) => (
                        <th
                          key={key}
                          onClick={() => handleSort(key)}
                          style={{
                            fontFamily: 'var(--sans, "Inter", sans-serif)',
                            fontSize: 12,
                            fontWeight: 600,
                            textTransform: 'uppercase' as const,
                            letterSpacing: '0.06em',
                            color: sortKey === key ? '#5B4CD4' : '#999891',
                            padding: '12px 16px',
                            textAlign: 'left',
                            borderBottom: '1px solid #E8E4DC',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            userSelect: 'none',
                          }}
                        >
                          {label} {sortKey === key ? (sortDir === 'asc' ? '\u2191' : '\u2193') : ''}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sortedEntries.map((entry, i) => (
                      <tr key={i}>
                        <td style={{ ...tdStyle, fontWeight: 500 }}>{entry.company}</td>
                        <td style={tdStyle}>{entry.role}</td>
                        <td style={tdStyle}>{entry.round}</td>
                        <td style={tdStyle}>
                          <span
                            style={{
                              fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                              fontSize: 10,
                              fontWeight: 500,
                              letterSpacing: '0.08em',
                              textTransform: 'uppercase',
                              color: '#3D2FA0',
                              background: '#ECEAFC',
                              padding: '2px 8px',
                              whiteSpace: 'nowrap',
                              borderRadius: '6px',
                            }}
                          >
                            {entry.type}
                          </span>
                        </td>
                        <td style={{ ...tdStyle, maxWidth: 240, lineHeight: 1.4 }}>{entry.question}</td>
                        <td style={{ ...tdStyle, maxWidth: 200, lineHeight: 1.4 }}>{entry.tips}</td>
                        <td style={tdStyle}>{entry.submitted_by}</td>
                        <td style={{ ...tdStyle, whiteSpace: 'nowrap' }}>{entry.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        )}

        {/* Add Entry Modal */}
        {showModal && (
          <div
            onClick={() => setShowModal(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.3)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '24px',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E8E4DC',
                borderRadius: '16px',
                padding: '36px',
                width: '100%',
                maxWidth: '520px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 20, fontWeight: 600, color: '#1A1A1A', margin: 0 }}>
                  Add Interview Entry
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  style={{ background: 'none', border: 'none', fontSize: 20, color: '#999891', cursor: 'pointer' }}
                >
                  &times;
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Company</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="e.g. Google"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Role</label>
                  <input
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. APM Intern"
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={labelStyle}>Round</label>
                    <select value={form.round} onChange={(e) => setForm({ ...form, round: e.target.value })} style={selectStyle}>
                      {roundOptions.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Type</label>
                    <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as InterviewEntry['type'] })} style={selectStyle}>
                      {typeOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Question</label>
                  <textarea
                    rows={3}
                    value={form.question}
                    onChange={(e) => setForm({ ...form, question: e.target.value })}
                    placeholder="What was the interview question?"
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Tips</label>
                  <textarea
                    rows={2}
                    value={form.tips}
                    onChange={(e) => setForm({ ...form, tips: e.target.value })}
                    placeholder="Any advice for future candidates?"
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={labelStyle}>Submitted By</label>
                    <input
                      value={form.submitted_by}
                      onChange={(e) => setForm({ ...form, submitted_by: e.target.value })}
                      placeholder="Your name or Anonymous"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button
                    onClick={handleSubmit}
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: '14px',
                      fontWeight: 500,
                      padding: '10px 24px',
                      background: '#5B4CD4',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      cursor: 'pointer',
                    }}
                  >
                    Submit
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: '14px',
                      fontWeight: 500,
                      padding: '10px 24px',
                      background: 'transparent',
                      color: '#1A1A1A',
                      border: '1px solid #E8E4DC',
                      borderRadius: '10px',
                      cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
