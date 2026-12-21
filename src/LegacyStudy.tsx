import {createRoot} from "react-dom/client";
import * as ledger from "./ledgerflow";
import cover from "../assets/ledger.jpg";

const {problem, ideaIntro, stages, dashboardSection, cashFlowSection, gstSection, mobileSection, buildGroups, decisions} = ledger;
const workflow = [
  ["The problem", problem.body, problem.insight],
  ["One connected workflow", ideaIntro.bodyLead, ideaIntro.bodyFollow],
  ...stages.map(stage => [stage.label, stage.description]),
  ["Dashboard", dashboardSection.body],
  ["Cash flow", cashFlowSection.body],
  ["GST reporting", gstSection.body],
  ["Mobile", mobileSection.body],
  ...buildGroups.map(group => [group.label, group.items.join(" · "), group.description]),
  ...decisions.map(decision => [decision.title, decision.body])
];
const back = "/?project=infinity-gst#work";
createRoot(document.getElementById("root")!).render(
  <main>
    <nav><a href={back}>← Selected work</a><a href="/#contact">Get in touch ↗</a></nav>
    <header>
      <small>Business software / Case study</small>
      <h1>LedgerFlow<span>.</span></h1>
      <p>{ledger.ledgerflowHero.description}</p>
      <img src={cover} alt="LedgerFlow invoicing and cash flow dashboard"/>
    </header>
    {workflow.map(([heading, ...paragraphs]) =>
      <section key={heading}><h2>{heading}</h2><div>{paragraphs.map(p => <p key={p}>{p}</p>)}</div></section>)}
    <nav><a href={back}>← Selected work</a><a href="/#contact">Get in touch ↗</a></nav>
  </main>
);
