"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const C={bg:"#04040b",bgL:"#f8fafc",card:"rgba(8,8,26,0.55)",cardL:"rgba(255,255,255,0.96)",cyan:"#00f0ff",purple:"#7b61ff",magenta:"#ff2d7b",orange:"#ff8f3a",text:"#e2e2f0",textL:"#0f172a",muted:"#a0a0c0",mutedL:"#334155",ghost:"#6a6a8e",ghostL:"#475569",border:"rgba(255,255,255,0.04)",borderL:"rgba(15,23,42,0.14)"};
const F={d:"var(--font-satoshi)",b:"var(--font-general)",m:"var(--font-jetbrains)"};
const S={x:"clamp(16px,5vw,96px)",section:"clamp(64px,9vw,88px)"};
const T={eyebrow:"clamp(11px,1vw,12px)",body:"clamp(15px,1.6vw,18px)",h1:"clamp(40px,8vw,80px)",h2:"clamp(28px,4.2vw,44px)",btn:"clamp(13px,1.3vw,15px)",small:"clamp(11px,1vw,12px)"};
const IMG={hero:"/images/hero-neural.svg",platform:"/images/platform-constellation.svg",industries:"/images/industries-network.svg",cta:"/images/cta-surge.svg"};

/* === THEME CONTEXT === */
const ThemeCtx={dark:true};
function useTheme(){const[dark,setDark]=useState(true);return{dark,toggle:()=>setDark(d=>!d),c:(dk,lt)=>dark?dk:lt};}

/* === HOOKS === */
function useInView(t=0.12){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);o.unobserve(el)}},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return{ref,inView:v}}
function useCounter(target,dur=2200){const[c,setC]=useState(0);const ref=useRef(null);const st=useRef(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!st.current){st.current=true;const s=performance.now();const a=n=>{const p=Math.min((n-s)/dur,1);setC(Math.floor((1-Math.pow(1-p,3))*target));if(p<1)requestAnimationFrame(a);else setC(target)};requestAnimationFrame(a)}},{threshold:0.3});o.observe(el);return()=>o.disconnect()},[target,dur]);return{ref,count:c}}
function useMouse(){const[p,setP]=useState({x:-100,y:-100});useEffect(()=>{const h=e=>setP({x:e.clientX,y:e.clientY});window.addEventListener("mousemove",h);return()=>window.removeEventListener("mousemove",h)},[]);return p}
function useScroll(){const[s,setS]=useState(0);const[pct,setPct]=useState(0);useEffect(()=>{const h=()=>{setS(window.scrollY);const mx=document.documentElement.scrollHeight-window.innerHeight;setPct(mx>0?window.scrollY/mx:0)};window.addEventListener("scroll",h,{passive:true});return()=>window.removeEventListener("scroll",h)},[]);return{scrollY:s,progress:pct}}
function useActiveSection(ids){
  const[active,setActive]=useState(ids[0]);
  useEffect(()=>{
    let raf=null;
    const pickActive=()=>{
      const targetLine=window.innerHeight*0.42;
      let next=ids[0];
      let best=Number.POSITIVE_INFINITY;
      ids.forEach(id=>{
        const el=document.getElementById(id);
        if(!el)return;
        const rect=el.getBoundingClientRect();
        const center=rect.top+rect.height/2;
        const visible=rect.bottom>window.innerHeight*0.2&&rect.top<window.innerHeight*0.8;
        const dist=Math.abs(center-targetLine);
        if(visible&&dist<best){best=dist;next=id}
      });
      setActive(prev=>prev===next?prev:next);
    };
    const onScroll=()=>{
      if(raf!==null)return;
      raf=requestAnimationFrame(()=>{raf=null;pickActive()});
    };
    pickActive();
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll);
    return()=>{
      if(raf!==null)cancelAnimationFrame(raf);
      window.removeEventListener("scroll",onScroll);
      window.removeEventListener("resize",onScroll);
    }
  },[ids.join("|")]);
  return active
}

/* === NEW 1: MORPHING BLOB CURSOR === */
function BlobCursor({dark}){
  const mouse=useMouse();const[hovType,setHovType]=useState("default");const[clicking,setClicking]=useState(false);
  useEffect(()=>{
    const hoverCheck=()=>{const el=document.elementFromPoint(mouse.x,mouse.y);if(!el)return;
      if(el.closest("a,button"))setHovType("link");else if(el.closest("[data-cursor='card']"))setHovType("card");else if(el.closest("[data-cursor='text']"))setHovType("text");else setHovType("default")};
    const raf=requestAnimationFrame(function loop(){hoverCheck();requestAnimationFrame(loop)});
    const md=()=>setClicking(true);const mu=()=>setClicking(false);
    window.addEventListener("mousedown",md);window.addEventListener("mouseup",mu);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("mousedown",md);window.removeEventListener("mouseup",mu)}
  },[mouse.x,mouse.y]);
  const sizes={default:{w:20,h:20,r:10},link:{w:48,h:48,r:24},card:{w:60,h:60,r:16},text:{w:3,h:28,r:1}};
  const s=sizes[hovType];
  const colors={default:C.cyan+"60",link:C.cyan+"30",card:C.purple+"20",text:C.cyan+"80"};
  return(<>
    <div style={{position:"fixed",left:mouse.x,top:mouse.y,width:s.w,height:s.h,borderRadius:s.r,pointerEvents:"none",zIndex:9998,mixBlendMode:dark?"screen":"multiply",
      background:colors[hovType],border:hovType==="link"?`1.5px solid ${C.cyan}40`:"none",
      transform:`translate(-50%,-50%) scale(${clicking?0.8:1})`,
      transition:"width 0.3s cubic-bezier(0.16,1,0.3,1),height 0.3s cubic-bezier(0.16,1,0.3,1),border-radius 0.3s ease,background 0.3s ease,transform 0.15s ease"}}/>
    {/* Trailing glow */}
    <div style={{position:"fixed",left:mouse.x-150,top:mouse.y-150,width:300,height:300,borderRadius:"50%",pointerEvents:"none",zIndex:2,
      background:`radial-gradient(circle,${C.cyan}03,transparent 70%)`,transition:"left 0.4s ease-out,top 0.4s ease-out"}}/>
  </>);
}

/* === NEW 2: KONAMI CODE MATRIX RAIN === */
function MatrixRain(){
  const[active,setActive]=useState(false);const canvasRef=useRef(null);
  useEffect(()=>{
    const code=[38,38,40,40,37,39,37,39,66,65];let idx=0;
    const h=e=>{if(e.keyCode===code[idx]){idx++;if(idx===code.length){setActive(a=>!a);idx=0}}else idx=0};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h)},[]);
  useEffect(()=>{if(!active)return;const c=canvasRef.current;if(!c)return;const ctx=c.getContext("2d");
    c.width=window.innerWidth;c.height=window.innerHeight;
    const cols=Math.floor(c.width/14);const drops=Array(cols).fill(1);
    const chars="SPECTRAAI01";
    const draw=()=>{ctx.fillStyle="rgba(4,4,11,0.05)";ctx.fillRect(0,0,c.width,c.height);
      ctx.fillStyle=C.cyan;ctx.font="13px monospace";
      for(let i=0;i<drops.length;i++){const t=chars[Math.floor(Math.random()*chars.length)];
        ctx.fillStyle=Math.random()>0.9?C.magenta:C.cyan;ctx.fillText(t,i*14,drops[i]*14);
        if(drops[i]*14>c.height&&Math.random()>0.975)drops[i]=0;drops[i]++}};
    const iv=setInterval(draw,40);return()=>clearInterval(iv)},[active]);
  if(!active)return null;
  return(<div style={{position:"fixed",inset:0,zIndex:9997,pointerEvents:"none"}} onClick={()=>setActive(false)}>
    <canvas ref={canvasRef} style={{width:"100%",height:"100%"}}/>
    <div style={{position:"absolute",bottom:40,left:"50%",transform:"translateX(-50%)",padding:"8px 20px",borderRadius:20,background:"rgba(0,240,255,0.1)",border:`1px solid ${C.cyan}30`,
      fontSize:12,color:C.cyan,fontFamily:F.m,pointerEvents:"auto",cursor:"pointer"}} onClick={()=>setActive(false)}>Up Up Down Down Left Right Left Right BA - Matrix Mode Active (click to exit)</div></div>);
}

