import {useEffect,useRef,useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {Play,Pause,MapPin,ChevronDown} from 'lucide-react';
import {DearGuest,ThankYou,Footer} from './Ending';
import d from './data/weddingDetails';import useCountdown from './hooks/useCountdown';import {Scratch,Calendar} from './Royal';
const A=p=>`${import.meta.env.BASE_URL}assets/${p}`;
const I=({s,c})=><img className={c} src={A(s)} alt=""/>;
const names=`${d.brideName} & ${d.groomName}`;
const day=new Date(d.weddingDate+'T12:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const clock=t=>new Date('2000-01-01T'+t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
const clamp=v=>Math.max(0,Math.min(1,v));
const H=({children})=><><I s="opening/03-gold-crown.png" c="crown"/><h2 className="script">{children}</h2><I s="thank_you/29-gold-swirl.png" c="swirl"/></>;

function Portrait({n,fallback}){
  const [bad,setBad]=useState(false);
  return <div className={'portrait p'+n%2}><img className="photo" src={A(bad?fallback:d.photos[n])} onError={()=>setBad(true)} alt={'Portrait of '+names}/><I s="gallery/17-photo-frame-portrait.png" c="frame"/></div>;
}
function Event({title,time,url,art,venue,address}){
  return <div className="card"><div className="view"><I s={art} c="scene"/><I s="gallery/18-photo-frame-landscape.png" c="frame"/></div>
    <h2 className="script">{title}</h2><p><b>{day}</b><br/>{clock(time)}</p><p><b>{venue}</b><br/>{address}</p>
    <a className="btn" href={url} target="_blank" rel="noreferrer"><MapPin size="1em"/>Get directions</a>
    <Calendar title={`${names} ${title}`} date={d.weddingDate} time={time} place={`${venue}, ${address}`}/></div>;
}

export default function App(){
  const [open,setOpen]=useState(false),[playing,setPlaying]=useState(false);
  const audio=useRef(),world=useRef(),time=useCountdown(d.weddingDate,d.weddingTime);
  const toggle=()=>audio.current.paused?audio.current.play().catch(()=>{}):audio.current.pause();
  const halls=[
    ['palace/07-grand-palace.webp',<div className="card soft"><H>Welcome to our palace</H><p className="script big">{names}</p><p>Scroll to walk inside</p></div>],
    ['countdown/04-countdown-floral-background.webp',<div className="date"><I s="countdown/06-mini-palace.png" c="crest"/><div className="dcard"><h2 className="script">Our Wedding</h2><div className="reveal"><p><b>{day}</b></p><Scratch/></div>
      <div className="units">{time.map(([l,v])=><div key={l}><b>{v}</b><span>{l}</span></div>)}</div></div></div>],
    ['parchment/25-watercolor-garden.webp',<div className="framed"><I s="opening/02-gold-invitation-frame.png" c="fill"/><p>Together with our families<br/>{d.invitationMessage}</p><h2 className="script big">{d.brideName}<br/>&amp;<br/>{d.groomName}</h2><p>{day}<br/>{d.venue}, Chennai</p></div>],
    ['gallery/19-gallery-background.webp',<div className="meet"><H>The bride and groom</H><div className="two">{[['09-watercolor-bride',d.brideName,'Daughter of',d.brideParents],['10-watercolor-groom',d.groomName,'Son of',d.groomParents]].map(([a,n,r,p])=><figure key={n}><I s={`couple/${a}.png`}/><figcaption><span className="script">{n}</span><br/>{r}<br/>{p}</figcaption></figure>)}</div></div>],
    ['palace/07-grand-palace.webp',<div className="hallway"><I s="gallery/16-pink-satin-bow.png" c="bow"/><h2 className="script tag">Portrait hall</h2><div className="two"><Portrait n={0} fallback="couple/11-meera-arjun-couple.png"/><Portrait n={1} fallback="couple/09-watercolor-bride.png"/></div></div>],
    ['parchment/25-watercolor-garden.webp',<Event title="Wedding Ceremony" time={d.weddingTime} url={d.mapsUrl} art="palace/07-grand-palace.webp" venue={d.venue} address={d.address}/>],
    ['palace/07-grand-palace.webp',<div className="hallway"><I s="floral/15-pink-rose-bouquet.png" c="bow"/><h2 className="script tag">Our moments</h2><div className="two"><Portrait n={2} fallback="couple/10-watercolor-groom.png"/><Portrait n={3} fallback="couple/11-meera-arjun-couple.png"/></div></div>],
    ['gallery/19-gallery-background.webp',<Event title="Wedding Reception" time={d.receptionTime} url={d.receptionMapsUrl} art="parchment/25-watercolor-garden.webp" venue={d.receptionVenue} address={d.receptionAddress}/>],
    ['parchment/25-watercolor-garden.webp',<DearGuest message={d.dearGuestMessage} names={names}/>],
    ['thank_you/26-thank-you-background.webp',<ThankYou message={d.thankYouMessage} names={names}/>],
    ['gallery/19-gallery-background.webp',<Footer/>]
  ];
  useEffect(()=>{
    document.body.style.overflow=open?'':'hidden';
    const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,el=world.current;
    let target=scrollY/innerHeight,p=target,id;
    const draw=()=>{
      target=scrollY/(el.querySelector('.probe').offsetHeight||innerHeight);
      p+=(target-p)*(calm?1:.09);
      el.style.setProperty('--walk',p);
      el.querySelectorAll('[data-z]').forEach(n=>{
        const z=+n.dataset.z-p,k=n.dataset.k;let s,o;
        if(k==='gate'){s=1.2/Math.max(.3,z+.7);o=clamp((z+.25)/.4)*clamp(2.6-z);}
        else if(k==='bg'){s=1.08+clamp((1-z)/2)*.3;o=clamp(1.5-Math.abs(z)*1.8);}
        else{s=z>0?1/(1+z*1.5):1-z*1.6;o=clamp(1.35-Math.abs(z)*2.7);}
        n.style.opacity=o;n.style.visibility=o>.01?'visible':'hidden';
        n.style.transform=calm?'none':`scale(${s})`;
        if(k!=='bg')n.style.zIndex=Math.round(100-z*10);
        if(k==='hall')n.style.pointerEvents=Math.abs(z)<.3?'auto':'none';
      });
      id=requestAnimationFrame(draw);
    };
    draw();return()=>cancelAnimationFrame(id);
  },[open]);
  return <>
    <audio ref={audio} src={A(d.music)} loop onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <AnimatePresence>{!open&&<motion.div className="cover" exit={{opacity:0,transition:{delay:1.3,duration:.6}}}>
      {['left','right'].map((side,n)=><motion.div key={side} className={'door '+side} exit={{rotateY:n?105:-105,transition:{duration:1.7}}}/>)}
      <motion.div className="front" exit={{opacity:0,scale:1.3}}><I s="floral/12-floral-corner-left.png" c="corner tl"/><I s="floral/13-floral-corner-right.png" c="corner tr"/>
        <I s="opening/01-royal-ma-monogram.png" c="mono"/><h1 className="script">{names}</h1>
        <button className="btn" onClick={()=>{scrollTo(0,0);setOpen(true);toggle()}}>Open Invitation</button></motion.div>
    </motion.div>}</AnimatePresence>
    <div ref={world}>
      <div className="stage" inert={open?undefined:''}>
        {halls.map(([bg],i)=><img key={'b'+i} data-z={i} data-k="bg" className="bg" src={A(bg)} alt=""/>)}
        <div className="floor"/>
        {halls.map((_,i)=><div key={'g'+i} data-z={i+.5} data-k="gate" className="layer gatewrap"><div className="gate"><I s="palace/08-wedding-arch.png" c="fill"/><I s="thank_you/28-pink-flower-cluster.png" c="bunch l"/><I s="floral/15-pink-rose-bouquet.png" c="bunch r"/></div></div>)}
        {halls.map(([,content],i)=><section key={i} data-z={i} data-k="hall" className="layer hall">{content}</section>)}
        <I s="floral/14-rose-border.png" c="garland"/><I s="floral/12-floral-corner-left.png" c="corner tl"/><I s="floral/13-floral-corner-right.png" c="corner tr"/><I s="gallery/20-gallery-divider.png" c="base"/>
        <div className="petals">{Array.from({length:22},(_,n)=><i key={n} style={{left:`${n*41%100}%`,animationDelay:`${-n*1.1}s`,animationDuration:`${9+n%5*2}s`}}/>)}</div>
      </div>
      {halls.map((_,i)=><div key={i} className={i?'step':'step probe'}/>)}
    </div>
    {open&&<><button className="round music" onClick={toggle} aria-label={playing?'Pause music':'Play music'}>{playing?<Pause/>:<Play/>}</button>
      <button className="round next" onClick={()=>scrollBy({top:innerHeight,behavior:'smooth'})} aria-label="Walk to the next hall"><ChevronDown/></button></>}
  </>;
}
