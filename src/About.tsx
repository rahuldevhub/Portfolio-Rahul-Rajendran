import { useRef, useState } from "react";
import { ArrowUpRight, CodeXml, PenTool, BookOpen } from "lucide-react";
import designer from "../assets/designer.webp";
import developer from "../assets/developer.webp";
import founder from "../assets/founder.webp";

const roles = [
  {
    name: "Designer", image: designer, Icon: PenTool,
  },
  {
    name: "Developer", image: developer, Icon: CodeXml,
  },
  {
    name: "Proprietor", image: founder, Icon: BookOpen,
  },
];

const experience = [
  ["Ritera Publishing", "Product Engineer & Proprietor", "Jul 2024 – Present"],
  ["RBkavin Studio", "Freelance Art Director & UI/UX Designer", "Dec 2025 – Jun 2026"],
  ["Fiverr", "Freelance UI/UX Designer & Web Developer", "Jun 2023 – Aug 2024"],
];

function Prop({index}: {index: number}) {
  if (index === 0) return <svg viewBox="0 0 88 58" fill="none" stroke="#7842de" strokeWidth="2">
    <path d="M6 51 Q41 -36 82 26" strokeWidth="3"/><path d="M12 12 L68 3"/>
    <g fill="#7543dc"><rect x="2" y="47" width="8" height="8"/><circle cx="82" cy="26" r="4"/><circle cx="12" cy="12" r="3"/><rect x="36" y="4" width="8" height="8"/><circle cx="68" cy="3" r="3"/></g>
  </svg>;
  if (index === 1) return <CodeXml strokeWidth={3.1}/>;
  return <svg viewBox="0 0 80 90">
    <defs><linearGradient id="paper" x2=".4" y2="1"><stop stopColor="#dfbf97"/><stop offset=".55" stopColor="#fffaf2"/><stop offset="1" stopColor="#edcda2"/></linearGradient></defs>
    <path fill="url(#paper)" d="M27 3L78 15Q82 61 42 85L1 65Q30 43 27 3Z"/>
    <path stroke="#c7aa86" strokeWidth="1.5" d="M36 18l16 4M35 24l29 8M34 30l28 8M32 36l20 6M29 43l27 8M26 49l26 8M22 55l14 5"/>
  </svg>;
}

export function About({resume}: {resume:string}) {
  const [selected, setSelected] = useState(1);
  const start = useRef<[number, number] | null>(null);
  const suppressClick = useRef(false);

  const step = (n:number) => setSelected(i => (i + n + roles.length) % roles.length);

  return <section id="about" data-role={roles[selected].name} aria-labelledby="about-heading">
    <div className="aboutHeading">
      <small>About me</small>
      <h2 id="about-heading">Experience<span>.</span></h2>
      <p>I started out designing websites for clients. Today I build the software that authors and my team use at Ritera Publishing.</p>
    </div>
    <div className="roleContent">
      <ol className="career">{experience.map(([company,role,period])=>
        <li key={company}><h3>{company}</h3><span>{period}</span><p>{role}</p></li>
      )}</ol>
      <a href={resume} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight/></a>
    </div>
    <div className="aboutFigures">
    <div className="roleStage" aria-hidden="true"
      onPointerMove={e=>{
        if(e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--drift", ((e.clientX-r.left)/r.width-.5)*2+"vw");
      }}
      onPointerLeave={e=>e.currentTarget.style.removeProperty("--drift")}
      onTouchStart={e=>{
        suppressClick.current=false;
        const t=e.touches[0];
        start.current=e.touches.length===1?[t.clientX,t.clientY]:null;
      }}
      onTouchCancel={()=>{start.current=null}}
      onTouchEnd={e=>{
        if(!start.current) return;
        const t=e.changedTouches[0], dx=t.clientX-start.current[0], dy=t.clientY-start.current[1];
        start.current=null;
        if(Math.abs(dx)>Math.max(36,Math.abs(dy))){
          suppressClick.current=true;
          step(dx<0?1:-1);
        }
      }}>
      <div className="portraitDial">
        <div className="portraitLight"/>
        <div className="dialMarks"/>
      </div>
      <div className="portraitFloor"/>
      <span className="roleHint">pick a version of me
        <svg viewBox="0 0 95 45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3Q50 2 88 39M82 23L89 40L70 36"/></svg>
      </span>
      {roles.map(({name,image},i)=>
        <span key={name}
          className="persona" data-position={(i-selected+4)%3-1}
          onPointerDown={()=>{suppressClick.current=false}}
          onClick={()=>{if(!suppressClick.current) setSelected(i)}}>
          <img src={image} alt="" loading="lazy" draggable={false} />
          <span className="roleProp"><Prop index={i}/></span>
        </span>)}
    </div>
      <div className="roleOptions" data-index={selected} role="group" aria-label="Explore my roles"
        onKeyDown={e=>{
          if(e.key!=="ArrowRight" && e.key!=="ArrowLeft") return;
          e.preventDefault();
          const buttons = Array.from(e.currentTarget.querySelectorAll("button"));
          const next=(buttons.indexOf(e.target as HTMLButtonElement)+(e.key==="ArrowRight"?1:2))%3;
          buttons[next].focus();
          setSelected(next);
        }}>
        {roles.map(({name,Icon},i)=><button key={name} onClick={()=>setSelected(i)} aria-pressed={selected===i}>
          {i===selected && <Icon/>}{name}
        </button>)}
      </div>
    </div>
  </section>;
}
