import art from "../assets/ask-rahul.webp";
import { ArrowUpRight, FileCheck2 } from "lucide-react";

export const askPath = "/work/ask-rahul/";
export const askLive = "https://ask-rahul-rag.streamlit.app/";
export const askRepo = "https://github.com/rahuldevhub/ask-rahul-rag";

export function AskCover() {
  return <span className="askArt" aria-hidden="true"
    onPointerMove={e=>{
      if(e.pointerType!=="mouse" || !e.currentTarget.closest('[aria-pressed="true"]')) return;
      const el=e.currentTarget, rect=el.getBoundingClientRect();
      el.style.setProperty("--x", String(e.clientX - rect.left - rect.width/2));
      el.style.setProperty("--y", String(e.clientY - rect.top - rect.height/2));
    }}
    onPointerLeave={e=>{
      e.currentTarget.style.removeProperty("--x");
      e.currentTarget.style.removeProperty("--y");
    }}>
    <span className="askOrbit"/>
    <span className="askLabel">Résumé assistant</span>
    <span className="askName">Ask<br/>Rahul<span>.</span></span>
    <img draggable={false} src={art} alt=""/>
    <span className="askSource"><FileCheck2/> Source attached</span>
  </span>
}

export function AskLinks(){
  return <div className="caseLinks">
    <a href={askPath}>Case study <ArrowUpRight/></a>
    <a href={askLive} target="_blank" rel="noreferrer">Live demo <ArrowUpRight/></a>
  </div>
}
