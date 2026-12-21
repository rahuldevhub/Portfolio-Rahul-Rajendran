import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import reader from "../assets/ritera-reader.webp";

export const casePath = "/work/ritera/";
export const workspace = "https://dashboard.riterapublishing.com/";

export function RiteraCover() {
  const art = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const panel = art.current!;
    const observer = new IntersectionObserver(([entry]) => {
      panel.classList.toggle("inView", entry.isIntersecting);
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="riteraArt" ref={art} aria-hidden="true"
      onPointerMove={e => {
        if (e.pointerType !== "mouse" || !e.currentTarget.closest('[aria-pressed="true"]')) return;
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--rx", String((e.clientX - rect.left) / rect.width - .5));
        e.currentTarget.style.setProperty("--ry", String((e.clientY - rect.top) / rect.height - .5));
      }}
      onPointerLeave={e => {
        e.currentTarget.style.removeProperty("--rx");
        e.currentTarget.style.removeProperty("--ry");
      }}>
      <span className="readerSun"/>
      <svg className="readerHills" viewBox="0 0 1000 330" preserveAspectRatio="none" fill="none">
        {Array.from({length:26},(_,i)=>
          <path key={i} d={`M-10 ${94+i*8} C175 ${-20+i*18} 392 ${420-i*5} 610 ${152+i*10} S927 ${150+i*10} 1050 ${26+i*9}`}/>
        )}
      </svg>
      <span className="readerBrand">RITERA</span>
      <span className="readerTitle">Author<br/><i>Workspace</i></span>
      <img className="readerPortrait" src={reader} alt="" draggable={false} decoding="async"/>
      <span className="readerWallet">
        <span>Available royalties<b>₹5,000</b></span>
        <svg viewBox="0 0 96 46" fill="none">
          <path pathLength="1" d="M3 40 Q16 39 22 29 T39 26 T56 21 T72 16 T91 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="91" cy="5" r="4" fill="currentColor"/>
        </svg>
      </span>
      {[[44,18,3],[49,33,1.6],[93,27,2.7],[92,53,1.3],[46,71,1.6]].map(([x,y,size],i)=>
        <span key={x} className="readerStar" style={{left:x+"%",top:y+"%",fontSize:size+"cqw",animationDelay:-i*.72+"s"}}>✦</span>
      )}
    </span>
  );
}

export function RiteraCase() {
  return <div className="caseLinks">
    <a href={casePath}>Case study <ArrowUpRight /></a>
    <a href={workspace} target="_blank" rel="noopener noreferrer">Live site <ArrowUpRight /></a>
  </div>;
}
