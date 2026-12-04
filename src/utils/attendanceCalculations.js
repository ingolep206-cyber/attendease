export const clampPercent = value => Math.max(0, Math.min(100, Number(value) || 0));
export function getStats(records = []) {
  const conducted = records.filter(r => r.status !== 'cancelled');
  const attended = conducted.filter(r => r.status === 'present').length;
  return { attended, total: conducted.length, percentage: conducted.length ? attended / conducted.length * 100 : 0 };
}
export function classesNeeded(attended, total, requiredPercent) {
  const p = clampPercent(requiredPercent) / 100;
  if (total < 0 || attended < 0 || attended > total) return 0;
  if (p === 0 || (total > 0 && attended / total >= p)) return 0;
  if (p === 1) return total === attended ? 0 : Infinity;
  return Math.max(0, Math.ceil((p * total - attended) / (1 - p) - 1e-10));
}
export function classesCanMiss(attended, total, requiredPercent) {
  const p = clampPercent(requiredPercent) / 100;
  if (total < 0 || attended < 0 || attended > total) return 0;
  if (p === 0) return Infinity;
  if (attended / Math.max(total, 1) < p && total !== 0) return 0;
  if (p === 1) return 0;
  return Math.max(0, Math.floor((attended / p) - total + 1e-10));
}
export function predictAttendance(attended, total, futureTotal, futurePresent) {
  const f = Math.max(0, Math.floor(Number(futureTotal) || 0));
  const a = Math.max(0, Math.min(f, Math.floor(Number(futurePresent) || 0)));
  const denominator = Math.max(0, total) + f;
  return denominator ? clampPercent(((Math.max(0, attended) + a) / denominator) * 100) : 0;
}
export function subjectMetrics(subject, records) {
  const stats = getStats(records.filter(r => r.subject_id === subject.id));
  const required = Number(subject.required_percentage ?? 75);
  const status = stats.total === 0 ? 'neutral' : stats.percentage < required ? 'danger' : stats.percentage < required + 5 ? 'warning' : 'success';
  return { ...stats, required, status, needed: classesNeeded(stats.attended, stats.total, required), canMiss: classesCanMiss(stats.attended, stats.total, required) };
}