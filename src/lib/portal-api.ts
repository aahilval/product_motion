import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  Alumni,
  InterviewEntry,
  Mentor,
  MentorResource,
  Project,
} from '@/data/portal';
import {
  alumniData,
  generalResources as staticGeneralResources,
  interviewBankData,
  mentorsData,
  projectsData,
} from '@/data/portal';

export async function loadAlumni(
  supabase: SupabaseClient
): Promise<{ data: Alumni[]; error: Error | null }> {
  const { data, error } = await supabase
    .from('alumni')
    .select(
      'name, company, role, graduation_year, email, phone, linkedin_url, cohort, photo_url'
    )
    .order('company', { ascending: true })
    .order('name', { ascending: true });

  if (error) {
    return { data: alumniData, error: new Error(error.message) };
  }
  if (!data?.length) {
    return { data: alumniData, error: null };
  }
  return {
    data: data.map((row) => ({
      name: row.name,
      company: row.company,
      role: row.role,
      graduation_year: row.graduation_year,
      email: row.email,
      phone: row.phone ?? '',
      linkedin_url: row.linkedin_url ?? '',
      cohort: row.cohort ?? '',
      photo_url: row.photo_url ?? undefined,
    })),
    error: null,
  };
}

export async function insertAlumniRow(
  supabase: SupabaseClient,
  row: Alumni
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from('alumni').insert({
    name: row.name,
    company: row.company,
    role: row.role,
    graduation_year: row.graduation_year,
    email: row.email,
    phone: row.phone || null,
    linkedin_url: row.linkedin_url || null,
    cohort: row.cohort || null,
    photo_url: row.photo_url || null,
  });
  return { error: error ? new Error(error.message) : null };
}

export async function loadMentors(
  supabase: SupabaseClient
): Promise<{ data: Mentor[]; error: Error | null }> {
  const { data: mentors, error: mErr } = await supabase
    .from('mentors')
    .select('id, name, title, company, linkedin_url, sort_order')
    .order('sort_order', { ascending: true });

  if (mErr) {
    return { data: mentorsData, error: new Error(mErr.message) };
  }
  if (!mentors?.length) {
    return { data: mentorsData, error: null };
  }

  const ids = mentors.map((m) => m.id);
  const { data: resources, error: rErr } = await supabase
    .from('mentor_resources')
    .select('mentor_id, title, type, url, description, sort_order')
    .in('mentor_id', ids)
    .order('sort_order', { ascending: true });

  if (rErr) {
    return { data: mentorsData, error: new Error(rErr.message) };
  }

  const byMentor = new Map<string, MentorResource[]>();
  for (const r of resources ?? []) {
    const list = byMentor.get(r.mentor_id) ?? [];
    list.push({
      title: r.title,
      type: r.type as MentorResource['type'],
      url: r.url,
      description: r.description ?? '',
    });
    byMentor.set(r.mentor_id, list);
  }

  const result: Mentor[] = mentors.map((m) => ({
    name: m.name,
    title: m.title,
    company: m.company,
    linkedin_url: m.linkedin_url ?? '',
    resources: byMentor.get(m.id) ?? [],
  }));

  return { data: result, error: null };
}

export async function loadGeneralResourcesByCategory(
  supabase: SupabaseClient
): Promise<{
  data: typeof staticGeneralResources;
  categories: (keyof typeof staticGeneralResources)[];
  error: Error | null;
}> {
  const { data, error } = await supabase
    .from('general_resources')
    .select('category, title, type, url, description, sort_order')
    .order('category', { ascending: true })
    .order('sort_order', { ascending: true });

  if (error) {
    return {
      data: staticGeneralResources,
      categories: Object.keys(staticGeneralResources) as (keyof typeof staticGeneralResources)[],
      error: new Error(error.message),
    };
  }
  if (!data?.length) {
    return {
      data: staticGeneralResources,
      categories: Object.keys(staticGeneralResources) as (keyof typeof staticGeneralResources)[],
      error: null,
    };
  }

  const out: Record<string, { title: string; type: MentorResource['type']; url: string; description: string }[]> = {};
  const catOrder: string[] = [];
  for (const row of data) {
    if (!out[row.category]) {
      out[row.category] = [];
      catOrder.push(row.category);
    }
    out[row.category].push({
      title: row.title,
      type: row.type as MentorResource['type'],
      url: row.url,
      description: row.description ?? '',
    });
  }

  return {
    data: out as typeof staticGeneralResources,
    categories: catOrder as (keyof typeof staticGeneralResources)[],
    error: null,
  };
}

export async function loadInterviewBank(
  supabase: SupabaseClient
): Promise<{ data: InterviewEntry[]; error: Error | null }> {
  const { data, error } = await supabase
    .from('interview_bank_entries')
    .select(
      'company, role, round, type, question, tips, submitted_by, date'
    )
    .order('date', { ascending: false });

  if (error) {
    return { data: interviewBankData, error: new Error(error.message) };
  }
  if (!data?.length) {
    return { data: interviewBankData, error: null };
  }

  return {
    data: data.map((row) => ({
      company: row.company,
      role: row.role ?? '',
      round: row.round ?? '',
      type: row.type as InterviewEntry['type'],
      question: row.question,
      tips: row.tips ?? '',
      submitted_by: row.submitted_by ?? '',
      date: row.date ?? '',
    })),
    error: null,
  };
}

