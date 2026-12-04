import { useCallback, useEffect, useState } from 'react';
import { getAppData } from '../services/attendanceService';
import { useAuth } from '../context/AuthContext';
export default function useAppData(){const {user}=useAuth();const [data,setData]=useState({subjects:[],attendance:[]}),[loading,setLoading]=useState(true),[error,setError]=useState('');
const refresh=useCallback(async()=>{if(!user)return;setLoading(true);try{setData(await getAppData());setError('');}catch(e){setError(e.message||'Unable to load data.');}finally{setLoading(false);}},[user?.id]);
useEffect(()=>{refresh();},[refresh]);return {...data,loading,error,refresh};}
