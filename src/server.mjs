// UNVERIFIED optional server path (no THESYS_API_KEY tested yet): route an LLM through the OpenUI Gateway
// (Thesys, OpenAI-compatible) with a system prompt generated from the
// same component library, so the model emits OpenUI Lang that the
// frontend <Renderer> renders. Requires THESYS_API_KEY
// (npx @openuidev/cli@latest generate-api-key). The demo UI works
// without a key: the local guardrail engine emits the OpenUI Lang.
import { generateSystemPrompt } from "@openuidev/lang-core";
export function openuiSystemPrompt(librarySpec){
  return generateSystemPrompt({ cloud:true, library:librarySpec });
}
export async function gatewayVerdict(messages, librarySpec){
  if(!process.env.THESYS_API_KEY) throw new Error("THESYS_API_KEY not set");
  const res=await fetch("https://api.thesys.dev/v1/chat/completions",{
    method:"POST",
    headers:{Authorization:`Bearer ${process.env.THESYS_API_KEY}`,"Content-Type":"application/json"},
    body:JSON.stringify({model:process.env.THESYS_MODEL||"openai/gpt-6.2-sol",stream:false,messages:[
      {role:"system",content:openuiSystemPrompt(librarySpec)},...messages]})});
  if(!res.ok) throw new Error(`OpenUI Gateway ${res.status}`);
  const data=await res.json();
  return data.choices[0].message.content; // OpenUI Lang text for <Renderer>
}
