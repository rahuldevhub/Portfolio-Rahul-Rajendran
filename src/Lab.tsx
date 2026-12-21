import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, LockKeyhole, Pause, Play } from "lucide-react";
import connect from "../assets/connect4.webp";
import cricket from "../assets/lbw.webp";

const lenses = [
  { name:"Connect 4", image:connect, id:"848a4a56960243bcaf583bf5e7788d22" },
  { name:"Cricket LBW", image:cricket, id:"e4dac6c6dcd1494f8c7efa1e55fe3d75" }
];
const categories = ["Festive Lenses","AR Games","Brand Campaigns","Seasonal Experiences","Workshops"];

function Backdrops(){
  return <>
    <div className="festivePanel" aria-hidden="true">
      <svg viewBox="0 0 160 300" fill="none" stroke="#ffda89" strokeLinecap="round">
        {[ [51,76,1],[107,178,.65],[32,218,.33] ].map(([x,y,k])=>
          <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
            {Array.from({length:32},(_,i)=><path key={i} transform={`rotate(${i*11.25})`}
              d={`M0 -2 Q1 -16 5 -${23+i*7%20} m1 -5v-1`} strokeWidth={i%2?1:1.8}/>)}
          </g>)}
        <path d="M20 276 C-4 194 140 222 61 128" strokeWidth="3" strokeDasharray=".5 4"/>
        {Array.from({length:58},(_,i)=><circle key={i} cx={i*43%159} cy={i*29%298} r={i%3*.45} fill="#fff"/>)}
      </svg>
    </div>
    <div className="prismPanel" aria-hidden="true"><i/><i/><i/></div>
  </>;
}

export function Lab(){
  const section=useRef<HTMLElement>(null);
  const touch=useRef<[number,number] | null>(null);
  const [front,setFront]=useState(1);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const root=section.current!;
    const observer=new IntersectionObserver(([entry])=>{
      root.classList.toggle("labVisible",entry.isIntersecting);
      if(entry.isIntersecting) root.classList.add("labEntered");
    });
    observer.observe(root);
    return ()=>observer.disconnect();
  },[]);

  return <section id="lab" ref={section} aria-labelledby="lensHeading" data-paused={paused}>
    <div className="lensGrid">
      <div className="lensIntro">
        <small>Lab</small>
        <h2 id="lensHeading">Snapchat<br/><span>Lenses.</span>
          <svg className="ghostMark" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#fffc00"/>
            <path fill="white" stroke="black" strokeWidth="2.4" strokeLinejoin="round" d="M32 8C20 8 16 17 17 29C11 26 8 30 14 33L17 35Q15 42 6 45Q4 48 13 50L15 54Q23 52 27 56Q32 59 37 56Q41 52 49 54L51 50Q60 48 58 45Q49 42 47 35L50 33C56 30 53 26 47 29C48 17 44 8 32 8Z"/>
          </svg>
        </h2>
        <p>I designed Snapchat Lenses for games, festivals and brand campaigns, from the first sketch to the final tap.</p>
        <strong>Art direction &amp; UI/UX <span>·</span> RBkavin Studio</strong>
        <div>Freelance &nbsp;/&nbsp; Dec 2025 – Jun 2026</div>
      </div>
      <div className="lensShow">
        <h3>Selected Lenses</h3>
        <div className="lensStage" data-front={front}
          onPointerMove={e=>{
            if(e.pointerType!=="mouse") return;
            const box=e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--lean",((e.clientX-box.left)/box.width-.5)*12+"deg");
            e.currentTarget.style.setProperty("--pitch",(.5-(e.clientY-box.top)/box.height)*10+"deg");
          }}
          onPointerLeave={e=>{e.currentTarget.style.removeProperty("--lean");e.currentTarget.style.removeProperty("--pitch")}}
          onTouchStart={e=>{const p=e.touches[0];touch.current=e.touches.length===1?[p.clientX,p.clientY]:null}}
          onTouchCancel={()=>{touch.current=null}}
          onTouchEnd={e=>{
            if(!touch.current) return;
            const p=e.changedTouches[0], dx=p.clientX-touch.current[0],dy=p.clientY-touch.current[1];
            if(Math.abs(dx)>Math.max(32,Math.abs(dy))) setFront(dx<0?1:0);
            touch.current=null;
          }}>
          <Backdrops/>
          {lenses.map(({name,image,id},i)=>
            <a key={name} href={`https://www.snapchat.com/lens/${id}?type=SNAPCODE&metadata=01`}
              target="_blank" rel="noreferrer" className="lensLink" data-active={front===i}
              aria-label={`Open ${name} Lens on Snapchat by Kavin Kumar`}
              onFocus={()=>setFront(i)} onPointerEnter={e=>{if(e.pointerType==="mouse") setFront(i)}}>
              <span className="lensPhone"><img src={image} alt="" draggable={false} loading="lazy"/></span>
              <span className="lensCaption">{name} <ArrowUpRight/></span>
            </a>)}
          <span className="lensDisc" aria-hidden="true"/>
          <span className="lensBall" aria-hidden="true"><i/></span>
        </div>
      </div>
    </div>
    <div className="lensStrip">
      <div className="lensTrack">{[0,1].map(n=><div key={n} aria-hidden={n===1}>
        {categories.map(name=><span key={name}>{name}<b aria-hidden="true">✦</b></span>)}
      </div>)}</div>
    </div>
    <div className="lensNote"><LockKeyhole/>Selected public work. Other projects are covered by NDAs.
      <button onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume Lab motion":"Pause Lab motion"}>{paused?<Play/>:<Pause/>}</button>
    </div>
  </section>;
}
