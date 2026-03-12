"use client";
import SubPageShell from "@/components/SubPageShell";
import Link from "next/link";
const C={cyan:"#00f0ff",purple:"#7b61ff",magenta:"#ff2d7b",orange:"#ff8f3a",muted:"#a0a0c0",ghost:"#6a6a8e",border:"rgba(255,255,255,0.04)"};
const F={d:"'Satoshi',system-ui,sans-serif",b:"'General Sans',system-ui,sans-serif",m:"'JetBrains Mono',monospace"};
const secs=[
  {icon:"\u{1F680}",title:"Quick Start",desc:"First agent in 5 minutes.",color:C.cyan},
  {icon:"\u{1F4D6}",title:"API Reference",desc:"Complete REST API docs.",color:C.purple},
  {icon:"\u{1F50C}",title:"Integrations",desc:"Snowflake, AWS, Azure.",color:C.orange},
  {icon:"\u2328\uFE0F",title:"SDK & CLI",desc:"Python, TS, Go SDKs.",color:C.magenta},
  {icon:"\u{1F4DA}",title:"Tutorials",desc:"Step-by-step guides.",color:"#00d4e6"},
  {icon:"\u{1F512}",title:"Security",desc:"OAuth2, RBAC, SSO.",color:"#ff5c9a"},
];
const code=`import spectra\n\nclient = spectra.Client(api_key="sk-...")\nagent = client.agents.create(\n    name="maintenance-predictor",\n    model="spectra-4-turbo",\n)\nresult = agent.run("Which turbines need maintenance?")\nprint(result.answer)`;
export default function DocsPage(){return(<SubPageShell>
  <section style={{padding:"0 clamp(24px,5vw,96px) 100px",maxWidth:1200,margin:"0 auto"}}>
    <div style={{textAlign:"center",marginBottom:64}}>
      <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.cyan,marginBottom:16,fontFamily:F.d}}>Documentation</p>
      <h1 style={{fontSize:"clamp(36px,5vw,56px)",fontWeight:900,letterSpacing:"-0.04em",color:"#fff",fontFamily:F.d,marginBottom:20}}>Build with Spectra</h1></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16,marginBottom:48}}>
      {secs.map((s,i)=>(<Link key={i} href="#" style={{background:"rgba(8,8,26,0.55)",backdropFilter:"blur(24px)",borderRadius:20,padding:28,border:"1px solid "+C.border,textDecoration:"none",transition:"all 0.3s"}}>
        <div style={{fontSize:28,marginBottom:16}}>{s.icon}</div>
        <h3 style={{fontSize:17,fontWeight:700,color:"#fff",fontFamily:F.d,marginBottom:8}}>{s.title}</h3>
        <p style={{fontSize:13,color:C.ghost,fontFamily:F.b}}>{s.desc}</p></Link>))}</div>
    <div style={{background:"rgba(4,4,11,0.9)",borderRadius:20,border:"1px solid "+C.border,overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,padding:"14px 20px",borderBottom:"1px solid "+C.border}}>
        <div style={{display:"flex",gap:6}}><div style={{width:10,height:10,borderRadius:"50%",background:"#ff5f57"}}/><div style={{width:10,height:10,borderRadius:"50%",background:"#ffbd2e"}}/><div style={{width:10,height:10,borderRadius:"50%",background:"#28c840"}}/></div>
        <span style={{fontSize:12,color:C.ghost,fontFamily:F.m,marginLeft:8}}>quickstart.py</span></div>
      <pre style={{padding:24,overflowX:"auto"}}><code style={{fontSize:14,lineHeight:1.8,fontFamily:F.m,color:C.muted}}>{code}</code></pre></div></section></SubPageShell>)}
