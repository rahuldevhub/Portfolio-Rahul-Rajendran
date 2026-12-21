import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowUpRight, ArrowDown, ArrowRight, Check, Wallet, BookOpen, Package, RotateCcw, Landmark } from "lucide-react";
import { workspace } from "./Ritera";

function Book() {
  return <div className="scene" aria-hidden="true">
    <div className="book">
      <div className="jacket">
        <b>R I T E R A</b>
        <svg viewBox="0 0 240 226" fill="none" stroke="currentColor">
          <defs><clipPath id="window"><path d="M20 212V110a100 100 0 0 1 200 0v102Z"/></clipPath></defs>
          <path d="M13 219V110a107 107 0 0 1 214 0v109ZM20 212V110a100 100 0 0 1 200 0v102Z"/>
          <g clipPath="url(#window)">
            {Array.from({length:55},(_,i)=><path key={i} d="M120 79V-49" transform={`rotate(${i*360/55} 120 114)`} opacity=".57" strokeWidth=".7"/>)}
            <circle cx="120" cy="114" r="29" fill="currentColor"/>
            {[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*29})`}>
              <path fill="#143e34" d={i===1?"M0 110Q75 145 135 102T250 100V240H0Z":"M0 95C60 60 120 170 250 89V240H0Z"}/>
              {Array.from({length:12},(_,j)=><path key={j} strokeWidth=".7" transform={`translate(0 ${j*4})`} d={i===1?"M0 110Q75 145 135 102T250 100":"M0 95C60 60 120 170 250 89"}/>)}
            </g>)}
          </g>
        </svg>
        <div>Author<br/><i>Workspace</i></div>
        <b>✦</b>
      </div>
    </div>
    <div className="receipt"><strong><Wallet/> Royalty wallet</strong><span>Available balance</span><div>₹5,000</div><b><Check/> Bank verified</b></div>
  </div>;
}

const stages = [
  ["Available", "Request withdrawal", "The author has ₹5,000 in recorded royalties. Their bank details are verified and they’ve changed their temporary password."],
  ["Pending", "Confirm payment", "The team reviews the request and processes the transfer. The wallet reserves the full amount so the author can’t request it again."],
  ["Paid", "Replay example", "The team confirms payment. The ₹5,000 leaves pending and appears under paid. The author’s total earnings haven’t changed."],
];

function Example() {
  const [stage, set] = useState(0);
  return <div className="demo">
    <div className="line"><strong><Wallet/> Royalty wallet</strong><small>Example</small></div>
    <div className="balances">
      {stages.map(([name],i)=><button key={name} onClick={()=>set(i)} aria-pressed={i===stage}>
        {name}<span>{stage===i?"₹5,000":"₹0"}</span>
      </button>)}
    </div>
    <div aria-live="polite" key={stage} className="explain">
      <small>0{stage+1} / 03 &nbsp; · &nbsp; {stage===0?"Author":stage===1?"Ritera team":"Payment complete"}</small>
      <p>{stages[stage][2]}</p>
    </div>
    <button className="pill" onClick={()=>set((stage+1)%3)}>{stages[stage][1]} {stage===2?<RotateCcw/>:<ArrowRight/>}</button>
  </div>;
}

const sections = ["Problem","Workspace","Royalties","Launch"];
function Chapters() {
  const [current, set] = useState("");
  useEffect(()=>{
    const update = () => set(sections.filter(name=>document.getElementById(name)!.getBoundingClientRect().top < innerHeight*.36).pop() || "");
    update();
    window.addEventListener("scroll",update,{passive:true});
    return ()=>window.removeEventListener("scroll",update);
  },[]);
  return <nav aria-label="Case study chapters">{sections.map(name=>
    <a key={name} href={"#"+name} aria-current={current===name?"location":undefined}>{name}</a>)}</nav>;
}

function CaseStudy() {
  return <>
    <header className="wrap line"><a href="/#work"><ArrowLeft/> Selected work</a><b>Rahul Rajendran</b><a href={workspace} target="_blank" rel="noreferrer">Live workspace <ArrowUpRight/></a></header>
    <main>
      <div className="hero wrap">
        <div className="intro">
          <small>Product case study &nbsp; / &nbsp; Publishing</small>
          <h1>Ritera Author<br/><i>Workspace</i></h1>
          <p>One withdrawal, two different answers. I rebuilt Ritera’s author portal so writers could see exactly where their royalties stood.</p>
          <a className="pill" href="#Problem">Read the story <ArrowDown/></a>
        </div>
        <Book/>
      </div>
      <dl className="wrap">
        <div><dt>My role</dt><dd>Proprietor &amp; product engineer</dd></div>
        <div><dt>Scope</dt><dd>UX, engineering &amp; migration</dd></div>
        <div><dt>Built with</dt><dd>TypeScript, Vite, Supabase</dd></div>
        <div><dt>Status</dt><dd className="live">Live on Vercel</dd></div>
      </dl>
      <Chapters/>
      <section className="wrap split" id="Problem">
        <div><small>01 &nbsp; / &nbsp; The problem</small><h2>Was I paid, or am I still waiting?</h2></div>
        <div><p>When I reviewed our original dashboard, the home page counted a withdrawal as paid. The withdrawals page still listed it as pending. An author checking their earnings would have had to ask my team which screen to believe.</p>
        <div className="conflict"><small>Original portal · Same request</small><div className="line">Home screen <b>Paid out</b></div><div className="line">Withdrawals <b>Pending</b></div></div>
        <p>I found a similar mismatch in profile completion. Some screens also showed zero while records were loading. I started by defining what each status meant and when it could change.</p></div>
      </section>
      <section id="Workspace"><div className="wrap">
        <small>02 &nbsp; / &nbsp; Product design</small>
        <h2>What happens after publication?</h2>
        <p>At Ritera, our team creates an account and links the author’s published titles. I organised the workspace around the questions authors bring us next.</p>
        <div className="tasks">
          <div><BookOpen/><h3>Where is my book available?</h3><p>Each title brings together book details, distribution information and certificates as soon as the team uploads them.</p></div>
          <div><Landmark/><h3>What have I earned?</h3><p>Authors can review the sales Ritera has recorded and the royalties they earned. A sale appears after entry, so the workspace doesn’t promise a live retailer feed.</p></div>
          <div><Package/><h3>Can I get copies for an event?</h3><p>Authors send a title and quantity. The team confirms pricing and delivery. Requests for interviews, giveaways and promotion follow a separate enquiry process.</p></div>
        </div>
      </div></section>
      <section id="Royalties"><div className="wrap split">
        <div><small>03 &nbsp; / &nbsp; Interaction design</small>
          <h2>Follow the same ₹5,000.</h2>
          <p>I separated the money an author can withdraw from the money already requested or paid. Each rupee belongs in one place at a time.</p>
          <p>Before accepting a request, the server checks for at least ₹2,500 available, verified bank details and a changed temporary password.</p>
          <p className="note">Try both sides of a payout in this simulation. No money moves.</p>
        </div>
        <Example/>
      </div></section>
      <section className="wrap split" id="Launch">
        <div><small>04 &nbsp; / &nbsp; Engineering &amp; launch</small><h2>A new portal at the same address.</h2></div>
        <div>
          <h3>Build alongside the old portal</h3>
          <p>I kept the existing site running while building the new workspace with Vite and TypeScript. A separate Supabase database let me test changes without touching the live records.</p>
          <h3>Reconcile before switching</h3>
          <p>I checked the imported authors, books and sales against the old records. The outstanding withdrawal stayed pending. Copying the home screen’s total would have carried the original error into the new wallet.</p>
          <h3>Ship and keep testing</h3>
          <p>I switched the existing domain to the new Vercel deployment and tested the author and team workflows. As I refined login and withdrawal checks, the automated suite grew to 30 passing tests.</p>
        </div>
      </section>
      <aside><div className="wrap"><small>What I took away</small><h2>“Paid” is a promise.</h2><p>Running Ritera taught me to design the author’s screen and the team’s process together. A request is something an author sends. A payment is something our team confirms. The interface has to respect that gap.</p>
        <a className="pill" href={workspace} target="_blank" rel="noreferrer">Explore the live workspace <ArrowUpRight/></a></div></aside>
    </main>
    <footer className="wrap line"><a href="/#work"><ArrowLeft/> All projects</a><a href="/#contact">Get in touch <ArrowUpRight/></a></footer>
  </>;
}
createRoot(document.getElementById("root")!).render(<CaseStudy/>);
