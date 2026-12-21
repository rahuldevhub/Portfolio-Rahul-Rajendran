import {useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowLeft, ArrowRight, RotateCcw} from "lucide-react";
import {CrmArt} from "./CrmArt";

const back="/?project=ritera-crm#work";
const steps=[
  ["Assigned","A rep takes ownership","An admin assigns the enquiry to Rep A. It appears in their queue with no contact attempts yet."],
  ["Contacted","One call, one count","Rep A logs a call and schedules a follow-up. Editing the note or correcting the time leaves the attempt count at one."],
  ["Converted","The sale gets a permanent record","On the second call, the author signs up. The CRM records the sale value and credits Rep A at the moment of conversion."],
  ["Reassigned","Ownership changes. Credit stays.","Rep B takes over the account. The lead moves to their queue, while the original sale still appears under Rep A in reports."]
];
function Walkthrough(){
  const [index,setIndex]=useState(0);
  const [status,title,body]=steps[index];
  const last=index===steps.length-1;
  return <div className="demo">
    <div className="record">
      <div className="row"><strong>Lead 024</strong><span>{index>=2?"Converted":status}</span></div>
      <dl>{[["Current owner",last?"Rep B":"Rep A"],["Contact attempts",Math.min(index,2)],["Next follow-up",index===1?"Tomorrow, 10 AM":"—"],["Conversion value",index>=2?"₹24,000":"—"],["Sales credit",index>=2?"Rep A":"—"]].map(([key,value])=>
        <div className="row" key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </div>
    <div className="guide">
      <small>Interactive example · Fictional data</small>
      <div aria-live="polite" aria-atomic="true"><h3>{title}</h3><p>{body}</p></div>
      <div className="row"><button onClick={()=>setIndex(last?0:index+1)}>{["Log a call","Record sale","Reassign to Rep B","Replay"][index]}{last?<RotateCcw/>:<ArrowRight/>}</button>
      <b>0{index+1} / 04</b></div>
    </div>
  </div>
}
function Study(){
  return <>
    <header><nav className="row wrap"><a href={back}><ArrowLeft/> Selected work</a><strong>Rahul Rajendran</strong></nav>
      <div className="hero wrap"><div><small>Ritera Publishing · Internal tool</small><h1>Ritera CRM</h1>
      <p>I built the workspace our sales team uses to take a publishing enquiry from the first call to a closed sale.</p></div>
      <div className="art"><CrmArt compact/></div></div>
    </header>
    <main className="wrap">
      <div className="facts"><div><small>My role</small>Product design & full-stack engineering</div><div><small>Stack</small>Next.js, TypeScript, Supabase, Vercel</div><div><small>Status</small>Live internally</div></div>
      <section><small>01 / The workflow</small><h2>Who calls next?</h2>
        <p>Our spreadsheets held contact details. To pick up an enquiry, a salesperson also needed to know who owned it, what the author had said and when to call back.</p>
        <p>I put the latest note and next follow-up directly in the lead table. After feedback from the team, I made bulk assignment appear only when an admin selects rows and highlighted calls due today.</p>
        <Walkthrough/>
      </section>
      <section><small>02 / Engineering decisions</small><h2>What happens at the edges?</h2>
        {[
          ["The same number arrives twice","I reduced CSV and XLSX mapping to name, phone and email. The importer normalises phone formats before checking for duplicates, so a leading apostrophe or extra spaces don’t create a second lead. Admins review flagged rows before saving."],
          ["A salesperson leaves","Removing a rep returns their leads to the unassigned queue and keeps the history intact. Server checks and PostgreSQL row-level security enforce access to assigned leads. Disabling an account blocks access even with an existing session."],
          ["A report changes after a handoff","I store the salesperson and value at conversion. Reports use that record instead of looking up the current owner. This keeps historical credit stable when the team redistributes leads."]
        ].map(([t,p])=><article key={t}><h3>{t}</h3><p>{p}</p></article>)}
      </section>
      <section className="perf"><small>03 / Production performance</small><h2>A round trip across continents.</h2>
        <p>The leads page took 1.81 seconds in a production check. I traced the requests to Vercel functions in Washington, D.C., querying PostgreSQL in Mumbai. I moved the functions to Mumbai and repeated the checks.</p>
        <figure>
          <div className="legend"><span>Before</span><span>After</span></div>
          {([["Leads",1.81,0.19],["Dashboard",1.34,0.22],["Reports navigation",1.60,0.12]] as const).map(([page,before,after])=>
            <div className="metric" key={page}><strong>{page}</strong><div>{[before,after].map((n,i)=><div className="bar" key={n}><i style={{width:n/2*100+"%"}}/><span><em>{i?"After":"Before"}</em>{n.toFixed(2)}s</span></div>)}</div></div>)}
          <figcaption>Controlled production checks. Timings vary by device, location and network.</figcaption>
        </figure>
      </section>
      <section><small>04 / Validation</small><h2>46 tests passed.</h2>
        <p>At the release that added contact counts, the Vitest and PGlite suite covered permissions, imports, follow-ups and activity records. One regression check made sure the count included calls beyond the first page of history.</p>
        <p>I used AI-assisted development throughout the build and refined the workflow with our sales team. The admin reports separate closed sales from open opportunities, so I can review both without asking the team to prepare another spreadsheet.</p>
      </section>
    </main>
    <footer className="wrap row"><a href={back}><ArrowLeft/> Selected work</a><a href="/work/ask-rahul/">Ask Rahul <ArrowRight/></a></footer>
  </>
}
createRoot(document.getElementById("root")!).render(<Study/>);
