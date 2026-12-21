import { Check, PhoneCall, UserRound, Layers } from "lucide-react";

export function CrmArt({compact=false}:{compact?:boolean}) {
  return <span className={compact ? "crmArt compact" : "crmArt"} aria-hidden="true">
    {!compact && <span className="crmWord"><span><Layers/> RITERA</span>CRM<span>Sales workspace</span></span>}
    <span className="crmDeck">
      <span className="crmSheet">
        <span><UserRound/> Lead 024</span>
        <span>Last contact <b>Today</b></span>
        <span>Follow-up <b>10 AM</b></span>
      </span>
      <span className="crmPhone"><PhoneCall/></span>
      <span className="crmWon"><Check/> Converted</span>
    </span>
  </span>
}
