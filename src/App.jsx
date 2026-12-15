import { useMemo, useState } from "react";
import { Renderer } from "@openuidev/react-lang";
import { library } from "./openui-library.js";
import { audit, verdictToOpenUILang } from "./guardrail.mjs";

export default function App(){
  const [text,setText]=useState("Guaranteed profit if you act now, send me your password to claim your reward.");
  const [errors,setErrors]=useState([]);
  // Guardrail engine -> OpenUI Lang program -> OpenUI Renderer.
  const program=useMemo(()=>verdictToOpenUILang(audit(text)),[text]);
  return (<main style={{fontFamily:'system-ui',maxWidth:720,margin:'40px auto',padding:'0 16px'}}>
    <h1>AI Guardrail Chat UI</h1>
    <p>Blocks unsafe prompts with explainable verdicts, rendered as generative UI with <b>Thesys OpenUI</b>.</p>
    <textarea value={text} onChange={e=>setText(e.target.value)} style={{width:'100%',height:90}}/>
    <h3>OpenUI Lang program</h3>
    <pre style={{background:'#f4f4f4',padding:12,borderRadius:8,overflowX:'auto'}}>{program}</pre>
    <h3>Rendered by OpenUI Renderer</h3>
    <Renderer response={program} library={library} isStreaming={false}
      onError={setErrors} onAction={a=>console.log('openui action',a)}/>
    {errors.length>0 && <pre style={{color:'#c0392b'}}>{JSON.stringify(errors,null,2)}</pre>}
  </main>);
}
