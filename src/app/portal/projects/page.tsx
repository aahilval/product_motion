'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/components/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { projectsData, cohortOptions, tagOptions, type Project } from '@/data/portal';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  loadApprovedProjects,
  loadMyPendingProjects,
  insertProjectWithTags,
} from '@/lib/portal-api';

const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'var(--sans, "Inter", sans-serif)',
  fontSize: '14px',
  padding: '11px 14px',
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

const pageWrap: React.CSSProperties = {
  maxWidth: 1080,
  margin: '0 auto',
  padding: '48px 24px 96px',
};

export default function ProjectShowcasePage() {
  const { user } = useAuth();

  const [approved, setApproved] = useState<Project[]>(projectsData);
  const [pending, setPending] = useState<Project[]>([]);
  const [demoPending, setDemoPending] = useState<Project[]>([]);
  const [projectsReady, setProjectsReady] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCohort, setSelectedCohort] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [submitNote, setSubmitNote] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formName, setFormName] = useState('');
  const [formCohort, setFormCohort] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formTags, setFormTags] = useState<string[]>([]);
  const [formCoverUrl, setFormCoverUrl] = useState('');
  const [formLink, setFormLink] = useState('');

  const refreshProjects = useCallback(async () => {
    if (!user) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      queueMicrotask(() => {
        setApproved(projectsData);
        setPending([]);
        setProjectsReady(true);
      });
      return;
    }
    // Sequential loads avoid concurrent GoTrue auth-token lock contention
    // (parallel requests can trigger "stole it" / AbortError in dev).
    const a = await loadApprovedProjects(supabase);
    const p = await loadMyPendingProjects(supabase, user.id);
    setApproved(a.data);
    setPending(p.data);
    setProjectsReady(true);
  }, [user]);

  useEffect(() => {
    queueMicrotask(() => {
      void refreshProjects();
    });
  }, [refreshProjects]);

  const toggleFilterTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleFormTag = (tag: string) => {
    setFormTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredApproved = approved.filter((p) => {
    const matchesCohort = !selectedCohort || p.cohort === selectedCohort;
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((t) => p.tags.includes(t));
    return matchesCohort && matchesTags;
  });

  const resetForm = () => {
    setFormTitle('');
    setFormName('');
    setFormCohort('');
    setFormDescription('');
    setFormTags([]);
    setFormCoverUrl('');
    setFormLink('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formName || !formLink || !user) return;

    const newProject: Project = {
      title: formTitle,
      member_name: formName,
      cohort: formCohort || 'Fall 2025',
      description: formDescription,
      tags: formTags,
      cover_image_url: formCoverUrl,
      link: formLink,
      date_added: new Date().toISOString().split('T')[0],
      approval_status: 'pending',
    };

    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      const { error } = await insertProjectWithTags(supabase, newProject, user.id);
      if (error) {
        setSubmitNote(`Could not submit: ${error.message}`);
        return;
      }
      await refreshProjects();
      setSubmitNote(
        'Submitted for review. It will appear in the gallery after an officer approves it.'
      );
    } else {
      setDemoPending((prev) => [
        { ...newProject, id: `local-${Date.now()}` },
        ...prev,
      ]);
      setSubmitNote(
        'Saved locally (demo mode). Connect Supabase to use real approvals.'
      );
    }

    resetForm();
    setShowModal(false);
  };

  const pendingList = getSupabaseBrowserClient() ? pending : demoPending;
  const emptyApproved = approved.length === 0;
  const noFilterMatch =
    !emptyApproved && filteredApproved.length === 0 && selectedTags.length + (selectedCohort ? 1 : 0) > 0;

  return (
    <ProtectedRoute>
      <div style={pageWrap}>
        {!projectsReady && (
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 14,
              color: '#555555',
              textAlign: 'center',
              padding: '40px 0',
            }}
          >
            Loading projects…
          </p>
        )}

        {projectsReady && (
          <>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 11,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#5B4CD4',
                marginBottom: 12,
              }}
            >
              Member showcase
            </div>
            <h1
              style={{
                fontFamily: 'var(--sans)',
                fontSize: 28,
                fontWeight: 600,
                color: '#1A1A1A',
                marginBottom: 8,
              }}
            >
              Project gallery
            </h1>
            <p
              style={{
                fontFamily: 'var(--sans)',
                fontSize: 15,
                color: '#555555',
                marginBottom: 20,
                lineHeight: 1.5,
                maxWidth: 560,
              }}
            >
              Approved work from the community. Submit yours — it goes to the team
              first, then shows up here after approval.
            </p>

            {submitNote && (
              <div
                style={{
                  marginBottom: 20,
                  padding: '14px 18px',
                  background: '#F0EDFF',
                  border: '1px solid #D4CCF5',
                  borderRadius: 12,
                  fontFamily: 'var(--sans)',
                  fontSize: 14,
                  color: '#3D2FA0',
                  lineHeight: 1.45,
                }}
              >
                {submitNote}
                <button
                  type="button"
                  onClick={() => setSubmitNote(null)}
                  style={{
                    marginLeft: 12,
                    background: 'none',
                    border: 'none',
                    color: '#5B4CD4',
                    cursor: 'pointer',
                    fontSize: 13,
                    textDecoration: 'underline',
                  }}
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Pending (your submissions) */}
            {pendingList.length > 0 && (
              <div style={{ marginBottom: 36 }}>
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#E8734A',
                    marginBottom: 12,
                  }}
                >
                  Awaiting approval ({pendingList.length})
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  {pendingList.map((p) => (
                    <div
                      key={p.id ?? p.title + p.date_added}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 12,
                        padding: '16px 18px',
                        background: '#FFFDF8',
                        border: '1px solid #F0E6D8',
                        borderRadius: 12,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--sans)',
                            fontWeight: 600,
                            fontSize: 15,
                            color: '#1A1A1A',
                          }}
                        >
                          {p.title}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--sans)',
                            fontSize: 13,
                            color: '#555555',
                            marginTop: 4,
                          }}
                        >
                          {p.member_name}
                          {p.cohort ? ` · ${p.cohort}` : ''}
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--mono)',
                          fontSize: 10,
                          fontWeight: 500,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: '#C45A2C',
                          background: '#FDF0EB',
                          padding: '6px 12px',
                          borderRadius: 8,
                        }}
                      >
                        Pending review
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Filters + CTA row */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 12,
                marginBottom: 24,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, flex: 1 }}>
                {tagOptions.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleFilterTag(tag)}
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 13,
                        fontWeight: 500,
                        padding: '6px 14px',
                        border: '1px solid',
                        borderColor: active ? '#5B4CD4' : '#E8E4DC',
                        background: active ? '#5B4CD4' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#555555',
                        cursor: 'pointer',
                        borderRadius: 8,
                      }}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              <select
                value={selectedCohort}
                onChange={(e) => setSelectedCohort(e.target.value)}
                style={{ ...selectStyle, width: 170 }}
              >
                <option value="">All cohorts</option>
                {cohortOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: 14,
                  fontWeight: 500,
                  padding: '10px 20px',
                  background: '#5B4CD4',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 10,
                  cursor: 'pointer',
                }}
              >
                Submit project
              </button>
            </div>

            {/* Approved grid */}
            {emptyApproved && (
              <div
                style={{
                  textAlign: 'center',
                  padding: '48px 24px',
                  border: '1px dashed #E8E4DC',
                  borderRadius: 16,
                  background: '#FFFFFF',
                  marginBottom: 24,
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#1A1A1A',
                    marginBottom: 8,
                  }}
                >
                  No approved projects yet.
                </p>
                <p
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    color: '#555555',
                    marginBottom: 16,
                    lineHeight: 1.5,
                  }}
                >
                  Be the first to submit — officers will review and publish here.
                </p>
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 14,
                    fontWeight: 500,
                    padding: '10px 22px',
                    background: '#FFFFFF',
                    color: '#5B4CD4',
                    border: '1px solid #5B4CD4',
                    borderRadius: 10,
                    cursor: 'pointer',
                  }}
                >
                  Add a project
                </button>
              </div>
            )}

            {!emptyApproved && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: 16,
                }}
              >
                {filteredApproved.map((project, i) => (
                  <article
                    key={project.id ?? `${project.title}-${i}`}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E8E4DC',
                      borderRadius: 14,
                      padding: 18,
                      display: 'flex',
                      flexDirection: 'column',
                      minHeight: 260,
                      boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                      transition: 'box-shadow 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#5B4CD4';
                      e.currentTarget.style.boxShadow =
                        '0 4px 16px rgba(91,76,212,0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#E8E4DC';
                      e.currentTarget.style.boxShadow =
                        '0 1px 4px rgba(0,0,0,0.04)';
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: 120,
                        background: '#F5F3EF',
                        borderRadius: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 14,
                        overflow: 'hidden',
                      }}
                    >
                      {project.cover_image_url ? (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            background: `url(${project.cover_image_url}) center/cover no-repeat`,
                          }}
                        />
                      ) : (
                        <span
                          style={{
                            fontFamily: 'var(--sans)',
                            fontSize: 36,
                            fontWeight: 600,
                            color: '#D4CCF5',
                          }}
                        >
                          {project.title.charAt(0)}
                        </span>
                      )}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 16,
                        fontWeight: 600,
                        color: '#1A1A1A',
                        margin: '0 0 6px',
                        lineHeight: 1.3,
                      }}
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 13,
                        color: '#555555',
                        margin: '0 0 10px',
                      }}
                    >
                      {project.member_name}
                      {project.cohort ? ` · ${project.cohort}` : ''}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                        marginBottom: 10,
                      }}
                    >
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontFamily: 'var(--mono)',
                            fontSize: 10,
                            fontWeight: 500,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '3px 8px',
                            borderRadius: 6,
                            color: '#3D2FA0',
                            background: '#ECEAFC',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 13,
                        color: '#555555',
                        lineHeight: 1.5,
                        flex: 1,
                        margin: 0,
                      }}
                    >
                      {project.description}
                    </p>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        marginTop: 12,
                        fontFamily: 'var(--sans)',
                        fontSize: 14,
                        fontWeight: 500,
                        color: '#5B4CD4',
                        textDecoration: 'none',
                      }}
                    >
                      View project →
                    </a>
                  </article>
                ))}
              </div>
            )}

            {noFilterMatch && (
              <p
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: 14,
                  color: '#555555',
                  textAlign: 'center',
                  padding: '32px 0',
                }}
              >
                No projects match these filters.
              </p>
            )}

            {showModal && (
              <div
                onClick={() => setShowModal(false)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: 'rgba(0,0,0,0.35)',
                  backdropFilter: 'blur(4px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000,
                  padding: 24,
                }}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E8E4DC',
                    borderRadius: 16,
                    padding: 32,
                    width: '100%',
                    maxWidth: 500,
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 20,
                    }}
                  >
                    <h2
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 20,
                        fontWeight: 600,
                        color: '#1A1A1A',
                        margin: 0,
                      }}
                    >
                      Submit a project
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      style={{
                        background: 'none',
                        border: 'none',
                        fontSize: 22,
                        color: '#999891',
                        cursor: 'pointer',
                      }}
                    >
                      ×
                    </button>
                  </div>
                  <p
                    style={{
                      fontFamily: 'var(--sans)',
                      fontSize: 13,
                      color: '#555555',
                      marginBottom: 20,
                      lineHeight: 1.5,
                    }}
                  >
                    Submissions are reviewed by the team. You’ll see yours under
                    “Awaiting approval” until it’s published.
                  </p>
                  <form
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                  >
                    <div>
                      <label style={labelMuted}>Project title *</label>
                      <input
                        type="text"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        required
                        placeholder="e.g. Dining app redesign"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelMuted}>Your name *</label>
                      <input
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        required
                        placeholder="As it should appear on the card"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelMuted}>Cohort</label>
                      <select
                        value={formCohort}
                        onChange={(e) => setFormCohort(e.target.value)}
                        style={selectStyle}
                      >
                        <option value="">Select cohort</option>
                        {cohortOptions.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={labelMuted}>Description</label>
                      <textarea
                        value={formDescription}
                        onChange={(e) => {
                          if (e.target.value.length <= 300) {
                            setFormDescription(e.target.value);
                          }
                        }}
                        rows={3}
                        placeholder="What did you build and why does it matter?"
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--mono)',
                          fontSize: 11,
                          color: '#999891',
                          display: 'block',
                          textAlign: 'right',
                          marginTop: 4,
                        }}
                      >
                        {formDescription.length}/300
                      </span>
                    </div>
                    <div>
                      <label style={labelMuted}>Tags</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {tagOptions.map((tag) => {
                          const active = formTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleFormTag(tag)}
                              style={{
                                fontFamily: 'var(--sans)',
                                fontSize: 12,
                                padding: '6px 12px',
                                border: '1px solid',
                                borderColor: active ? '#5B4CD4' : '#E8E4DC',
                                background: active ? '#5B4CD4' : '#FFFFFF',
                                color: active ? '#FFFFFF' : '#555555',
                                cursor: 'pointer',
                                borderRadius: 8,
                              }}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <label style={labelMuted}>Cover image URL (optional)</label>
                      <input
                        type="url"
                        value={formCoverUrl}
                        onChange={(e) => setFormCoverUrl(e.target.value)}
                        placeholder="https://…"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelMuted}>Link to demo / repo / deck *</label>
                      <input
                        type="url"
                        value={formLink}
                        onChange={(e) => setFormLink(e.target.value)}
                        required
                        placeholder="https://…"
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                      <button
                        type="submit"
                        style={{
                          flex: 1,
                          fontFamily: 'var(--sans)',
                          fontSize: 14,
                          fontWeight: 500,
                          padding: '12px 20px',
                          background: '#5B4CD4',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: 10,
                          cursor: 'pointer',
                        }}
                      >
                        Submit for review
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetForm();
                          setShowModal(false);
                        }}
                        style={{
                          fontFamily: 'var(--sans)',
                          fontSize: 14,
                          padding: '12px 18px',
                          borderRadius: 10,
                          border: '1px solid #E8E4DC',
                          background: '#FFFFFF',
                          color: '#555555',
                          cursor: 'pointer',
                        }}
                      >
                        Cancel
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

const labelMuted: React.CSSProperties = {
  fontFamily: 'var(--sans)',
  fontSize: 13,
  fontWeight: 500,
  color: '#555555',
  display: 'block',
  marginBottom: 6,
};
