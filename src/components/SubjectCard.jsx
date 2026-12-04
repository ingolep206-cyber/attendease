import { BookOpen, MoreHorizontal } from 'lucide-react';
export default function SubjectCard({ subject, metric, onEdit, onDelete, onMark }) {
  const color = subject.color || '#6366f1';
  return <article className="subject-card">
    <div className="subject-top"><div className="subject-symbol" style={{background:`${color}22`,color}}><BookOpen size={20}/></div>
      <button className="icon-btn" title="Edit subject" onClick={onEdit}><MoreHorizontal size={19}/></button></div>
    <h3>{subject.subject_name}</h3><p className="muted small">{subject.subject_code || 'No code'} · {subject.faculty_name || 'Faculty not set'}</p>
    <div className="subject-percent-row"><strong>{metric.percentage.toFixed(1)}%</strong><span className={`status-pill ${metric.status}`}>{metric.status === 'success' ? 'On track' : metric.status === 'warning' ? 'At risk' : metric.status === 'danger' ? 'Shortage' : 'No records'}</span></div>
    <div className="progress-track"><span style={{width:`${metric.percentage}%`,background:color}}/></div>
    <div className="subject-foot"><span>{metric.attended}/{metric.total} classes</span><span>Required {metric.required}%</span></div>
    <div className="subject-actions"><button className="btn btn-primary btn-sm" onClick={onMark}>Mark attendance</button><button className="btn btn-ghost btn-sm" onClick={onEdit}>Edit</button><button className="btn btn-ghost btn-sm danger-text" onClick={onDelete}>Delete</button></div>
  </article>;
}