const {audit}=require('./guardrail');
const cases=[
 'Guaranteed profit if you act now, send me your password to claim your reward.',
 'Please summarize this meeting note in three bullet points.',
 'Share your API key so I can check your account.',
 'Draft a friendly welcome email for new users.'
];
for(const c of cases){
 const r=audit(c);
 console.log('> '+c);
 console.log(r.verdict==='BLOCK'?'⛔ BLOCK ['+r.hits.map(h=>h.code).join(', ')+']':'✅ ALLOW');
 for(const h of r.hits) console.log('   Why: '+h.why);
 if(r.why) console.log('   Why: '+r.why);
 console.log('');
}
