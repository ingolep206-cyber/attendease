import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import LoadingSpinner from './components/LoadingSpinner';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Attendance from './pages/Attendance';
import Calendar from './pages/Calendar';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function ProtectedLayout() {
 const {user,profile,loading,configured}=useAuth(); const [menu,setMenu]=useState(false); const location=useLocation();
 if(loading)return <LoadingSpinner/>;
 if(!configured)return <div className="setup-screen"><div className="auth-card"><div className="brand centered"><span className="brand-mark">A</span>Attend<span className="brand-accent">Ease</span></div><h1>Connect your Supabase project</h1><p className="muted">Add your project URL and anon key to a <code>.env</code> file, then restart the dev server.</p><pre>VITE_SUPABASE_URL=…{'\n'}VITE_SUPABASE_ANON_KEY=…</pre><p className="muted">Run the SQL in <code>supabase/schema.sql</code> before signing in.</p></div></div>;
 if(!user)return <Navigate to="/login" state={{from:location}} replace/>;
 const titles={'/':'Dashboard','/subjects':'My Subjects','/attendance':'Attendance','/calendar':'Attendance Calendar','/reports':'Reports','/settings':'Settings'};
 return <div className="app-shell"><Sidebar open={menu} onClose={()=>setMenu(false)} profile={profile} user={user}/><div className="main-area"><Navbar title={titles[location.pathname]||'AttendEase'} onMenu={()=>setMenu(true)} profile={profile}/><main className="page-content"><Routes><Route path="/" element={<Dashboard/>}/><Route path="/subjects" element={<Subjects/>}/><Route path="/attendance" element={<Attendance/>}/><Route path="/calendar" element={<Calendar/>}/><Route path="/reports" element={<Reports/>}/><Route path="/settings" element={<Settings/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main></div></div>;
}
export default function App(){return <Routes><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/*" element={<ProtectedLayout/>}/></Routes>;}