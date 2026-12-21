import {useState, useEffect} from "react";
import {createRoot} from "react-dom/client";
import {ArrowLeft, ArrowUpRight, FileCheck2, ArrowDown} from "lucide-react";
import {askLive, askRepo} from "./Ask";
import art from "../assets/ask-rahul.webp";

const back = "/?project=ask-rahul#work";
const chapters = ["Examples","Pipeline","Testing","Launch"];
const examples = [
  ["Cited answer","What did Rahul build in LedgerFlow?","He built tools for creating invoices, recording payments and tracking expenses.","The visitor can open the cited résumé passage and compare it with the answer."],
  ["Follow-up","Which tools did he use for that one?","Which project do you mean?","The previous answer mentioned several projects. I only carry a topic forward when a single project or role is clear."],
  ["Missing detail","What salary does Rahul expect?","The résumé doesn’t specify a salary expectation.","The nearest passage may be about a job, but that doesn’t make it evidence for a salary figure."]
];
const steps = [
  ["Prepare once","I extracted the PDF, reviewed the reading order and removed phone numbers. Splitting at job and project headings kept each project beside its tech stack."],
  ["Find the evidence","MiniLM converts each passage and the question into 384-dimensional vectors. FAISS finds the three closest matches. I use their positions to fetch the text, page numbers and source IDs."],
  ["Draft an answer","I send the question, a resolved follow-up topic if needed, and the retrieved text to GPT-OSS 20B on Groq. Each claim needs a source ID and a direct quote."],
  ["Check the citations","My code checks the ID against the retrieved set and looks for the exact quote in that passage. If the summary fails validation, the visitor can still read the original evidence."]
];

function Preview(){
  const [index,select]=useState(0);
  const [label,question,answer,note]=examples[index];
  return <div className="preview">
    <div className="choices">{examples.map(([name],i)=>
      <button key={name} aria-pressed={i===index} onClick={()=>select(i)}>{name}</button>)}</div>
    <div aria-live="polite" className="chat" key={label}>
      <div className="question">{question}</div>
      <div className="answer">{answer}</div>
      <div className="note"><FileCheck2/>{note}</div>
    </div>
  </div>
}

function Nav(){
  const [current,set]=useState("");
  useEffect(()=>{
    const update=()=>set(chapters.filter(id=>document.getElementById(id)!.getBoundingClientRect().top<innerHeight*.38).pop()||"");
    update();
    window.addEventListener("scroll",update,{passive:true});
    return ()=>window.removeEventListener("scroll",update);
  },[]);
  return <nav aria-label="Case study chapters">{chapters.map(id=>
    <a key={id} href={"#"+id} aria-current={current===id?"location":undefined}>{id}</a>)}</nav>
}

function Study(){
  return <>
    <header id="top"><div className="wrap row"><a href={back}><ArrowLeft/> Selected work</a><a href={askRepo}>GitHub <ArrowUpRight/></a></div></header>
    <main>
      <div className="wrap hero">
        <div><small>AI application · Case study</small>
          <h1>Ask Rahul<span>.</span></h1>
          <p>I built a résumé assistant that shows recruiters which passages support its answers and tells them when a detail is missing.</p>
          <div className="actions"><a className="pill" href={askLive} target="_blank" rel="noreferrer">Try live demo <ArrowUpRight/></a><a href="#Examples">See examples <ArrowDown/></a></div>
        </div>
        <div className="stage"><img src={art} alt=""/><span><FileCheck2/> Source attached</span></div>
      </div>
      <dl className="wrap">
        <div><dt>My role</dt><dd>Design &amp; development</dd></div>
        <div><dt>Application</dt><dd>Python · Streamlit</dd></div>
        <div><dt>Retrieval</dt><dd>MiniLM · FAISS</dd></div>
        <div><dt>Generation</dt><dd>GPT-OSS 20B · Groq</dd></div>
      </dl>
      <Nav/>
      <section id="Examples" className="wrap split">
        <div><small>01 / Interaction</small><h2>When should it ask instead?</h2>
          <p>“What did he use?” makes sense after a single project. After a comparison, it could refer to either one. I designed the assistant to ask for clarification before it guesses.</p>
          <p className="sub">Choose a sample question. These are illustrative examples. The live demo searches the résumé.</p>
        </div>
        <Preview/>
      </section>
      <section id="Pipeline" className="dark"><div className="wrap split">
        <div><small>02 / Architecture</small><h2>From a PDF to a cited answer.</h2>
          <p>My résumé was short enough to send in full. I chose retrieval-augmented generation (RAG) so I could inspect what the model saw and test the search separately.</p>
          <a href={askRepo+"/blob/master/docs/WALKTHROUGH.md"}>Walk through the code <ArrowUpRight/></a>
        </div>
        <div>{steps.map(([name,body],i)=><article key={name}><b>0{i+1}</b><div><h3>{name}</h3><p>{body}</p></div></article>)}</div>
      </div></section>
      <section id="Testing" className="wrap split">
        <div><small>03 / Evaluation</small><h2>A relevant match can still miss a project.</h2>
          <p>When I asked for every project, similarity search sometimes returned only part of the list. I routed explicit list questions to the projects or experience section, then ran the same questions again.</p>
        </div>
        <div className="results">
          <h3>Complete evidence in the top three</h3>
          {["Semantic search","With section routing"].map((name,i)=>
            <div key={name}><div className="row">{name}<strong>{i?20:18}/20</strong></div>
              <div className="track"><div style={{width:i?"100%":"90%"}}/></div></div>)}
          <p>Of 25 development questions, 20 had expected passages to retrieve. This measures how often search found all of them. It doesn’t measure answer accuracy.</p>
        </div>
      </section>
      <section id="Launch" className="wrap split">
        <div><small>04 / Deployment</small><h2>What goes public?</h2>
          <p>I shipped the reviewed index to Streamlit Community Cloud and kept the original PDF out of the repository. The index includes readable text, so I checked it before publishing.</p>
        </div>
        <div><h3>What leaves the session</h3>
          <p>Groq receives the question, matching passages and any follow-up topic. The app keeps chat history in session memory. Earlier model replies never become evidence.</p>
          <h3>Where validation stops</h3>
          <p>A real quote can support the wrong conclusion. Seeing “Python” in a passage doesn’t establish years of experience. That’s why visitors can inspect the text behind a claim.</p>
        </div>
      </section>
      <aside><div className="wrap"><h2>Ask about my work.</h2>
        <p>Try “What features did Rahul build in LedgerFlow?” The first question may take longer while the app loads MiniLM.</p>
        <div className="actions"><a className="pill" href={askLive} target="_blank" rel="noreferrer">Try live demo <ArrowUpRight/></a><a href={askRepo}>View on GitHub <ArrowUpRight/></a></div>
      </div></aside>
    </main>
    <footer className="wrap row"><a href={back}><ArrowLeft/> Selected work</a><a href="#top">Back to top ↑</a></footer>
  </>
}
createRoot(document.getElementById("root")!).render(<Study/>)
