import { useState } from "react";
import { ArrowUpRight, Database, Hexagon, Network, ScanSearch, Zap, Waves } from "lucide-react";
import { askPath } from "./Ask";
import { casePath } from "./Ritera";

const tools = [
  ["React", "Frontend", "I built LedgerFlow’s invoice and payment screens with reusable React components."],
  ["Next.js", "Full stack", "I used Next.js for Ritera’s CRM, where admins assign leads and sales reps manage follow-ups."],
  ["TypeScript", "Full stack", "I rebuilt Ritera’s author dashboard in TypeScript, including the flow from a royalty request to a confirmed payout.", casePath],
  ["Figma", "Interface design", "I used Figma to turn client briefs into wireframes and test layouts before building responsive websites."],
  ["Node.js", "Backend", "I use Node.js and Express to build REST APIs that connect web interfaces to server-side logic."],
  ["Python", "AI applications", "I wrote the Python pipeline that prepares my résumé, retrieves passages and checks quotes in Ask Rahul.", askPath],
  ["PostgreSQL", "Database", "I used PostgreSQL to report on sales activity in Ritera’s CRM and track receivables in LedgerFlow."],
  ["Supabase", "Backend", "I tested Ritera’s migration in a separate Supabase database and checked the imported books, sales and author records.", casePath],
  ["MiniLM", "Embeddings", "I use MiniLM to turn résumé passages and questions into 384-dimensional vectors so they can be compared.", askPath],
  ["FAISS", "Vector search", "In Ask Rahul, FAISS finds the three closest passages for a question. I tested whether those passages contained all the evidence needed.", askPath],
  ["Groq", "AI inference", "I send retrieved passages to a model hosted on Groq, then check its source IDs and quotes before displaying the answer.", askPath],
  ["Streamlit", "App delivery", "I built the Ask Rahul chat interface with Streamlit. Visitors can open supporting passages and ask follow-up questions.", askPath],
] as const;

function Glyph({name}:{name:string}) {
  switch(name){
    case "React": return <svg viewBox="-13 -13 26 26" fill="none" stroke="currentColor">{[0,60,120].map(a=><ellipse key={a} rx="12" ry="4.6" transform={`rotate(${a})`}/>)}<circle r="2" fill="currentColor"/></svg>;
    case "Next.js": return <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="currentColor"/><path d="M10 23V9L24 29M21 9V19" fill="none" stroke="var(--cap)" strokeWidth="2"/></svg>;
    case "TypeScript": return <b className="tsMark">TS</b>;
    case "Figma": return <svg viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2H7a5 5 0 0 0 0 10h10a5 5 0 0 0 0-10Zm0 0v25a5 5 0 1 1-5-5h5M7 12a5 5 0 0 0 0 10"/><circle cx="17" cy="17" r="5"/></svg>;
    case "Node.js": return <Hexagon/>;
    case "Python": return <svg viewBox="0 0 32 32" fill="currentColor">{[0,180].map(a=><g key={a} transform={`rotate(${a} 16 16)`}><path d="M9 5Q9 1 16 1T23 5V11Q23 15 19 15H12Q7 15 7 21V23H5Q1 23 1 16T5 9H16V8H9Z"/><circle cx="13" cy="5" r="1.3" fill="var(--cap)"/></g>)}</svg>;
    case "PostgreSQL": return <Database/>;
    case "Supabase": return <Zap fill="currentColor"/>;
    case "MiniLM": return <Network/>;
    case "FAISS": return <ScanSearch/>;
    case "Groq": return <Waves/>;
    default: return <svg viewBox="0 0 32 32" fill="currentColor"><path d="M1 9L11 14L16 6L21 14L31 9L26 24H6Z"/></svg>;
  }
}

export function Toolkit() {
  const [active,select]=useState(2);
  const [name,category,copy,url]=tools[active];
  const number=String(active+1).padStart(2,"0");
  return <section id="toolkit" aria-labelledby="kit-title">
    <div className="kitHead">
      <h2 id="kit-title">Engineering toolkit<span>.</span></h2>
    </div>
    <div className="kitRig">
      <div className="kitBoard" onPointerMove={e=>{
        if(e.pointerType!=="mouse") return;
        const rect=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--tilt", ((e.clientX-rect.left)/rect.width-.5)*8+"deg");
        e.currentTarget.style.setProperty("--light", (e.clientX-rect.left)/rect.width*100+"%");
      }} onPointerLeave={e=>{
        e.currentTarget.style.removeProperty("--tilt");
        e.currentTarget.style.removeProperty("--light");
      }}>
        <div className="kitPanel" aria-hidden="true"><i/>RR<span> / </span>12<div className="kitDisplay">{number} &nbsp; {name}</div><b/></div>
        <div className="kitKeys" role="group" aria-label="Explore technologies" onKeyDown={e=>{
          const columns = Number(getComputedStyle(e.currentTarget).getPropertyValue("--columns"));
          const delta:Record<string,number>={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns};
          if(!delta[e.key]) return;
          e.preventDefault();
          const next=(active+delta[e.key]+tools.length)%tools.length;
          select(next);
          e.currentTarget.querySelectorAll("button")[next].focus();
        }}>
          {tools.map(([tool],i)=><button key={tool} aria-label={tool} aria-pressed={active===i}
            tabIndex={active===i?0:-1} onClick={()=>select(i)}>
            <span><Glyph name={tool}/>{tool}</span>
          </button>)}
        </div>
      </div>
      <div className="kitHint">Press a key to explore</div>
    </div>
    <div className="kitInfo" aria-live="polite" aria-atomic="true">
      <div key={name}>
        <div className="kitMeta">{number} / 12 &nbsp; · &nbsp; {category}</div>
        <h3>{name}</h3>
        <p>{copy}</p>
        {url && <a href={url}>{url===askPath?"Ask Rahul":"Ritera Author Workspace"} <ArrowUpRight/></a>}
      </div>
    </div>
  </section>
}
