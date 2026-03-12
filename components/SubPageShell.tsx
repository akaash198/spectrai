"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
const C={bg:"#04040b",cyan:"#00f0ff",purple:"#7b61ff",text:"#e2e2f0",muted:"#a0a0c0",ghost:"#6a6a8e",border:"rgba(255,255,255,0.04)"};
const F={d:"'Satoshi',system-ui,sans-serif",b:"'General Sans',system-ui,sans-serif"};
function Nav(){const[sc,setSc]=useState(false);useEffect(()=>{const h=()=>setSc(window.scrollY>50);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h)},[]);
  return(<nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,height:72,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 clamp(24px,5vw,96px)",
    background:sc?"rgba(4,4,11,0.92)":"transparent",backdropFilter:sc?"blur(28px)":"none",borderBottom:sc?"1px solid "+C.border:"none",transition:"all 0.5s"}}>
    <Link href="/" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
      <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,"+C.cyan+","+C.purple+")",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:C.bg,fontFamily:F.d}}>S</div>
      <span style={{fontSize:20,fontWeight:700,color:C.text,fontFamily:F.d}}>SPECTRA<span style={{color:C.cyan,marginLeft:4}}>AI</span></span></Link>
    <div style={{display:"flex",alignItems:"center",gap:4}}>
      {[{l:"Pricing",h:"/pricing"},{l:"Blog",h:"/blog"},{l:"Cases",h:"/case-studies"},{l:"Docs",h:"/docs"}].map(n=>(
        <Link key={n.l} href={n.h} style={{padding:"8px 16px",borderRadius:8,fontSize:14,fontWeight:500,color:C.muted,textDecoration:"none",fontFamily:F.d}}>{n.l}</Link>))}
      <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"10px 22px",borderRadius:40,fontSize:13,fontWeight:700,background:"linear-gradient(135deg,"+C.cyan+",#5bf0ff)",color:C.bg,fontFamily:F.d,textDecoration:"none"}}>Home</Link></div></nav>)}
function Footer(){const cols=[{t:"Platform",l:["Agentic AI","Generative AI","ML","Apps"]},{t:"Resources",l:["Docs","API","Blog","Cases"]},{t:"Company",l:["About","Careers","Contact"]}];
  return(<footer style={{borderTop:"1px solid "+C.border,padding:"48px clamp(24px,5vw,96px) 28px"}}><div style={{maxWidth:1200,margin:"0 auto",display:"flex",flexWrap:"wrap",gap:48,marginBottom:32}}>
    <div><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
      <div style={{width:24,height:24,borderRadius:6,background:"linear-gradient(135deg,"+C.cyan+","+C.purple+")",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:900,color:C.bg,fontFamily:F.d}}>S</div>
      <span style={{fontSize:15,fontWeight:700,color:C.text,fontFamily:F.d}}>SPECTRA <span style={{color:C.cyan}}>AI</span></span></div></div>
    {cols.map(c=>(<div key={c.t}><p style={{fontSize:10,fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",marginBottom:10,fontFamily:F.d}}>{c.t}</p>
      {c.l.map(l=>(<a key={l} href="#" style={{display:"block",fontSize:12,color:C.ghost,textDecoration:"none",fontFamily:F.b,marginBottom:6}}>{l}</a>))}</div>))}</div>
    <div style={{borderTop:"1px solid "+C.border,paddingTop:14,fontSize:11,color:"rgba(106,106,142,0.4)",fontFamily:F.b}}>\u00a9 2026 Spectra AI</div></footer>)}
export default function SubPageShell({children}:{children:React.ReactNode}){return(<div style={{background:C.bg,color:C.text,fontFamily:F.b,minHeight:"100vh"}}><Nav/><main style={{paddingTop:100}}>{children}</main><Footer/></div>)}