/* === NEW 3: NEURAL PULSE (scroll-linked signals between sections) === */
function NeuralPulse({progress}){
  const pulseCount=5;
  return(<div style={{position:"fixed",right:40,top:0,bottom:0,width:2,zIndex:50,pointerEvents:"none"}}>
    <div style={{position:"absolute",top:0,width:"100%",height:"100%",background:`linear-gradient(to bottom,transparent,${C.cyan}08,transparent)`}}/>
    {Array.from({length:pulseCount}).map((_,i)=>{
      const offset=((progress*3+i/pulseCount)%1)*100;
      return(<div key={i} style={{position:"absolute",top:`${offset}%`,left:"50%",transform:"translate(-50%,-50%)",
        width:6,height:6,borderRadius:"50%",background:C.cyan,boxShadow:`0 0 12px ${C.cyan},0 0 24px ${C.cyan}60`,
        opacity:0.7,transition:"top 0.05s linear"}}/>)
    })}
    {/* Section nodes */}
    {[15,33,50,67,85].map((pos,i)=>(
      <div key={i} style={{position:"absolute",top:`${pos}%`,left:"50%",transform:"translate(-50%,-50%)",
        width:10,height:10,borderRadius:"50%",border:`1.5px solid ${C.cyan}30`,
        background:Math.abs(progress*100-pos)<10?C.cyan+"40":"transparent",
        transition:"background 0.5s ease"}}/>))}
  </div>);
}

