"use client";
import SubPageShell from "@/components/SubPageShell";
import Link from "next/link";
const C={cyan:"#00f0ff",purple:"#7b61ff",magenta:"#ff2d7b",orange:"#ff8f3a",muted:"#a0a0c0",ghost:"#6a6a8e",border:"rgba(255,255,255,0.04)"};
const F={d:"'Satoshi',system-ui,sans-serif",b:"'General Sans',system-ui,sans-serif",m:"'JetBrains Mono',monospace"};
const posts=[
  {tag:"Research",tc:C.purple,title:"Spectra Agent: Autonomous Reasoning for Enterprise",ex:"94% task completion across complex workflows.",date:"Mar 8, 2026",read:"12 min"},
  {tag:"Engineering",tc:C.cyan,title:"Sub-100ms Inference at 2.5B Predictions/Day",ex:"Real-time ML serving architecture deep-dive.",date:"Feb 22, 2026",read:"8 min"},
  {tag:"Product",tc:C.magenta,title:"RAG 2.0: Beyond Naive Retrieval",ex:"73% hallucination reduction with multi-hop reasoning.",date:"Feb 10, 2026",read:"10 min"},
  {tag:"Industry",tc:C.orange,title:"Nordic Manufacturing: 26x Faster Model Dev",ex:"AutoML across 14 factories, zero downtime.",date:"Jan 28, 2026",read:"6 min"},
  {tag:"Research",tc:C.purple,title:"Agentic Guardrails for Critical Systems",ex:"Safety-first autonomous AI in defense and healthcare.",date:"Jan 15, 2026",read:"15 min"},
  {tag:"Engineering",tc:C.cyan,title:"Zero-Downtime Model Deployments",ex:"Canary rollouts maintaining 99.7% SLA.",date:"Jan 3, 2026",read:"9 min"},
];
export default function BlogPage(){return(<SubPageShell>
  <section style={{padding:"0 clamp(24px,5vw,96px) 100px",maxWidth:1000,margin:"0 auto"}}>
    <div style={{marginBottom:64}}>
      <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.cyan,marginBottom:16,fontFamily:F.d}}>Research & Blog</p>
      <h1 style={{fontSize:"clamp(36px,5vw,56px)",fontWeight:900,letterSpacing:"-0.04em",color:"#fff",fontFamily:F.d,marginBottom:20}}>Latest from Spectra</h1></div>
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {posts.map((p,i)=>(<Link key={i} href="#" style={{display:"flex",alignItems:"center",gap:24,padding:24,borderRadius:20,background:"rgba(8,8,26,0.55)",backdropFilter:"blur(24px)",border:"1px solid "+C.border,textDecoration:"none",transition:"all 0.3s"}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",gap:10,marginBottom:10}}>
            <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",padding:"4px 10px",borderRadius:6,color:p.tc,background:p.tc+"10",fontFamily:F.d}}>{p.tag}</span>
            <span style={{fontSize:12,color:C.ghost,fontFamily:F.m}}>{p.date}</span></div>
          <h2 style={{fontSize:18,fontWeight:700,color:"#fff",fontFamily:F.d,marginBottom:6}}>{p.title}</h2>
          <p style={{fontSize:14,color:C.ghost,fontFamily:F.b}}>{p.ex}</p></div>
        <span style={{fontSize:12,color:C.ghost,fontFamily:F.m,whiteSpace:"nowrap"}}>{p.read}</span></Link>))}</div></section></SubPageShell>)}
