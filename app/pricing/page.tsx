"use client";
import SubPageShell from "@/components/SubPageShell";
import Link from "next/link";

const C={cyan:"#00f0ff",purple:"#7b61ff",muted:"#a0a0c0",ghost:"#6a6a8e",border:"rgba(255,255,255,0.04)"};
const F={d:"'Satoshi',system-ui,sans-serif",b:"'General Sans',system-ui,sans-serif"};

const plans=[
  {name:"Explorer",price:"Free",period:"",desc:"For teams evaluating AI.",color:"#a0a0c0",features:["1,000 predictions/mo","1 agent","Community support","Basic analytics","Single user"],cta:"Start Free",pop:false},
  {name:"Professional",price:"$2,499",period:"/mo",desc:"Production AI at scale.",color:C.cyan,features:["500K predictions/mo","25 agents","Dedicated support","Advanced dashboards","20 users","Custom fine-tuning","RAG builder","SSO & audit logs"],cta:"Start Trial",pop:true},
  {name:"Enterprise",price:"Custom",period:"",desc:"Complex AI + compliance.",color:C.purple,features:["Unlimited predictions","Unlimited agents","24/7 support","99.99% SLA","Unlimited users","Private hosting","On-premise","HIPAA/SOC2"],cta:"Contact Sales",pop:false},
];

export default function PricingPage(){return(<SubPageShell>
  <section style={{padding:"0 clamp(24px,5vw,96px) 100px",maxWidth:1200,margin:"0 auto"}}>
    <div style={{textAlign:"center",marginBottom:64}}>
      <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.cyan,marginBottom:16,fontFamily:F.d}}>Pricing</p>
      <h1 style={{fontSize:"clamp(36px,5vw,56px)",fontWeight:900,letterSpacing:"-0.04em",color:"#fff",fontFamily:F.d,marginBottom:20}}>Scale AI with confidence</h1>
      <p style={{fontSize:17,color:C.muted,maxWidth:500,margin:"0 auto",fontFamily:F.b}}>Transparent pricing for every stage.</p></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:20}}>
      {plans.map(p=>(<div key={p.name} style={{background:"rgba(8,8,26,0.55)",backdropFilter:"blur(24px)",borderRadius:24,padding:32,border:"1px solid "+(p.pop?p.color+"20":C.border),position:"relative",transition:"transform 0.3s"}}>
        {p.pop&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,"+p.color+",transparent)"}}/>}
        <span style={{fontSize:11,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:p.color,fontFamily:F.d}}>{p.name}</span>
        <div style={{marginTop:12,display:"flex",alignItems:"baseline",gap:4}}>
          <span style={{fontSize:44,fontWeight:900,color:"#fff",fontFamily:F.d}}>{p.price}</span>
          {p.period&&<span style={{fontSize:15,color:C.ghost}}>{p.period}</span>}</div>
        <p style={{fontSize:14,color:C.ghost,margin:"12px 0 24px",fontFamily:F.b}}>{p.desc}</p>
        <Link href="#" style={{display:"block",textAlign:"center",padding:"14px 0",borderRadius:12,fontSize:14,fontWeight:700,fontFamily:F.d,textDecoration:"none",marginBottom:28,
          ...(p.pop?{background:"linear-gradient(135deg,"+C.cyan+",#5bf0ff)",color:"#04040b"}:{border:"1px solid "+C.border,color:"#fff"})}}>{p.cta}</Link>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {p.features.map((ft,i)=>(<div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{width:4,height:4,borderRadius:"50%",background:p.color,flexShrink:0}}/><span style={{fontSize:13,color:C.muted}}>{ft}</span></div>))}</div>
      </div>))}</div></section></SubPageShell>)}
