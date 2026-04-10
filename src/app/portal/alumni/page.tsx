'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import ProtectedRoute from '@/components/ProtectedRoute';
import { alumniData, type Alumni } from '@/data/portal';
import { normalizeLinkedInUrl } from '@/lib/pm-site';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  loadAlumni,
  insertAlumniRow,
  uniqueCompaniesFromAlumni,
} from '@/lib/portal-api';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function AlumniPage() {
  const [alumniList, setAlumniList] = useState<Alumni[]>([]);
  const [dataReady, setDataReady] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCompanies, setActiveCompanies] = useState<string[]>([]);
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '',
    company: '',
    role: '',
    graduation_year: '',
    cohort: '',
    email: '',
    phone: '',
    linkedin_url: '',
  });

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      queueMicrotask(() => {
        setAlumniList(alumniData);
        setDataReady(true);
      });
      return;
    }
    loadAlumni(supabase).then(({ data }) => {
      setAlumniList(data);
      setDataReady(true);
    });
  }, []);

  const companyFilters = uniqueCompaniesFromAlumni(alumniList);

  const toggleCompany = (company: string) => {
    if (company === 'All') {
      setActiveCompanies([]);
      return;
    }
    setActiveCompanies((prev) =>
      prev.includes(company)
        ? prev.filter((c) => c !== company)
        : [...prev, company]
    );
  };

  const filtered = alumniList.filter((a) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.company.toLowerCase().includes(q) ||
      String(a.graduation_year).includes(q);
    const matchesCompany =
      activeCompanies.length === 0 || activeCompanies.includes(a.company);
    return matchesSearch && matchesCompany;
  });

  const grouped = filtered.reduce<Record<string, Alumni[]>>((acc, a) => {
    if (!acc[a.company]) acc[a.company] = [];
    acc[a.company].push(a);
    return acc;
  }, {});

  const sortedCompanies = Object.keys(grouped).sort();

  return (
    <ProtectedRoute>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 24px 80px' }}>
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
            Loading directory…
          </p>
        )}
        {dataReady && (
          <>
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
            Alumni Network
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
            Alumni Network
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
            Connect with Product Motion alumni across the industry.
          </p>
        </Reveal>

        {/* Add yourself + Search */}
        <Reveal delay={1}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <button
              onClick={() => setShowAddForm(true)}
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '13px',
                fontWeight: 500,
                padding: '10px 20px',
                background: 'transparent',
                color: '#1A1A1A',
                border: '1px solid #E8E4DC',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'border-color 0.2s',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#5B4CD4')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E8E4DC')}
            >
              + Add yourself
            </button>
            <input
              type="text"
              placeholder="Search by name, company, or year..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                boxSizing: 'border-box',
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '14px',
                padding: '10px 14px',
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
        </Reveal>

        {/* Filter Chips */}
        <Reveal delay={2}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
            <button
              onClick={() => toggleCompany('All')}
              style={{
                fontFamily: 'var(--sans, "Inter", sans-serif)',
                fontSize: '13px',
                fontWeight: 500,
                padding: '6px 16px',
                border: '1px solid',
                borderColor: activeCompanies.length === 0 ? '#5B4CD4' : '#E8E4DC',
                background: activeCompanies.length === 0 ? '#5B4CD4' : '#FFFFFF',
                color: activeCompanies.length === 0 ? '#FFFFFF' : '#555555',
                cursor: 'pointer',
                borderRadius: '8px',
                transition: 'all 0.15s',
              }}
            >
              All
            </button>
            {companyFilters.map((company) => {
              const isActive = activeCompanies.includes(company);
              return (
                <button
                  key={company}
                  onClick={() => toggleCompany(company)}
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '13px',
                    fontWeight: 500,
                    padding: '6px 16px',
                    border: '1px solid',
                    borderColor: isActive ? '#5B4CD4' : '#E8E4DC',
                    background: isActive ? '#5B4CD4' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#555555',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    transition: 'all 0.15s',
                  }}
                >
                  {company}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Alumni Groups */}
        {sortedCompanies.length === 0 && (
          <p style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: '14px', color: '#555555', padding: '40px 0', textAlign: 'center' }}>
            No alumni match your search.
          </p>
        )}

        {sortedCompanies.map((company) => {
          const members = grouped[company];
          return (
            <Reveal key={company}>
              <div style={{ marginBottom: 32 }}>
                <div
                  style={{
                    fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#5B4CD4',
                    marginBottom: 12,
                  }}
                >
                  {company} ({members.length})
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 12,
                  }}
                >
                  {members.map((alumni) => (
                    <button
                      key={alumni.email}
                      onClick={() => setSelectedAlumni(alumni)}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid #E8E4DC',
                        borderRadius: '12px',
                        padding: '20px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        display: 'flex',
                        gap: 14,
                        alignItems: 'flex-start',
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
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: '#ECEAFC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          overflow: 'hidden',
                        }}
                      >
                        {alumni.photo_url ? (
                          <Image
                            src={alumni.photo_url}
                            alt=""
                            width={40}
                            height={40}
                            style={{ objectFit: 'cover', width: 40, height: 40 }}
                          />
                        ) : (
                          <span
                            style={{
                              fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                              fontSize: 13,
                              fontWeight: 600,
                              color: '#3D2FA0',
                            }}
                          >
                            {getInitials(alumni.name)}
                          </span>
                        )}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: 'var(--sans, "Inter", sans-serif)',
                            fontSize: 15,
                            fontWeight: 600,
                            color: '#1A1A1A',
                            lineHeight: 1.3,
                          }}
                        >
                          {alumni.name}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--sans, "Inter", sans-serif)',
                            fontSize: 14,
                            color: '#555555',
                            marginTop: 3,
                          }}
                        >
                          {alumni.role}
                        </div>
                        <span
                          style={{
                            display: 'inline-block',
                            marginTop: 6,
                            fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                            fontSize: 11,
                            fontWeight: 500,
                            color: '#3D2FA0',
                            background: '#ECEAFC',
                            borderRadius: '6px',
                            padding: '2px 8px',
                          }}
                        >
                          Class of {alumni.graduation_year}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}

        {/* Alumni Detail Modal */}
        {selectedAlumni && (
          <div
            onClick={() => setSelectedAlumni(null)}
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
                maxWidth: '480px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setSelectedAlumni(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 20,
                    color: '#999891',
                    cursor: 'pointer',
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                  }}
                >
                  &times;
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: 16,
                  alignItems: 'center',
                  marginBottom: 28,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: '#ECEAFC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    overflow: 'hidden',
                  }}
                >
                  {selectedAlumni.photo_url ? (
                    <Image
                      src={selectedAlumni.photo_url}
                      alt=""
                      width={56}
                      height={56}
                      style={{ objectFit: 'cover', width: 56, height: 56 }}
                    />
                  ) : (
                    <span
                      style={{
                        fontFamily: 'var(--mono, "JetBrains Mono", monospace)',
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#3D2FA0',
                      }}
                    >
                      {getInitials(selectedAlumni.name)}
                    </span>
                  )}
                </div>
                <div>
                  <h2
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#1A1A1A',
                      lineHeight: 1.3,
                      margin: 0,
                    }}
                  >
                    {selectedAlumni.name}
                  </h2>
                  <div
                    style={{
                      fontFamily: 'var(--sans, "Inter", sans-serif)',
                      fontSize: 14,
                      color: '#555555',
                      marginTop: 4,
                    }}
                  >
                    {selectedAlumni.role} @ {selectedAlumni.company}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px 24px',
                  marginBottom: 24,
                }}
              >
                {[
                  { label: 'Graduation Year', value: String(selectedAlumni.graduation_year) },
                  { label: 'Cohort', value: selectedAlumni.cohort },
                ].map((item) => (
                  <div key={item.label}>
                    <div style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 12, fontWeight: 500, color: '#999891', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 4 }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 14, color: '#1A1A1A' }}>
                      {item.value}
                    </div>
                  </div>
                ))}
                <div>
                  <div style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 12, fontWeight: 500, color: '#999891', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 4 }}>
                    Email
                  </div>
                  <a
                    href={`mailto:${selectedAlumni.email}`}
                    style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 14, color: '#5B4CD4', textDecoration: 'none' }}
                  >
                    {selectedAlumni.email}
                  </a>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 12, fontWeight: 500, color: '#999891', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 4 }}>
                    Phone
                  </div>
                  <span style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 14, color: '#1A1A1A' }}>
                    {selectedAlumni.phone}
                  </span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #E8E4DC', marginBottom: 20 }} />

              {normalizeLinkedInUrl(selectedAlumni.linkedin_url) !== '#' && (
                <a
                  href={normalizeLinkedInUrl(selectedAlumni.linkedin_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    textDecoration: 'none',
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: '14px',
                    fontWeight: 500,
                    padding: '10px 24px',
                    background: '#5B4CD4',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                >
                  View LinkedIn &rarr;
                </a>
              )}
            </div>
          </div>
        )}

        {/* Add Yourself Modal */}
        {showAddForm && (
          <div
            onClick={() => setShowAddForm(false)}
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
                maxWidth: '480px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 24,
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--sans, "Inter", sans-serif)',
                    fontSize: 20,
                    fontWeight: 600,
                    color: '#1A1A1A',
                    margin: 0,
                  }}
                >
                  Add Yourself to the Directory
                </h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 20,
                    color: '#999891',
                    cursor: 'pointer',
                  }}
                >
                  &times;
                </button>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const year = parseInt(addForm.graduation_year, 10);
                  const row: Alumni = {
                    name: addForm.name.trim(),
                    company: addForm.company.trim(),
                    role: addForm.role.trim(),
                    graduation_year: Number.isFinite(year) ? year : new Date().getFullYear(),
                    email: addForm.email.trim(),
                    phone: addForm.phone.trim(),
                    linkedin_url: addForm.linkedin_url.trim(),
                    cohort: addForm.cohort.trim(),
                  };
                  if (!row.name || !row.company || !row.email) return;

                  const supabase = getSupabaseBrowserClient();
                  if (!supabase) {
                    setAlumniList((prev) => [...prev, row]);
                    setShowAddForm(false);
                    setAddForm({
                      name: '',
                      company: '',
                      role: '',
                      graduation_year: '',
                      cohort: '',
                      email: '',
                      phone: '',
                      linkedin_url: '',
                    });
                    return;
                  }

                  const { error } = await insertAlumniRow(supabase, row);
                  if (!error) {
                    setAlumniList((prev) => [...prev, row]);
                    setShowAddForm(false);
                    setAddForm({
                      name: '',
                      company: '',
                      role: '',
                      graduation_year: '',
                      cohort: '',
                      email: '',
                      phone: '',
                      linkedin_url: '',
                    });
                  }
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                {[
                  {
                    label: 'Full Name',
                    placeholder: 'Jane Doe',
                    type: 'text' as const,
                    key: 'name' as const,
                  },
                  {
                    label: 'Company',
                    placeholder: 'Google',
                    type: 'text' as const,
                    key: 'company' as const,
                  },
                  {
                    label: 'Role',
                    placeholder: 'Associate Product Manager',
                    type: 'text' as const,
                    key: 'role' as const,
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 13, fontWeight: 500, color: '#555555', display: 'block', marginBottom: 6 }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={addForm[field.key]}
                      onChange={(e) =>
                        setAddForm((f) => ({ ...f, [field.key]: e.target.value }))
                      }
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
                      }}
                    />
                  </div>
                ))}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 13, fontWeight: 500, color: '#555555', display: 'block', marginBottom: 6 }}>
                      Graduation Year
                    </label>
                    <input
                      type="text"
                      placeholder="2025"
                      value={addForm.graduation_year}
                      onChange={(e) =>
                        setAddForm((f) => ({ ...f, graduation_year: e.target.value }))
                      }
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
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 13, fontWeight: 500, color: '#555555', display: 'block', marginBottom: 6 }}>
                      Cohort
                    </label>
                    <input
                      type="text"
                      placeholder="Fall 2024"
                      value={addForm.cohort}
                      onChange={(e) =>
                        setAddForm((f) => ({ ...f, cohort: e.target.value }))
                      }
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
                      }}
                    />
                  </div>
                </div>
                {[
                  {
                    label: 'Email',
                    placeholder: 'you@umich.edu',
                    type: 'email' as const,
                    key: 'email' as const,
                  },
                  {
                    label: 'Phone',
                    placeholder: '(734) 555-0000',
                    type: 'tel' as const,
                    key: 'phone' as const,
                  },
                  {
                    label: 'LinkedIn URL',
                    placeholder: 'https://linkedin.com/in/you',
                    type: 'url' as const,
                    key: 'linkedin_url' as const,
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label style={{ fontFamily: 'var(--sans, "Inter", sans-serif)', fontSize: 13, fontWeight: 500, color: '#555555', display: 'block', marginBottom: 6 }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={addForm[field.key]}
                      onChange={(e) =>
                        setAddForm((f) => ({ ...f, [field.key]: e.target.value }))
                      }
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
                      }}
                    />
                  </div>
                ))}

                <div style={{ marginTop: 8 }}>
                  <button
                    type="submit"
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
                </div>
              </form>
            </div>
          </div>
        )}
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
