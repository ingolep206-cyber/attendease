import { ChevronLeft, ChevronRight } from 'lucide-react';
const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
export default function AttendanceCalendar({ month, setMonth, records, onSelect }) {
  const year=month.getFullYear(), m=month.getMonth(), first=new Date(year,m,1).getDay(), count=new Date(year,m+1,0).getDate();
  const byDate={}; records.forEach(r=>{(byDate[r.attendance_date] ||= []).push(r);});
  const cells=[...Array(first).fill(null),...Array.from({length:count},(_,i)=>i+1)];
  return <div className="calendar-card"><div className="calendar-head"><button className="icon-btn" onClick={()=>setMonth(new Date(year,m-1,1))}><ChevronLeft/></button><strong>{month.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</strong><button className="icon-btn" onClick={()=>setMonth(new Date(year,m+1,1))}><ChevronRight/></button></div>
    <div className="calendar-grid">{days.map(d=><div className="calendar-weekday" key={d}>{d}</div>)}{cells.map((day,i)=>{if(!day)return <div key={`blank-${i}`}/>;const key=`${year}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`, list=byDate[key]||[], state=list.some(r=>r.status==='absent')?'absent':list.some(r=>r.status==='present')?'present':list.length?'cancelled':'';return <button key={key} className={`calendar-day ${state} ${key===new Date().toLocaleDateString('en-CA')?'today':''}`} onClick={()=>onSelect(key,list)}><span>{day}</span>{list.length>0&&<i>{list.length}</i>}</button>;})}</div>
    <div className="calendar-legend"><span><i className="dot present"/>Present</span><span><i className="dot absent"/>Absent</span><span><i className="dot cancelled"/>Cancelled</span></div>
  </div>;
}