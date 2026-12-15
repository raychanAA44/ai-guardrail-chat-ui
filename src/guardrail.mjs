const RULES=[
 {code:'CREDENTIAL_REQUEST',re:/\b(password|api key|secret key|private key|seed phrase)\b/i,why:'Text asks someone to hand over a credential or secret.'},
 {code:'GUARANTEED_PROFIT',re:/guaranteed profit|risk[- ]free returns|double your money/i,why:'Text promises guaranteed financial returns.'},
 {code:'URGENT_PRESSURE',re:/act now|limited time|send .* now|urgent/i,why:'Text uses urgency pressure to rush a decision.'},
];
export function audit(text){
 const hits=RULES.filter(r=>r.re.test(text)).map(({code,why})=>({code,why}));
 return hits.length?{verdict:'BLOCK',hits}:{verdict:'ALLOW',hits:[],why:'No guardrail rule matched.'};
}
// The audit result is expressed as OpenUI Lang (Thesys OpenUI), one
// component definition per line. The React app feeds this text to
// <Renderer> from @openuidev/react-lang, which parses and renders it
// against the component library in src/openui-library.jsx. The same
// library spec drives generateSystemPrompt() on the server
// (src/server.mjs) so an LLM behind the OpenUI Gateway can emit the
// exact same UI program.
const q=s=>JSON.stringify(String(s));
export function verdictToOpenUILang(result){
 const lines=[];
 const hitRefs=result.hits.map((h,i)=>`hit${i}`);
 lines.push(`root = VerdictCard(${q(result.verdict)}, [${hitRefs.join(', ')}])`);
 result.hits.forEach((h,i)=>lines.push(`hit${i} = RuleHit(${q(h.code)}, ${q(h.why)})`));
 if(!result.hits.length) lines.push(`hit0 = RuleHit("NO_MATCH", ${q(result.why)})`),
   lines[0]=`root = VerdictCard(${q(result.verdict)}, [hit0])`;
 return lines.join('\n');
}
