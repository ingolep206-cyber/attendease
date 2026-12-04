export function exportCSV(records, subjects) {
  const rows = [['Date','Subject','Subject Code','Status','Attended Classes','Total Classes','Attendance Percentage']];
  records.forEach(record => {
    const subject = subjects.find(s => s.id === record.subject_id);
    const related = records.filter(r => r.subject_id === record.subject_id && r.status !== 'cancelled');
    const total = related.length, attended = related.filter(r => r.status === 'present').length;
    rows.push([record.attendance_date, subject?.subject_name || '', subject?.subject_code || '', record.status,
      attended, total, total ? `${(attended / total * 100).toFixed(1)}%` : '0.0%']);
  });
  const csv = rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"','""')}"`).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob); const link = document.createElement('a');
  link.href = url; link.download = 'attendease-attendance.csv'; link.click(); URL.revokeObjectURL(url);
}