export async function insertInterviewBankRow(
  supabase: SupabaseClient,
  entry: InterviewEntry,
  userId: string | undefined
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from('interview_bank_entries').insert({
    company: entry.company,
    role: entry.role || null,
    round: entry.round || null,
    type: entry.type,
    question: entry.question,
    tips: entry.tips || null,
    submitted_by: entry.submitted_by || null,
    date: entry.date,
    created_by: userId ?? null,
  });
  return { error: error ? new Error(error.message) : null };
}

function mapProjectRows(
  projects: {
    id: string;
    title: string;
    member_name: string;
    cohort: string | null;
    description: string | null;
    cover_image_url: string | null;
    link: string;
    date_added: string | null;
    approval_status?: string | null;
  }[],
  tags: { project_id: string; tag: string }[]
): Project[] {
  const tagsByProject = new Map<string, string[]>();
  for (const row of tags) {
    const list = tagsByProject.get(row.project_id) ?? [];
    list.push(row.tag);
    tagsByProject.set(row.project_id, list);
  }

  return projects.map((p) => ({
    id: p.id,
    title: p.title,
    member_name: p.member_name,
    cohort: p.cohort ?? '',
    description: p.description ?? '',
    tags: tagsByProject.get(p.id) ?? [],
    cover_image_url: p.cover_image_url ?? '',
    link: p.link,
    date_added: p.date_added ?? '',
    approval_status: (p.approval_status as Project['approval_status']) ?? 'approved',
  }));
}

/** Approved projects shown in the member showcase. */
export async function loadApprovedProjects(
  supabase: SupabaseClient
): Promise<{ data: Project[]; error: Error | null }> {
  const { data: projects, error: pErr } = await supabase
    .from('projects')
    .select(
      'id, title, member_name, cohort, description, cover_image_url, link, date_added, approval_status'
    )
    .eq('approval_status', 'approved')
    .order('date_added', { ascending: false });

  if (pErr) {
    return { data: projectsData, error: new Error(pErr.message) };
  }
  if (!projects?.length) {
    return { data: projectsData, error: null };
  }

  const ids = projects.map((p) => p.id);
  const { data: tags, error: tErr } = await supabase
    .from('project_tags')
    .select('project_id, tag')
    .in('project_id', ids);

  if (tErr) {
    return { data: projectsData, error: new Error(tErr.message) };
  }

  return {
    data: mapProjectRows(projects, tags ?? []),
    error: null,
  };
}

/** Current member’s submissions waiting for approval. */
export async function loadMyPendingProjects(
  supabase: SupabaseClient,
  userId: string
): Promise<{ data: Project[]; error: Error | null }> {
  const { data: projects, error: pErr } = await supabase
    .from('projects')
    .select(
      'id, title, member_name, cohort, description, cover_image_url, link, date_added, approval_status'
    )
    .eq('approval_status', 'pending')
    .eq('created_by', userId)
    .order('date_added', { ascending: false });

  if (pErr) {
    return { data: [], error: new Error(pErr.message) };
  }
  if (!projects?.length) {
    return { data: [], error: null };
  }

  const ids = projects.map((p) => p.id);
  const { data: tags, error: tErr } = await supabase
    .from('project_tags')
    .select('project_id, tag')
    .in('project_id', ids);

  if (tErr) {
    return { data: [], error: new Error(tErr.message) };
  }

  return {
    data: mapProjectRows(projects, tags ?? []).map((p) => ({
      ...p,
      approval_status: 'pending' as const,
    })),
    error: null,
  };
}

/** @deprecated Use loadApprovedProjects */
export async function loadProjects(
  supabase: SupabaseClient
): Promise<{ data: Project[]; error: Error | null }> {
  return loadApprovedProjects(supabase);
}

export async function insertProjectWithTags(
  supabase: SupabaseClient,
  project: Project,
  userId: string | undefined
): Promise<{ error: Error | null }> {
  const { data: inserted, error: pErr } = await supabase
    .from('projects')
    .insert({
      title: project.title,
      member_name: project.member_name,
      cohort: project.cohort || null,
      description: project.description || null,
      cover_image_url: project.cover_image_url || null,
      link: project.link,
      date_added: project.date_added,
      created_by: userId ?? null,
      approval_status: 'pending' as const,
    })
    .select('id')
    .single();

  if (pErr || !inserted) {
    return { error: new Error(pErr?.message ?? 'Insert failed') };
  }

  if (project.tags.length > 0) {
    const { error: tErr } = await supabase.from('project_tags').insert(
      project.tags.map((tag) => ({
        project_id: inserted.id,
        tag,
      }))
    );
    if (tErr) {
      return { error: new Error(tErr.message) };
    }
  }

  return { error: null };
}

export function uniqueCompaniesFromAlumni(alumni: Alumni[]): string[] {
  const set = new Set(alumni.map((a) => a.company));
  return Array.from(set).sort();
}
