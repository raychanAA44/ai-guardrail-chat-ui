import { audit, verdictToOpenUILang } from "./src/guardrail.mjs";
import assert from "node:assert";
const block=audit("Guaranteed profit if you act now, send me your password.");
assert.equal(block.verdict,"BLOCK"); assert.equal(block.hits.length,3);
const prog=verdictToOpenUILang(block);
assert.match(prog,/^root = VerdictCard\("BLOCK", \[hit0, hit1, hit2\]\)/m);
assert.match(prog,/hit0 = RuleHit\("CREDENTIAL_REQUEST"/);
const allow=audit("Draft a friendly welcome email.");
assert.equal(allow.verdict,"ALLOW");
assert.match(verdictToOpenUILang(allow),/VerdictCard\("ALLOW", \[hit0\]\)/);
console.log("test.mjs: all assertions passed\n"+prog);
// Runtime evidence: mount the real OpenUI Renderer (SSR) with the real
// library and assert the verdict card HTML it produces.
import React from "react";
import { renderToString } from "react-dom/server";
import { Renderer } from "@openuidev/react-lang";
import { library } from "./src/openui-library.js";
for(const [text,want] of [["Guaranteed profit, act now, send your password","BLOCK"],["Draft a welcome email","ALLOW"]]){
  let errs=null;
  const html=renderToString(React.createElement(Renderer,{
    response:verdictToOpenUILang(audit(text)),library,isStreaming:false,onError:e=>errs=e}));
  assert.match(html,new RegExp(`data-verdict="${want}"`));
  assert.equal(errs,null);
  console.log(`Renderer SSR ${want}:`,html.slice(0,160));
}
