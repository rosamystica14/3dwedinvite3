import {useEffect,useRef,useState} from 'react';
import {CalendarPlus} from 'lucide-react';
const A=p=>`${import.meta.env.BASE_URL}assets/${p}`;
const Img=({s,c})=><img className={c} src={A(s)} alt=""/>;

export function Scratch(){
  const ref=useRef(),n=useRef(0),[done,setDone]=useState(false);
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d'),g=x.createLinearGradient(0,0,600,200);
    ['#8a6426','#f1dc9c','#a8813a','#f5e3a8','#8a6426'].forEach((k,i)=>g.addColorStop(i/4,k));
    x.fillStyle=g;x.fillRect(0,0,600,200);x.fillStyle='#4d0f22';x.font='600 42px serif';x.textAlign='center';x.fillText('✦ Scratch to reveal ✦',300,115);
  },[]);
  const rub=e=>{
    if(e.pointerType==='mouse'&&!e.buttons)return;
    const c=ref.current,b=c.getBoundingClientRect(),x=c.getContext('2d');
    x.globalCompositeOperation='destination-out';x.beginPath();x.arc((e.clientX-b.left)*600/b.width,(e.clientY-b.top)*200/b.height,45,0,7);x.fill();
    if(++n.current>28)setDone(true);
  };
  return <canvas ref={ref} width="600" height="200" className={done?'scratch gone':'scratch'} onPointerMove={rub} onPointerDown={rub} tabIndex={done?-1:0} aria-label="Reveal the wedding date" onKeyDown={e=>e.key==='Enter'&&setDone(true)}/>;
}

export function Calendar({title,date,time,place}){
  const start=new Date(`${date}T${time}:00+05:30`),f=t=>new Date(t).toISOString().replace(/[-:]|\.\d{3}/g,'');
  const span=`${f(start)}/${f(+start+108e5)}`,[s,e]=span.split('/');
  const google='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title,dates:span,location:place});
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//wedding//EN','BEGIN:VEVENT',`UID:${s}@wedding`,`DTSTAMP:${s}`,`DTSTART:${s}`,`DTEND:${e}`,`SUMMARY:${title}`,`LOCATION:${place.replace(/,/g,'\\,')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  return <div className="cal"><a className="btn alt" href={google} target="_blank" rel="noreferrer"><CalendarPlus size={16}/>Google Calendar</a>
    <a className="btn alt" href={'data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)} download={title+'.ics'}><CalendarPlus size={16}/>Apple or Outlook</a></div>;
}
