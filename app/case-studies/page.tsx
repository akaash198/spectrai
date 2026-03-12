"use client";
import SubPageShell from "@/components/SubPageShell";
const C={cyan:"#00f0ff",purple:"#7b61ff",orange:"#ff8f3a",muted:"#a0a0c0",ghost:"#6a6a8e",border:"rgba(255,255,255,0.04)"};
const F={d:"'Satoshi',system-ui,sans-serif",b:"'General Sans',system-ui,sans-serif",m:"'JetBrains Mono',monospace"};
const studies=[
  {co:"Global Energy Corp",ind:"Energy",color:C.orange,head:"34% maintenance cost reduction",sum:"ML across 47 offshore platforms, 8.2M sensor readings daily.",ms:[{l:"Savings",v:"$12.4M/yr"},{l:"Lead time",v:"14 days"},{l:"FP rate",v:"< 2.1%"}]},
  {co:"Nordic Manufacturing",ind:"Manufacturing",color:C.cyan,head:"6 weeks concept to production",sum:"AutoML + feature store across 14 factories.",ms:[{l:"Time",v:"6 wks"},{l:"Yield",v:"+8.3%"},{l:"Defects",v:"99.2%"}]},
  {co:"Pacific Financial",ind:"Finance",color:C.purple,head:"$2.1M fraud prevented Q1",sum:"GenAI caught patterns legacy systems missed.",ms:[{l:"Prevented",v:"$2.1M"},{l:"Accuracy",v:"96.7%"},{l:"Saved",v:"62%"}]},
];
export default function CaseStudiesPage(){return(<SubPageShell>
  <section style={{padding:"0 clamp(24px,5vw,96px) 100px",maxWidth:1000,margin:"0 auto"}}>
    <div style={{marginBottom:64}}>
      <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.cyan,marginBottom:16,fontFamily:F.d}}>Case Studies</p>
      <h1 style={{fontSize:"clamp(36px,5vw,56px)",fontWeight:900,letterSpacing:"-0.04em",color:"#fff",fontFamily:F.d,marginBottom:20}}>Proven at scale</h1></div>
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {studies.map((s,i)=>(<div key={i} style={{background:"rgba(8,8,26,0.55)",backdropFilter:"blur(24px)",borderRadius:24,padding:"clamp(28px,4vw,40px)",border:"1px solid "+C.border}}>
        <div style={{display:"flex",flexWrap:"wrap",gap:32}}>
          <div style={{flex:1,minWidth:280}}>
            <div style={{display:"flex",gap:10,marginBottom:16}}>
              <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",padding:"4px 10px",borderRadius:6,color:s.color,background:s.color+"10",fontFamily:F.d}}>{s.ind}</span>
              <span style={{fontSize:13,color:C.ghost,fontFamily:F.d}}>{s.co}</span></div>
            <h2 style={{fontSize:"clamp(20px,2.5vw,26px)",fontWeight:700,color:"#fff",fontFamily:F.d,marginBottom:12}}>{s.head}</h2>
            <p style={{fontSize:15,color:C.muted,fontFamily:F.b,lineHeight:1.6}}>{s.sum}</p></div>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {s.ms.map((m,j)=>(<div key={j} style={{textAlign:"right"}}><div style={{fontSize:24,fontWeight:900,color:s.color,fontFamily:F.d}}>{m.v}</div><div style={{fontSize:11,color:C.ghost}}>{m.l}</div></div>))}</div></div></div>))}</div></section></SubPageShell>)}
