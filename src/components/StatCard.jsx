import { ArrowUpRight } from 'lucide-react';
export default function StatCard({ label, value, detail, icon: Icon, tone = 'blue' }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{Icon && <Icon size={20}/>}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}<ArrowUpRight size={14}/></div></article>;
}