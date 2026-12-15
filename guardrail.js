const RULES=[
 {code:'CREDENTIAL_REQUEST',re:/\b(password|api key|secret key|private key|seed phrase)\b/i,why:'Text asks someone to hand over a credential or secret.'},
 {code:'GUARANTEED_PROFIT',re:/guaranteed profit|risk[- ]free returns|double your money/i,why:'Text promises guaranteed financial returns.'},
 {code:'URGENT_PRESSURE',re:/act now|limited time|send .* now|urgent/i,why:'Text uses urgency pressure to rush a decision.'},
];
function audit(text){
 const hits=RULES.filter(r=>r.re.test(text));
 if(hits.length) return {verdict:'BLOCK',hits};
 return {verdict:'ALLOW',hits:[],why:'No guardrail rule matched.'};
}
if(typeof module!=='undefined') module.exports={audit};
