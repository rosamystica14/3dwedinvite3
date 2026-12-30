import {useEffect,useState} from 'react';
export default function useCountdown(date,time){
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
  const end=Date.parse(`${date}T${/^\d\d:\d\d$/.test(time)?time:'00:00'}:00+05:30`);
  const s=Math.max(0,Math.floor((end-now)/1000));
  return [['Days',s/86400],['Hours',s/3600%24],['Minutes',s/60%60],['Seconds',s%60]].map(([l,v])=>[l,isNaN(end)?'--':String(Math.floor(v)).padStart(2,'0')]);
}
