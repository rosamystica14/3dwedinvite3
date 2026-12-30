const A=p=>`${import.meta.env.BASE_URL}assets/${p}`;
const I=({s,c})=><img className={c} src={A(s)} alt=""/>;

// FILL YOUR DETAILS HERE. An empty value shows its placeholder.
const contact={phone:'',whatsapp:'',email:'',website:'',instagram:''};
const rows=[
  ['phone','Phone','[YOUR PHONE NUMBER]',v=>`tel:${v}`],
  ['whatsapp','WhatsApp','[YOUR WHATSAPP NUMBER]',v=>`https://wa.me/${v.replace(/\D/g,'')}`],
  ['email','Email','[YOUR EMAIL]',v=>`mailto:${v}`],
  ['website','Website','[YOUR WEBSITE LINK]',v=>v],
  ['instagram','Instagram','[YOUR INSTAGRAM ID]',v=>`https://instagram.com/${v.replace('@','')}`]
];

export function DearGuest({message,names}){
  return <div className="end letterbox"><I s="parchment/23-vintage-parchment.png" c="back"/>
    <div className="inner"><I s="opening/03-gold-crown.png" c="tiara"/><h2>Dear Guest</h2><I s="thank_you/29-gold-swirl.png" c="rule"/>
      <p>{message}</p><I s="floral/15-pink-rose-bouquet.png" c="posy"/><p>With love</p><h3>{names}</h3></div></div>;
}

export function ThankYou({message,names}){
  return <div className="end pagebox">
    <div className="inner"><I s="opening/03-gold-crown.png" c="tiara"/><h2>Thank You</h2><p>{message}</p><h3>{names}</h3>
      <I s="couple/11-meera-arjun-couple.png" c="lovers"/><I s="swans/22-swan-pair.png" c="birds"/></div></div>;
}

export function Footer(){
  return <div className="end pagebox">
    <div className="inner"><I s="thank_you/27-gold-floral-ornament.png" c="rule tall"/><h2>MyDearPage</h2><p>Digital invitations made with love</p>
      <dl>{rows.map(([k,label,hint,link])=><div key={k}><dt>{label}</dt><dd>{contact[k]?<a href={link(contact[k])} target="_blank" rel="noreferrer">{contact[k]}</a>:hint}</dd></div>)}</dl>
      <p className="legal">© {new Date().getFullYear()} MyDearPage. All rights reserved.</p></div></div>;
}