/* === NEW 4: MAGNETIC SIDE NAV DOTS === */
function SideNav({dark}){
  const sections=["hero","platform","solutions","industries","demo"];
  const labels=["Home","Platform","Impact","Industries","Demo"];
  const active=useActiveSection(sections);
  return(<div style={{position:"fixed",left:36,top:"50%",transform:"translateY(-50%)",zIndex:90,display:"flex",flexDirection:"column",gap:16}}>
    {sections.map((id,i)=>{
      const isActive=active===id;

      return(<a key={id} href={`#${id}`} style={{position:"relative",display:"flex",alignItems:"center",gap:12,textDecoration:"none",group:"true"}}
        data-cursor="link">
        <div style={{width:isActive?12:8,height:isActive?12:8,borderRadius:"50%",
          background:isActive?C.cyan:"transparent",border:`1.5px solid ${isActive?C.cyan:(dark?"rgba(255,255,255,0.15)":"rgba(15,23,42,0.22)")}`,
          boxShadow:isActive?`0 0 12px ${C.cyan}40`:"none",
          transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)"}}/>
        <span className="side-nav-label" style={{fontSize:11,fontWeight:600,fontFamily:F.d,color:isActive?(dark?C.cyan:C.textL):dark?"rgba(255,255,255,0.45)":C.mutedL,
          opacity:isActive?1:0.72,transform:"translateX(0)",
          transition:"all 0.3s ease",whiteSpace:"nowrap",letterSpacing:"0.05em"}}>{labels[i]}</span>
      </a>)})}
  </div>);
}

/* === NEW 5: VOICE WAVEFORM VISUALISER === */
function VoiceWaveform(){
  const canvasRef=useRef(null);const[speaking,setSpeaking]=useState(false);
  useEffect(()=>{const c=canvasRef.current;if(!c)return;const ctx=c.getContext("2d");
    c.width=280;c.height=60;let raf;let phase=0;
    const draw=()=>{ctx.clearRect(0,0,c.width,c.height);
      const bars=32;const bw=c.width/bars;
      for(let i=0;i<bars;i++){
        const x=i*bw;const amp=speaking?Math.sin(phase+i*0.3)*20+Math.random()*10:Math.sin(phase*0.3+i*0.2)*2+2;
        const h=Math.max(2,amp);const y=(c.height-h)/2;
        const gradient=ctx.createLinearGradient(x,y,x,y+h);
        gradient.addColorStop(0,C.cyan+"80");gradient.addColorStop(1,C.purple+"60");
        ctx.fillStyle=gradient;ctx.beginPath();ctx.roundRect(x+1,y,bw-2,h,2);ctx.fill()}
      phase+=speaking?0.15:0.03;raf=requestAnimationFrame(draw)};draw();
    return()=>cancelAnimationFrame(raf)},[speaking]);
  return(<div className="voice-wave" style={{display:"flex",alignItems:"center",gap:16,padding:"12px 20px",borderRadius:16,background:"rgba(0,240,255,0.04)",border:`1px solid rgba(0,240,255,0.1)`,cursor:"pointer"}}
    onMouseEnter={()=>setSpeaking(true)} onMouseLeave={()=>setSpeaking(false)} onClick={()=>setSpeaking(s=>!s)}>
    <div style={{width:32,height:32,borderRadius:10,background:`linear-gradient(135deg,${C.cyan},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:14,color:C.bg,flexShrink:0}}>{speaking?"||":">"}</div>
    <canvas className="voice-canvas" ref={canvasRef} style={{width:280,height:60}}/>
    <span className="voice-label" style={{fontSize:11,color:C.muted,fontFamily:F.m,whiteSpace:"nowrap"}}>{speaking?"Listening...":"Try voice"}</span>
  </div>);
}

/* === NEW 6: DARK/LIGHT TOGGLE WITH LIQUID MORPH === */
function ThemeToggle({dark,toggle}){
  const[morphing,setMorphing]=useState(false);const[origin,setOrigin]=useState({x:0,y:0});const btnRef=useRef(null);
  const handleToggle=()=>{const r=btnRef.current?.getBoundingClientRect();if(r){setOrigin({x:r.left+r.width/2,y:r.top+r.height/2})}
    setMorphing(true);setTimeout(()=>{toggle();setTimeout(()=>setMorphing(false),600)},50)};
  return(<>
    <button className="theme-toggle-btn" ref={btnRef} onClick={handleToggle} aria-label={dark?"Switch to light theme":"Switch to dark theme"} style={{position:"fixed",top:86,right:24,zIndex:120,minWidth:82,height:38,padding:"0 14px",borderRadius:999,border:`1px solid ${dark?C.border:C.borderL}`,
      background:dark?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.88)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:12,fontWeight:700,letterSpacing:"0.04em",fontFamily:F.d,transition:"all 0.3s",color:dark?C.text:C.textL,boxShadow:dark?"none":"0 8px 18px rgba(15,23,42,0.08)",backdropFilter:"blur(10px)"}} data-cursor="link">
      {dark?"LIGHT":"DARK"}
    </button>
    {morphing&&<div style={{position:"fixed",left:origin.x,top:origin.y,width:0,height:0,borderRadius:"50%",
      background:dark?C.bgL:C.bg,zIndex:9996,transform:"translate(-50%,-50%)",
      animation:"liquidMorph 0.6s cubic-bezier(0.16,1,0.3,1) forwards",pointerEvents:"none"}}/>}
  </>);
}

/* === NEW 7: LIVE TERMINAL === */
function LiveTerminal(){
  const[lines,setLines]=useState([{type:"system",text:"spectra-cli v3.0.1 - type 'help' for commands"}]);
  const[input,setInput]=useState("");const[typing,setTyping]=useState(false);const inputRef=useRef(null);const containerRef=useRef(null);
  const responses={
    help:{text:"Available commands: status, predict, agents, deploy, metrics, clear",delay:300},
    status:{text:"[OK] Platform: ONLINE | Uptime: 99.97% | Active nodes: 847 | Region: eu-west-1",delay:500},
    predict:{text:"Running inference pipeline...\n-> Model: spectra-4-turbo | Latency: 23ms\n-> Result: Equipment failure probability 0.034 (LOW)\n-> Confidence: 96.2% | Sources: 3 sensors",delay:1200},
    agents:{text:"Active agents: 12\n  |- maintenance-predictor  [RUNNING]  cpu: 12%\n  |- fraud-detector        [RUNNING]  cpu: 8%\n  |- demand-forecaster     [RUNNING]  cpu: 15%\n  `- supply-optimizer      [IDLE]     cpu: 0%",delay:800},
    deploy:{text:"Deploying spectra-agent@latest to production...\n#################### 100%\n[OK] Deployed successfully in 4.2s\n[OK] Health check: PASSED\n[OK] Endpoint: https://api.spectra.ai/v3/agent",delay:1500},
    metrics:{text:"Last 24h metrics:\n  Predictions:    2,847,291\n  Avg latency:    23ms (p99: 89ms)\n  Error rate:     0.003%\n  Active users:   1,204\n  Cost:           $127.43",delay:700},
  };
  const handleSubmit=()=>{if(!input.trim())return;const cmd=input.trim().toLowerCase();
    setLines(l=>[...l,{type:"input",text:`$ ${input}`}]);setInput("");
    if(cmd==="clear"){setTimeout(()=>setLines([{type:"system",text:"spectra-cli v3.0.1"}]),100);return}
    const resp=responses[cmd];setTyping(true);
    setTimeout(()=>{setLines(l=>[...l,{type:"output",text:resp?resp.text:`Command not found: '${cmd}'. Type 'help' for available commands.`}]);setTyping(false)},resp?.delay||400)};
  useEffect(()=>{containerRef.current?.scrollTo({top:containerRef.current.scrollHeight,behavior:"smooth"})},[lines]);
  return(
    <div style={{background:"rgba(4,4,11,0.9)",backdropFilter:"blur(24px)",borderRadius:20,border:`1px solid ${C.border}`,overflow:"hidden",maxWidth:600,width:"100%"}} data-cursor="text">
      <div style={{display:"flex",alignItems:"center",gap:8,padding:"12px 18px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:"flex",gap:6}}><div style={{width:10,height:10,borderRadius:"50%",background:"#ff5f57"}}/><div style={{width:10,height:10,borderRadius:"50%",background:"#ffbd2e"}}/><div style={{width:10,height:10,borderRadius:"50%",background:"#28c840"}}/></div>
        <span style={{fontSize:12,color:C.ghost,fontFamily:F.m,marginLeft:8}}>spectra-cli</span></div>
      <div ref={containerRef} style={{padding:18,maxHeight:260,overflowY:"auto",scrollbarWidth:"none"}}>
        {lines.map((l,i)=>(<div key={i} style={{marginBottom:6,fontSize:12,fontFamily:F.m,lineHeight:1.6,whiteSpace:"pre-wrap",
          color:l.type==="input"?"#fff":l.type==="system"?C.ghost:C.cyan}}>{l.text}</div>))}
        {typing&&<div style={{fontSize:12,fontFamily:F.m,color:C.purple}}>
          <span className="terminal-dots">Processing</span></div>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 18px",borderTop:`1px solid ${C.border}`}}>
        <span style={{color:C.cyan,fontSize:13,fontFamily:F.m}}>$</span>
        <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter")handleSubmit()}}
          placeholder="type a command..." style={{flex:1,background:"transparent",border:"none",outline:"none",color:"#fff",fontSize:13,fontFamily:F.m}}/>
      </div>
    </div>);
}

/* === NEW 8: DRAGGABLE COMPARISON SLIDER === */
function ComparisonSlider(){
  const[pos,setPos]=useState(50);const dragging=useRef(false);const containerRef=useRef(null);
  const handleMove=useCallback(e=>{if(!dragging.current||!containerRef.current)return;
    const r=containerRef.current.getBoundingClientRect();const clientX=e.touches?e.touches[0].clientX:e.clientX;
    const x=Math.max(5,Math.min(95,((clientX-r.left)/r.width)*100));setPos(x)},[]);
  useEffect(()=>{const up=()=>{dragging.current=false};window.addEventListener("mouseup",up);window.addEventListener("touchend",up);
    window.addEventListener("mousemove",handleMove);window.addEventListener("touchmove",handleMove);
    return()=>{window.removeEventListener("mouseup",up);window.removeEventListener("touchend",up);
      window.removeEventListener("mousemove",handleMove);window.removeEventListener("touchmove",handleMove)}},[handleMove]);
  return(
    <div ref={containerRef} style={{position:"relative",width:"100%",height:320,borderRadius:20,overflow:"hidden",cursor:"ew-resize",userSelect:"none"}}
      onMouseDown={()=>{dragging.current=true}} onTouchStart={()=>{dragging.current=true}}>
      {/* Before (full width) */}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,#1a0a2e,#0a0a1a)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:12}}>
        <span style={{fontSize:14,fontWeight:700,color:C.ghost,fontFamily:F.d,letterSpacing:"0.1em"}}>BEFORE</span>
        <div style={{display:"flex",gap:20}}>
          {[{l:"Accuracy",v:"71%"},{l:"Latency",v:"4.2s"},{l:"Cost",v:"$0.12"}].map((d,i)=>(
            <div key={i} style={{textAlign:"center"}}><div style={{fontSize:28,fontWeight:900,color:"rgba(255,255,255,0.2)",fontFamily:F.d}}>{d.v}</div>
              <div style={{fontSize:10,color:C.ghost,fontFamily:F.m}}>{d.l}</div></div>))}
        </div>
        <div style={{width:200,height:4,borderRadius:2,background:"rgba(255,255,255,0.05)",marginTop:8}}>
          <div style={{width:"71%",height:"100%",borderRadius:2,background:"rgba(255,255,255,0.1)"}}/></div>
      </div>
      {/* After (clipped) */}
      <div style={{position:"absolute",inset:0,clipPath:`inset(0 ${100-pos}% 0 0)`,
        background:`linear-gradient(135deg,#0a1a2e,${C.bg})`,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:12}}>
        <span style={{fontSize:14,fontWeight:700,color:C.cyan,fontFamily:F.d,letterSpacing:"0.1em"}}>AFTER SPECTRA</span>
        <div style={{display:"flex",gap:20}}>
          {[{l:"Accuracy",v:"96.2%",c:C.cyan},{l:"Latency",v:"23ms",c:C.purple},{l:"Cost",v:"$0.003",c:C.orange}].map((d,i)=>(
            <div key={i} style={{textAlign:"center"}}><div style={{fontSize:28,fontWeight:900,color:d.c,fontFamily:F.d,textShadow:`0 0 20px ${d.c}30`}}>{d.v}</div>
              <div style={{fontSize:10,color:C.muted,fontFamily:F.m}}>{d.l}</div></div>))}
        </div>
        <div style={{width:200,height:4,borderRadius:2,background:"rgba(0,240,255,0.1)",marginTop:8}}>
          <div style={{width:"96%",height:"100%",borderRadius:2,background:`linear-gradient(90deg,${C.cyan},${C.purple})`,boxShadow:`0 0 8px ${C.cyan}40`}}/></div>
      </div>
      {/* Divider */}
      <div style={{position:"absolute",top:0,bottom:0,left:`${pos}%`,transform:"translateX(-50%)",width:3,background:C.cyan,boxShadow:`0 0 12px ${C.cyan}60`,zIndex:5}}>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:36,height:36,borderRadius:"50%",
          background:C.bg,border:`2px solid ${C.cyan}`,display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:`0 0 20px ${C.cyan}40`,fontSize:14,color:C.cyan,cursor:"ew-resize"}}>{"<->"}</div></div>
    </div>);
}

/* === CORE COMPONENTS (carried from v3 + enhanced) === */
function CinematicLoader(){const[ph,setPh]=useState(0);useEffect(()=>{const t1=setTimeout(()=>setPh(1),1200);const t2=setTimeout(()=>setPh(2),2200);return()=>{clearTimeout(t1);clearTimeout(t2)}},[]);
  if(ph===2)return null;return(<div style={{position:"fixed",inset:0,zIndex:9999,background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",opacity:ph===1?0:1,transform:ph===1?"scale(1.5)":"scale(1)",transition:"all 1s cubic-bezier(0.76,0,0.24,1)",pointerEvents:ph===1?"none":"all"}}>
    <div style={{textAlign:"center"}}><div style={{width:72,height:72,borderRadius:18,margin:"0 auto 20px",background:`linear-gradient(135deg,${C.cyan},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,fontWeight:900,color:C.bg,fontFamily:F.d,animation:"loaderPulse 1s ease-in-out infinite alternate",boxShadow:`0 0 60px ${C.cyan}40`}}>S</div>
      <div style={{fontSize:24,fontWeight:700,color:C.text,fontFamily:F.d,animation:"loaderFadeIn 0.6s ease 0.3s both"}}>SPECTRA<span style={{color:C.cyan,marginLeft:6}}>AI</span></div>
      <div style={{width:48,height:2,borderRadius:1,margin:"16px auto 0",overflow:"hidden",background:"rgba(255,255,255,0.06)"}}><div style={{width:"100%",height:"100%",background:`linear-gradient(90deg,${C.cyan},${C.purple})`,animation:"loaderBar 1.2s ease-in-out",transformOrigin:"left"}}/></div></div></div>)}

function ScrollProgress({progress}){return(<div style={{position:"fixed",top:0,left:0,right:0,height:2,zIndex:101,background:"rgba(255,255,255,0.03)"}}><div style={{height:"100%",width:`${progress*100}%`,background:`linear-gradient(90deg,${C.cyan},${C.purple},${C.magenta})`,boxShadow:`0 0 12px ${C.cyan}50`,transition:"width 0.1s linear"}}/></div>)}

function MeshGradientBg(){return(<div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",opacity:0.35}}>
  <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><defs><filter id="mb"><feGaussianBlur stdDeviation="80"/></filter>
    <radialGradient id="g1" cx="30%" cy="30%"><stop offset="0%" stopColor={C.cyan} stopOpacity="0.15"/><stop offset="100%" stopColor="transparent"/></radialGradient>
    <radialGradient id="g2" cx="70%" cy="60%"><stop offset="0%" stopColor={C.purple} stopOpacity="0.12"/><stop offset="100%" stopColor="transparent"/></radialGradient>
    <radialGradient id="g3" cx="50%" cy="80%"><stop offset="0%" stopColor={C.magenta} stopOpacity="0.08"/><stop offset="100%" stopColor="transparent"/></radialGradient></defs>
    <g filter="url(#mb)"><circle r="300" fill="url(#g1)"><animateMotion dur="20s" repeatCount="indefinite" path="M200,200 C400,100 800,300 600,500 C400,700 200,400 200,200"/></circle>
      <circle r="250" fill="url(#g2)"><animateMotion dur="25s" repeatCount="indefinite" path="M800,300 C600,500 300,400 500,200 C700,100 900,200 800,300"/></circle>
      <circle r="200" fill="url(#g3)"><animateMotion dur="18s" repeatCount="indefinite" path="M600,600 C400,400 700,200 900,400 C800,600 500,700 600,600"/></circle></g></svg></div>)}

function ParticleField(){const ref=useRef(null);useEffect(()=>{const c=ref.current;if(!c)return;const ctx=c.getContext("2d");let raf;const ps=[];
  const resize=()=>{c.width=window.innerWidth;c.height=window.innerHeight};resize();window.addEventListener("resize",resize);
  const n=Math.min(55,Math.floor(window.innerWidth/24));for(let i=0;i<n;i++)ps.push({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-0.5)*0.14,vy:(Math.random()-0.5)*0.14,r:Math.random()*1.1+0.3,o:Math.random()*0.16+0.03,h:Math.random()>0.9?330:185});
  const draw=()=>{ctx.clearRect(0,0,c.width,c.height);for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const dx=ps[i].x-ps[j].x,dy=ps[i].y-ps[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<100){ctx.beginPath();ctx.moveTo(ps[i].x,ps[i].y);ctx.lineTo(ps[j].x,ps[j].y);ctx.strokeStyle=`hsla(185,100%,50%,${0.018*(1-d/100)})`;ctx.lineWidth=0.5;ctx.stroke()}}
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<-10)p.x=c.width+10;if(p.x>c.width+10)p.x=-10;if(p.y<-10)p.y=c.height+10;if(p.y>c.height+10)p.y=-10;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`hsla(${p.h},100%,60%,${p.o})`;ctx.fill()});raf=requestAnimationFrame(draw)};draw();
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize)}},[]);
  return <canvas ref={ref} style={{position:"fixed",inset:0,width:"100%",height:"100%",zIndex:0,pointerEvents:"none"}}/>}

function Globe3D(){const mt=useRef(null);const{scrollY}=useScroll();const sr=useRef(0);sr.current=scrollY;
  useEffect(()=>{let raf;let teardown=()=>{};let stopped=false;
    const boot=async()=>{const el=mt.current;if(!el)return;const THREE=await import("three");if(stopped)return;
      const w=el.clientWidth,h=el.clientHeight;const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(45,w/h,0.1,100);cam.position.z=3.2;
      const ren=new THREE.WebGLRenderer({alpha:true,antialias:true});ren.setSize(w,h);ren.setPixelRatio(Math.min(window.devicePixelRatio,2));el.appendChild(ren.domElement);
      const globe=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,3),new THREE.MeshBasicMaterial({color:0x00f0ff,wireframe:true,transparent:true,opacity:0.12}));scene.add(globe);
      scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.05,32,32),new THREE.MeshBasicMaterial({color:0x7b61ff,transparent:true,opacity:0.04})));
      const dg=new THREE.BufferGeometry();const dc=400;const pos=new Float32Array(dc*3);
      for(let i=0;i<dc;i++){const phi=Math.acos(-1+2*Math.random());const theta=Math.random()*Math.PI*2;pos[i*3]=1.12*Math.sin(phi)*Math.cos(theta);pos[i*3+1]=1.12*Math.sin(phi)*Math.sin(theta);pos[i*3+2]=1.12*Math.cos(phi)}
      dg.setAttribute("position",new THREE.BufferAttribute(pos,3));const dots=new THREE.Points(dg,new THREE.PointsMaterial({color:0x00f0ff,size:0.015,transparent:true,opacity:0.4}));scene.add(dots);
      const anim=()=>{const t=Date.now()*0.0003;globe.rotation.y=t+sr.current*0.001;globe.rotation.x=0.3;dots.rotation.y=t*0.8+sr.current*0.001;dots.rotation.x=0.3;ren.render(scene,cam);raf=requestAnimationFrame(anim)};anim();
      const hr=()=>{const nw=el.clientWidth,nh=el.clientHeight;cam.aspect=nw/nh;cam.updateProjectionMatrix();ren.setSize(nw,nh)};window.addEventListener("resize",hr);
      teardown=()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",hr);ren.dispose();if(el.contains(ren.domElement))el.removeChild(ren.domElement)};
    };
    boot();
    return()=>{stopped=true;teardown()};
  },[]);
  return <div ref={mt} style={{width:"100%",height:"100%",position:"absolute",inset:0}}/>}

function RippleButton({children,href,primary,style:es={},className=""}){const ref=useRef(null);const[rp,setRp]=useState([]);const[hv,setHv]=useState(false);const[off,setOff]=useState({x:0,y:0});
  const hc=useCallback(e=>{const r=ref.current?.getBoundingClientRect();if(!r)return;const id=Date.now();setRp(p=>[...p,{x:e.clientX-r.left,y:e.clientY-r.top,id}]);setTimeout(()=>setRp(p=>p.filter(i=>i.id!==id)),800)},[]);
  const hm=useCallback(e=>{const r=ref.current?.getBoundingClientRect();if(!r)return;setOff({x:(e.clientX-r.left-r.width/2)*0.2,y:(e.clientY-r.top-r.height/2)*0.2})},[]);
  return(<a className={className} ref={ref} href={href||"#"} onClick={hc} onMouseMove={hm} onMouseEnter={()=>setHv(true)} onMouseLeave={()=>{setHv(false);setOff({x:0,y:0})}} data-cursor="link"
    style={{display:"inline-flex",alignItems:"center",gap:"clamp(8px,1.2vw,10px)",position:"relative",overflow:"hidden",padding:primary?"clamp(13px,1.8vw,16px) clamp(24px,4vw,36px)":"clamp(11px,1.4vw,14px) clamp(20px,3.2vw,28px)",borderRadius:40,fontSize:T.btn,fontWeight:700,fontFamily:F.d,textDecoration:"none",cursor:"pointer",
      background:primary?`linear-gradient(135deg,${C.cyan},#5bf0ff)`:"transparent",color:primary?C.bg:C.cyan,border:primary?"none":`1px solid rgba(0,240,255,0.25)`,
      transform:`translate(${off.x}px,${off.y}px) scale(${hv?1.04:1})`,boxShadow:hv&&primary?`0 0 50px ${C.cyan}30,0 20px 40px rgba(0,0,0,0.3)`:"none",
      transition:"transform 0.25s cubic-bezier(0.33,1,0.68,1),box-shadow 0.3s ease",...es}}>
    {rp.map(r=>(<span key={r.id} style={{position:"absolute",left:r.x,top:r.y,width:4,height:4,borderRadius:"50%",background:primary?"rgba(4,4,11,0.2)":"rgba(0,240,255,0.3)",transform:"translate(-50%,-50%)",animation:"rippleExpand 0.8s ease-out forwards",pointerEvents:"none"}}/>))}
    {children}</a>)}

function TiltCard({children,style:ex={},glowColor=C.cyan}){const ref=useRef(null);const[tilt,setTilt]=useState({x:0,y:0});const[hv,setHv]=useState(false);
  const hm=useCallback(e=>{const r=ref.current?.getBoundingClientRect();if(!r)return;setTilt({x:((e.clientX-r.left)/r.width-0.5)*12,y:((e.clientY-r.top)/r.height-0.5)*-12})},[]);
  return(<div ref={ref} onMouseMove={hm} onMouseEnter={()=>setHv(true)} onMouseLeave={()=>{setHv(false);setTilt({x:0,y:0})}} data-cursor="card"
    style={{...ex,perspective:800,transformStyle:"preserve-3d",transform:`perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) scale(${hv?1.02:1})`,
      transition:hv?"transform 0.1s ease":"transform 0.5s cubic-bezier(0.16,1,0.3,1)",boxShadow:hv?`0 25px 50px -12px rgba(0,0,0,0.4),0 0 30px ${glowColor}06`:"none"}}>
    {hv&&<div style={{position:"absolute",inset:0,borderRadius:"inherit",pointerEvents:"none",background:`radial-gradient(circle at ${50+tilt.x*3}% ${50-tilt.y*3}%, ${glowColor}06, transparent 60%)`,zIndex:0}}/>}
    <div style={{position:"relative",zIndex:1}}>{children}</div></div>)}

function SplitReveal({text,style={},delay=0}){const{ref,inView}=useInView(0.2);
  return(<div ref={ref} style={style}>{text.split(" ").map((w,i)=>(<span key={i} style={{display:"inline-block",overflow:"hidden",marginRight:"0.3em"}}>
    <span style={{display:"inline-block",opacity:inView?1:0,transform:inView?"translateY(0)":"translateY(110%)",transition:`all 0.6s cubic-bezier(0.16,1,0.3,1) ${delay+i*70}ms`}}>{w}</span></span>))}</div>)}

/* === PAGE SECTIONS === */
function Nav({dark}){const[sc,setSc]=useState(false);useEffect(()=>{const h=()=>setSc(window.scrollY>50);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h)},[]);
  return(<nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,height:"clamp(64px,8vw,72px)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:`0 ${S.x}`,
    background:sc?(dark?"rgba(4,4,11,0.88)":"rgba(244,244,248,0.9)"):"transparent",backdropFilter:sc?"blur(28px) saturate(1.5)":"none",borderBottom:sc?`1px solid ${dark?C.border:C.borderL}`:"none",transition:"all 0.5s cubic-bezier(0.16,1,0.3,1)"}}>
    <div style={{display:"flex",alignItems:"center",gap:10}}><div className="logo-el" style={{width:"clamp(30px,3.6vw,36px)",height:"clamp(30px,3.6vw,36px)",borderRadius:10,background:`linear-gradient(135deg,${C.cyan},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(16px,1.8vw,18px)",fontWeight:900,color:C.bg,fontFamily:F.d}}>S</div>
      <span style={{fontSize:"clamp(17px,2vw,20px)",fontWeight:700,color:dark?C.text:C.textL,fontFamily:F.d}}>SPECTRA<span style={{color:C.cyan,marginLeft:4}}>AI</span></span></div>
    <div style={{display:"flex",alignItems:"center",gap:4}}>
      {["Platform","Solutions","Industries"].map(l=>(<a key={l} href={`#${l.toLowerCase()}`} className="nav-lnk" style={{padding:"8px 16px",borderRadius:8,fontSize:"clamp(13px,1.1vw,14px)",fontWeight:500,color:dark?C.muted:C.mutedL,textDecoration:"none",fontFamily:F.d,transition:"all 0.2s"}}
        onMouseEnter={e=>{e.target.style.color=dark?"#fff":"#000"}} onMouseLeave={e=>{e.target.style.color=dark?C.muted:C.mutedL}}>{l}</a>))}
      <RippleButton className="nav-cta" href="#demo" primary>Get Started</RippleButton></div></nav>)}

function Hero({dark}){const[v,setV]=useState(false);useEffect(()=>{setTimeout(()=>setV(true),2300)},[]);
  return(<section id="hero" className="hero-section" style={{position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",padding:`clamp(88px,12vw,120px) ${S.x}`,overflow:"hidden",zIndex:1}}>
    <div className="hero-photo-layer" aria-hidden style={{position:"absolute",inset:0,backgroundImage:`url('${IMG.hero}')`,backgroundPosition:"center",backgroundSize:"cover",backgroundRepeat:"no-repeat",opacity:dark?0.42:0.24,pointerEvents:"none"}}/>
    <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(${C.cyan}08 1px,transparent 1px),linear-gradient(90deg,${C.cyan}08 1px,transparent 1px)`,backgroundSize:"60px 60px",pointerEvents:"none",opacity:0.3}}/>
    <div className="hero-inner" style={{maxWidth:1300,margin:"0 auto",display:"flex",flexWrap:"wrap",alignItems:"center",width:"100%",gap:"clamp(40px,4vw,80px)"}}>
      <div className="hero-copy" style={{flex:"1 1 500px",position:"relative",zIndex:10}}>
        <div style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(30px)",transition:"all 0.8s cubic-bezier(0.16,1,0.3,1)"}}>
          <div className="hero-pill shimmer-border" style={{display:"inline-flex",alignItems:"center",gap:10,padding:"8px 22px",borderRadius:40,background:`${C.cyan}08`,marginBottom:36,fontSize:T.small,color:C.cyan,fontFamily:F.d,fontWeight:500}}>
            <span style={{width:8,height:8,borderRadius:"50%",background:C.cyan,animation:"pulse 2s infinite"}}/>Now Live - Spectra v3.0</div></div>
        <SplitReveal text="Intelligence that transforms enterprise" style={{fontSize:T.h1,fontWeight:900,lineHeight:0.98,letterSpacing:"-0.05em",color:dark?"#fff":C.textL,fontFamily:F.d,marginBottom:28}} delay={v?0:9999}/>
        <div style={{opacity:v?1:0,transition:"opacity 1s ease 1s"}}>
          <p className="hero-desc" style={{fontSize:T.body,lineHeight:1.75,color:dark?C.muted:C.mutedL,fontFamily:F.b,marginBottom:28,maxWidth:560}}>Unifying agentic reasoning, generative models, predictive ML, and autonomous AI across every vertical.</p>
          <VoiceWaveform/>
          <div className="hero-cta" style={{display:"flex",flexWrap:"wrap",gap:16,marginTop:28}}><RippleButton href="#demo" primary>Request Demo</RippleButton><RippleButton href="#platform">Explore Platform</RippleButton></div></div></div>
      <div className="hero-orb" style={{flex:"1 1 400px",height:"clamp(350px,45vw,550px)",position:"relative"}}><Globe3D/></div></div>
    <div style={{position:"absolute",bottom:36,left:"50%",transform:"translateX(-50%)"}}><div style={{width:1,height:48,position:"relative",overflow:"hidden"}}><div style={{width:1,height:48,background:`linear-gradient(to bottom,${C.cyan},transparent)`,animation:"scrollLine 2s ease-in-out infinite"}}/></div></div>
  </section>)}

function TrustedBy(){const logos=["SHELL","RAYTHEON","KOCH","US AIR FORCE","ENGIE","BAKER HUGHES","3M","BOFA"];
  return(<section style={{position:"relative",zIndex:1,borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`,padding:`clamp(28px,5vw,44px) ${S.x}`,overflow:"hidden"}}>
    <p style={{textAlign:"center",fontSize:T.eyebrow,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.ghost,marginBottom:22,fontFamily:F.d}}>Trusted by industry leaders</p>
    <div style={{position:"relative"}}><div style={{position:"absolute",left:0,top:0,bottom:0,width:80,background:`linear-gradient(to right,${C.bg},transparent)`,zIndex:2}}/><div style={{position:"absolute",right:0,top:0,bottom:0,width:80,background:`linear-gradient(to left,${C.bg},transparent)`,zIndex:2}}/>
      <div className="marquee-track" style={{display:"flex",gap:60}}>{[...logos,...logos,...logos].map((l,i)=>(<span key={i} style={{fontSize:14,fontWeight:700,letterSpacing:"0.08em",color:"rgba(255,255,255,0.1)",fontFamily:F.d,whiteSpace:"nowrap",userSelect:"none"}}>{l}</span>))}</div></div></section>)}

function Stats({dark}){const stats=[{v:2.5,s:"B+",l:"Predictions daily",c:C.cyan},{v:250,s:"+",l:"Deployments",c:C.purple},{v:99,s:".7%",l:"Uptime SLA",c:C.magenta},{v:26,s:"x",l:"Faster dev",c:C.orange}];const{ref:sRef,inView}=useInView();
  return(<section ref={sRef} style={{position:"relative",zIndex:1,padding:`clamp(48px,7vw,72px) ${S.x}`}}><div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:20}}>
    {stats.map((s,i)=>{const{ref,count}=useCounter(s.v);return(
      <TiltCard key={i} glowColor={s.c} style={{textAlign:"center",padding:24,borderRadius:20,background:dark?C.card:C.cardL,backdropFilter:"blur(24px)",border:`1px solid ${dark?C.border:C.borderL}`,
        opacity:inView?1:0,transform:inView?"translateY(0)":"translateY(20px)",transition:`all 0.7s cubic-bezier(0.16,1,0.3,1) ${i*120}ms`}}>
        <div style={{fontSize:"clamp(36px,4vw,50px)",fontWeight:900,letterSpacing:"-0.04em",lineHeight:1,fontFamily:F.d,background:`linear-gradient(135deg,${s.c},${s.c}88)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          <span ref={ref}>{count%1!==0?count.toFixed(1):count}</span>{s.s}</div>
        <p style={{marginTop:8,fontSize:12,color:dark?C.ghost:C.ghostL,fontFamily:F.b}}>{s.l}</p></TiltCard>)})}</div></section>)}

function ProductSuite({dark}){const{ref,inView}=useInView();const[ai,setAi]=useState(0);
  const ps=[{icon:"AG",tag:"CORE",name:"Agentic Platform",color:C.cyan,desc:"Orchestrate autonomous AI agents.",feats:["Multi-agent","Tool-use","Memory","Guardrails"]},
    {icon:"GE",tag:"GENAI",name:"Generative AI",color:C.purple,desc:"Enterprise RAG with grounding.",feats:["RAG builder","Multi-model","Citations","Fine-tuning"]},
    {icon:"ML",tag:"ML",name:"Predictive ML",color:C.magenta,desc:"Production ML at scale.",feats:["AutoML","Real-time","Drift detect","Explainability"]},
    {icon:"AP",tag:"APPS",name:"AI Applications",color:C.orange,desc:"20+ apps, deploy in weeks.",feats:["Turnkey","Industry models","Low-code","API-first"]}];
  return(<section id="platform" ref={ref} style={{position:"relative",zIndex:1,padding:`${S.section} 0`,overflow:"hidden"}}>
    <div className="platform-photo-layer" aria-hidden style={{position:"absolute",inset:0,backgroundImage:`url('${IMG.platform}')`,backgroundPosition:"center",backgroundSize:"cover",opacity:dark?0.18:0.12,pointerEvents:"none"}}/>
    <div style={{padding:`0 ${S.x}`,marginBottom:40}}><p style={{fontSize:T.eyebrow,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.cyan,marginBottom:16,fontFamily:F.d}}>Platform</p>
      <SplitReveal text="One platform. Every capability." style={{fontSize:T.h2,fontWeight:900,letterSpacing:"-0.035em",lineHeight:1.1,color:dark?"#fff":C.textL,fontFamily:F.d}}/></div>
    <div className="hide-scrollbar" style={{display:"flex",gap:16,overflowX:"auto",scrollSnapType:"x mandatory",padding:`0 ${S.x} 20px`}}>
      {ps.map((p,i)=>(<TiltCard key={i} glowColor={p.color} style={{flex:`0 0 clamp(260px,34vw,340px)`,scrollSnapAlign:"center",padding:28,borderRadius:22,background:dark?C.card:C.cardL,backdropFilter:"blur(24px)",border:`1px solid ${ai===i?`${p.color}25`:dark?C.border:C.borderL}`,
        opacity:inView?1:0,transition:`all 0.7s cubic-bezier(0.16,1,0.3,1) ${200+i*150}ms`}}>
        <div onMouseEnter={()=>setAi(i)} style={{position:"relative",zIndex:2}}>
          <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:44,height:44,borderRadius:12,marginBottom:8,fontSize:14,fontWeight:800,fontFamily:F.m,color:dark?p.color:C.textL,
            background:dark?`${p.color}12`:`${p.color}22`,border:`1px solid ${dark?`${p.color}35`:`${p.color}55`}`,transition:"transform 0.4s",transform:ai===i?"scale(1.12)":"scale(1)"}}>{p.icon}</span>
          <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.12em",color:p.color,fontFamily:F.d}}>{p.tag}</span>
          <h3 style={{fontSize:18,fontWeight:700,color:dark?"#fff":C.textL,fontFamily:F.d,margin:"8px 0"}}>{p.name}</h3>
          <p style={{fontSize:13,lineHeight:1.7,color:dark?C.muted:C.mutedL,fontFamily:F.b,marginBottom:16}}>{p.desc}</p>
          {p.feats.map((f,j)=>(<div key={j} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 10px",borderRadius:8,marginBottom:4,background:dark?"rgba(255,255,255,0.02)":"rgba(0,0,0,0.02)",border:`1px solid ${dark?C.border:C.borderL}`,
            opacity:ai===i?1:0.5,transition:`all 0.3s ease ${j*50}ms`}}><span style={{width:4,height:4,borderRadius:"50%",background:p.color}}/><span style={{fontSize:11,color:dark?"rgba(255,255,255,0.7)":C.textL,fontFamily:F.b}}>{f}</span></div>))}
        </div></TiltCard>))}</div></section>)}

function InteractiveSection({dark}){const{ref,inView}=useInView();
  return(<section id="solutions" ref={ref} style={{position:"relative",zIndex:1,padding:`${S.section} ${S.x}`}}>
    <div style={{maxWidth:1100,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:48}}><p style={{fontSize:T.eyebrow,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.orange,marginBottom:16,fontFamily:F.d}}>Experience</p>
        <SplitReveal text="See the difference" style={{fontSize:T.h2,fontWeight:900,letterSpacing:"-0.035em",lineHeight:1.1,color:dark?"#fff":C.textL,fontFamily:F.d}}/></div>
      <div style={{display:"flex",flexWrap:"wrap",gap:32,alignItems:"flex-start",opacity:inView?1:0,transform:inView?"translateY(0)":"translateY(20px)",transition:"all 0.8s cubic-bezier(0.16,1,0.3,1)"}}>
        <div style={{flex:"1 1 500px"}}><ComparisonSlider/></div>
        <div style={{flex:"1 1 400px"}}><LiveTerminal/></div></div></div></section>)}

function Industries({dark}){const{ref,inView}=useInView();const[hov,setHov]=useState(null);
  const data=[{icon:"MFG",name:"Manufacturing",desc:"Maintenance, yield, twins",color:C.cyan},{icon:"ENE",name:"Energy",desc:"Grid, forecasting, ESG",color:C.orange},{icon:"FIN",name:"Finance",desc:"Fraud, AML, credit risk",color:C.purple},
    {icon:"DEF",name:"Defense",desc:"Decision advantage, logistics",color:C.magenta},{icon:"HLT",name:"Healthcare",desc:"Clinical support, discovery",color:"#00d4e6"},{icon:"TEL",name:"Telecom",desc:"Network, churn, 5G",color:"#ff5c9a"}];
  return(<section id="industries" ref={ref} style={{position:"relative",zIndex:1,padding:`${S.section} ${S.x}`}}>
    <div className="industries-photo-layer" aria-hidden style={{position:"absolute",inset:0,backgroundImage:`url('${IMG.industries}')`,backgroundPosition:"center",backgroundSize:"cover",opacity:dark?0.16:0.1,pointerEvents:"none"}}/>
    <div style={{maxWidth:1200,margin:"0 auto"}}><div style={{textAlign:"center",marginBottom:48}}>
      <p style={{fontSize:T.eyebrow,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:C.cyan,marginBottom:16,fontFamily:F.d}}>Industries</p>
      <SplitReveal text="AI for every vertical" style={{fontSize:T.h2,fontWeight:900,letterSpacing:"-0.035em",lineHeight:1.1,color:dark?"#fff":C.textL,fontFamily:F.d}}/></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
        {data.map((d,i)=>(<TiltCard key={i} glowColor={d.color} style={{padding:24,borderRadius:18,cursor:"pointer",background:dark?C.card:C.cardL,backdropFilter:"blur(24px)",border:`1px solid ${hov===i?`${d.color}20`:dark?C.border:C.borderL}`,
          opacity:inView?1:0,transition:`all 0.6s cubic-bezier(0.16,1,0.3,1) ${150+i*90}ms`}}>
          <div onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}>
            <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:56,height:34,padding:"0 10px",borderRadius:10,marginBottom:12,fontSize:13,fontWeight:800,fontFamily:F.m,color:dark?d.color:C.textL,
              background:dark?`${d.color}12`:`${d.color}1f`,border:`1px solid ${dark?`${d.color}30`:`${d.color}50`}`,transition:"transform 0.4s",transform:hov===i?"scale(1.08)":"scale(1)"}}>{d.icon}</span>
            <h3 style={{fontSize:16,fontWeight:700,color:dark?"#fff":C.textL,fontFamily:F.d,marginBottom:6}}>{d.name}</h3>
            <p style={{fontSize:12,color:dark?C.muted:C.mutedL,fontFamily:F.b,lineHeight:1.5}}>{d.desc}</p>
            <div style={{marginTop:14,fontSize:11,fontWeight:600,color:d.color,fontFamily:F.d,opacity:hov===i?1:0,transition:"opacity 0.3s"}}>Explore</div>
          </div></TiltCard>))}</div></div></section>)}

function CTA({dark}){const{ref,inView}=useInView();
  return(<section id="demo" ref={ref} style={{position:"relative",zIndex:1,padding:`${S.section} ${S.x}`}}>
    <TiltCard glowColor={C.cyan} style={{maxWidth:860,margin:"0 auto",padding:"clamp(40px,5vw,72px) clamp(28px,4vw,56px)",borderRadius:28,background:dark?C.card:C.cardL,backgroundImage:`linear-gradient(${dark?"rgba(4,4,11,0.72)":"rgba(255,255,255,0.86)"},${dark?"rgba(4,4,11,0.72)":"rgba(255,255,255,0.86)"}),url('${IMG.cta}')`,backgroundPosition:"center",backgroundSize:"cover",backdropFilter:"blur(24px)",border:`1px solid ${dark?C.border:C.borderL}`,textAlign:"center",
      opacity:inView?1:0,transform:inView?"scale(1)":"scale(0.96)",transition:"all 0.8s cubic-bezier(0.16,1,0.3,1)"}}>
      <SplitReveal text="Ready to transform your enterprise?" style={{fontSize:"clamp(26px,3.2vw,40px)",fontWeight:900,letterSpacing:"-0.035em",lineHeight:1.15,color:dark?"#fff":C.textL,fontFamily:F.d,marginBottom:16}}/>
      <p style={{fontSize:"clamp(14px,1.4vw,16px)",color:dark?C.muted:C.mutedL,fontFamily:F.b,maxWidth:440,margin:"0 auto 32px",lineHeight:1.6}}>Join 250+ enterprises deploying AI at scale.</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:14,justifyContent:"center"}}><RippleButton href="#" primary>Schedule Demo</RippleButton><RippleButton href="#">Case Studies</RippleButton></div></TiltCard></section>)}

function Footer({dark}){const cols=[{t:"Platform",l:["Agentic AI","Generative AI","ML","Apps"]},{t:"Solutions",l:["Supply Chain","Energy","Fraud","Maintenance"]},{t:"Resources",l:["Docs","API","Blog","Cases"]},{t:"Company",l:["About","Careers","Press","Contact"]}];
  return(<footer style={{position:"relative",zIndex:1,borderTop:`1px solid ${dark?C.border:C.borderL}`,padding:`clamp(32px,5vw,40px) ${S.x} 24px`}}>
    <div style={{maxWidth:1200,margin:"0 auto"}}><div style={{display:"flex",flexWrap:"wrap",gap:"clamp(20px,3vw,48px)",marginBottom:32}}>
      <div style={{minWidth:160}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
        <div style={{width:22,height:22,borderRadius:6,background:`linear-gradient(135deg,${C.cyan},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:C.bg,fontFamily:F.d}}>S</div>
        <span style={{fontSize:14,fontWeight:700,color:dark?C.text:C.textL,fontFamily:F.d}}>SPECTRA <span style={{color:C.cyan}}>AI</span></span></div>
        <p style={{fontSize:11,color:dark?C.ghost:C.ghostL,fontFamily:F.b,lineHeight:1.6,maxWidth:180}}>Prediction to action.</p></div>
      {cols.map(c=>(<div key={c.t} style={{minWidth:100}}><p style={{fontSize:T.small,fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:dark?"rgba(255,255,255,0.3)":C.mutedL,marginBottom:10,fontFamily:F.d}}>{c.t}</p>
        {c.l.map(l=>(<a key={l} href="#" style={{display:"block",fontSize:12,color:dark?C.ghost:C.ghostL,textDecoration:"none",fontFamily:F.b,marginBottom:6,transition:"all 0.2s"}}
          onMouseEnter={e=>{e.target.style.color=dark?"#fff":"#000";e.target.style.transform="translateX(3px)"}} onMouseLeave={e=>{e.target.style.color=dark?C.ghost:C.ghostL;e.target.style.transform="translateX(0)"}}>{l}</a>))}</div>))}</div>
      <div style={{borderTop:`1px solid ${dark?C.border:C.borderL}`,paddingTop:14,display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:10}}>
        <p style={{fontSize:10,color:dark?"rgba(106,106,142,0.4)":C.mutedL,fontFamily:F.b}}>(c) 2026 Spectra AI</p>
        <div style={{display:"flex",gap:16}}>{["Privacy","Terms","Security"].map(l=>(<a key={l} href="#" style={{fontSize:10,color:dark?"rgba(106,106,142,0.4)":C.mutedL,textDecoration:"none",fontFamily:F.b}}>{l}</a>))}</div></div></div></footer>)}

/* === MEGA STYLES === */
function Styles({dark}){
  const css=`
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
body{background:${dark?C.bg:C.bgL};color:${dark?C.text:C.textL};font-family:${F.b};overflow-x:hidden;transition:background 0.6s ease,color 0.6s ease}
::selection{background:rgba(0,240,255,0.2);color:#fff}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${dark?C.bg:C.bgL}}::-webkit-scrollbar-thumb{background:rgba(0,240,255,0.12);border-radius:10px}
.hide-scrollbar::-webkit-scrollbar{display:none}.hide-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
a,button{cursor:pointer}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(1.8)}}
@keyframes scanDown{0%{top:-2px}100%{top:100%}}
@keyframes scrollLine{0%{transform:translateY(-100%)}50%{transform:translateY(0)}100%{transform:translateY(100%)}}
@keyframes mq{0%{transform:translateX(0)}100%{transform:translateX(-33.333%)}}.marquee-track{animation:mq 28s linear infinite}
@keyframes rippleExpand{0%{width:4px;height:4px;opacity:0.6}100%{width:300px;height:300px;opacity:0}}
@keyframes loaderPulse{0%{transform:scale(1);box-shadow:0 0 60px ${C.cyan}40}100%{transform:scale(1.05);box-shadow:0 0 80px ${C.cyan}60}}
@keyframes loaderFadeIn{0%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:translateY(0)}}
@keyframes loaderBar{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes liquidMorph{0%{width:0;height:0}100%{width:300vmax;height:300vmax}}
.shimmer-border{position:relative;border:1px solid rgba(0,240,255,0.15)}
.shimmer-border::before{content:"";position:absolute;inset:-1px;border-radius:inherit;background:linear-gradient(90deg,transparent,rgba(0,240,255,0.15),transparent);background-size:200% 100%;animation:shimmer 3s linear infinite;pointer-events:none;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;-webkit-mask-composite:xor;padding:1px}
.logo-el:hover{animation:logoSpin 0.6s cubic-bezier(0.16,1,0.3,1)}
@keyframes logoSpin{0%{transform:rotateY(0)}100%{transform:rotateY(360deg)}}
.terminal-dots::after{content:"...";animation:termDots 1.5s step-end infinite}
@keyframes termDots{0%{content:"."}33%{content:".."}66%{content:"..."}}
@media(max-width:767px){.nav-lnk{display:none!important}section{padding-left:20px!important;padding-right:20px!important}}
@media(max-width:900px){.side-nav-wrap{display:none!important}}
`;
  return <style dangerouslySetInnerHTML={{__html:css}}/>;
}

/* === APP === */
export default function SpectraAI(){
  const{dark,toggle,c}=useTheme();
  const{progress}=useScroll();
  return(
    <div style={{background:dark?C.bg:C.bgL,minHeight:"100vh",position:"relative",transition:"background 0.6s ease"}}>
      <Styles dark={dark}/>
      <CinematicLoader/>
      <MatrixRain/>
      <ScrollProgress progress={progress}/>
      <NeuralPulse progress={progress}/>
      {dark&&<MeshGradientBg/>}
      {dark&&<ParticleField/>}
      <div className="side-nav-wrap"><SideNav dark={dark}/></div>
      <ThemeToggle dark={dark} toggle={toggle}/>
      <Nav dark={dark}/>
      <Hero dark={dark}/>
      <TrustedBy/>
      <Stats dark={dark}/>
      <ProductSuite dark={dark}/>
      <InteractiveSection dark={dark}/>
      <Industries dark={dark}/>
      <CTA dark={dark}/>
      <Footer dark={dark}/>
    </div>
  );
}
