import { Toolkit } from "./Toolkit";
import { AskCover, AskLinks, askPath } from "./Ask";
import { Lab } from "./Lab";
import { About } from "./About";
import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { RiteraCover, RiteraCase, casePath } from "./Ritera";
import { Badge, Mark } from "./Badge";
import ledger from "../assets/ledger.jpg";
import pdf from "../assets/Rahul-Rajendran-Resume.pdf";
const resume = URL.createObjectURL(
  new Blob([Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0))], {
    type: "application/pdf",
  }),
);
const base = "/work/";
const projects = [
  {
    title: "Ritera Author Workspace",
    type: "Featured · Publishing",
    slug: "ritera",
    image: "",
    description:
      "A full-stack dashboard for tracking book sales, royalties and payouts, built with TypeScript and Supabase.",
  },
  {
    title: "Ask Rahul",
    type: "AI · Retrieval",
    slug: "ask-rahul",
    image: "",
    description: "A résumé Q&A assistant that uses MiniLM and FAISS to find relevant passages and checks each quote before showing an answer.",
  },
  {
    title: "LedgerFlow",
    type: "Business software",
    slug: "infinity-gst",
    image: ledger,
    description:
      "I connected quotations, invoices and payments so businesses could track cash flow and prepare GST reports from the same records.",
  },
  {
    title: "TrackPWD",
    type: "Security",
    slug: "trackpwd",
    image: "",
    description:
      "I designed a credential monitor that checks for exposure without keeping a copy of the passwords it checks.",
  },
];

function Work() {
  const [selected, setSelected] = useState(() =>
    Math.max(0, projects.findIndex(p => p.slug === new URLSearchParams(location.search).get("project")))
  );
  const touch = useRef([0, 0]);
  function step(delta: number) {
    setSelected((i) => (i + delta + projects.length) % projects.length);
  }
  const active = projects[selected];
  return (
    <section
      id="work"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="sectionHead">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="arrows">
          <button aria-label="Previous project" onClick={() => step(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next project" onClick={() => step(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        className="reel"
        onTouchStart={(e) => {
          const p = e.touches[0];
          touch.current = [p.clientX, p.clientY];
        }}
        onTouchEnd={(e) => {
          const p = e.changedTouches[0],
            dx = p.clientX - touch.current[0];
          if (
            Math.abs(dx) > Math.max(45, Math.abs(p.clientY - touch.current[1]))
          )
            step(dx < 0 ? 1 : -1);
        }}
      >
        {projects.map((p, i) => {
          const offset = ((i - selected + projects.length + 1) % projects.length) - 1;
          return (
            <button
              key={p.slug}
              className="tile"
              data-position={offset}
              hidden={offset > 1}
              aria-pressed={i === selected}
              aria-label={
                offset ? "Select " + p.title : "Open " + p.title + " case study"
              }
              onClick={() =>
                offset ? setSelected(i) : location.assign(p.slug === "ritera" ? casePath : p.slug === "ask-rahul" ? askPath : base + p.slug)
              }
            >
              {p.slug === "ritera" ? <RiteraCover /> : p.slug === "ask-rahul" ? <AskCover /> : p.image ? (
                <img src={p.image} alt="" draggable={false} />
              ) : (
                <span className="terminal">
                  TrackPWD<span>••••••••••</span>
                  <small>Privacy-first monitoring</small>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="summary" data-project={active.slug} key={active.slug}>
        <div>
          <small>{active.type}</small>
          <h3 aria-live="polite">{active.title}</h3>
        </div>
        <p>{active.description}</p>
        {active.slug === "ritera" ? <RiteraCase /> : active.slug === "ask-rahul" ? <AskLinks /> : <a href={base + active.slug}>
          Case study <ArrowUpRight />
        </a>}
      </div>
    </section>
  );
}

function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <main>
      <div className="hero" id="home">
        <header>
          <a className="brand" href="#home" aria-label="Rahul Rajendran home">
            <Mark />
          </a>
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav data-open={open} onClick={() => setOpen(false)}>
            {["Work", "About", "Lab", "Contact"].map((t) => (
              <a key={t} href={"#" + t.toLowerCase()}>
                {t}
              </a>
            ))}
            <a href={resume} target="_blank" rel="noreferrer">
              Résumé <ArrowUpRight />
            </a>
          </nav>
        </header>
        <div className="identity">
          <small>Product engineer</small>
          <h1 aria-label="Rahul Rajendran">
            {["Rahul", "Rajendran"].map((word) => (
              <span key={word}>
                {Array.from(word, (letter, i) => (
                  <i key={i}>{letter}</i>
                ))}
                {word === "Rajendran" && <b>.</b>}
              </span>
            ))}
          </h1>
          <p>
            I build full-stack web apps and AI tools, from the first wireframe to launch.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              View work <ArrowDown />
            </a>
            <a
              className="mobileResume"
              href={resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <ArrowUpRight />
            </a>
            <a className="contact" href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </div>
        </div>
        <Badge />
      </div>
      <Work />
      <About resume={resume} />
      <Toolkit />
      <Lab />
      <footer id="contact"
        onPointerMove={e=>{
          if(e.pointerType!=="mouse") return;
          const el=e.currentTarget, rect=el.getBoundingClientRect();
          el.style.setProperty("--mx", String((e.clientX-rect.left)/rect.width-.5));
          el.style.setProperty("--my", String((e.clientY-rect.top)/rect.height-.5));
        }}
        onPointerLeave={e=>{
          e.currentTarget.style.removeProperty("--mx");
          e.currentTarget.style.removeProperty("--my");
        }}>
        <span className="signature" aria-hidden="true"><Mark metal/></span>
        <small>Open to work · Bengaluru or remote</small>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <a href="mailto:iamrahulrajendran01@gmail.com">
          iamrahulrajendran01@gmail.com <ArrowUpRight />
        </a>
        <div>
          <a href="https://www.linkedin.com/in/rahulrajendran1/">LinkedIn ↗</a>
          <a href="https://github.com/rahuldevhub">GitHub ↗</a>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
