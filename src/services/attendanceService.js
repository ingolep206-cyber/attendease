import { supabase } from './supabase';

export async function getAppData() {
  const [{ data: subjects, error: se }, { data: attendance, error: ae }] = await Promise.all([
    supabase.from('subjects').select('*').order('created_at', { ascending: true }),
    supabase.from('attendance').select('*, subjects(subject_name, subject_code)').order('attendance_date', { ascending: false })
  ]);
  if (se) throw se; if (ae) throw ae;
  return { subjects: subjects || [], attendance: attendance || [] };
}
export async function saveSubject(subject, userId) {
  const payload = { ...subject, user_id: userId };
  const query = subject.id
    ? supabase.from('subjects').update(payload).eq('id', subject.id).select().single()
    : supabase.from('subjects').insert(payload).select().single();
  const { data, error } = await query; if (error) throw error; return data;
}
export async function removeSubject(id) {
  const { error } = await supabase.from('subjects').delete().eq('id', id); if (error) throw error;
}
export async function saveAttendance(record, userId) {
  const payload = { ...record, user_id: userId };
  const { data, error } = await supabase.from('attendance').upsert(payload, { onConflict: 'subject_id,attendance_date,session_number' }).select().single();
  if (error) throw error; return data;
}
export async function removeAttendance(id) {
  const { error } = await supabase.from('attendance').delete().eq('id', id); if (error) throw error;
}