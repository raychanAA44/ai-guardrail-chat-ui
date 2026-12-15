import React from "react";
import { defineComponent, createLibrary } from "@openuidev/react-lang";
import { z } from "zod/v4";
const h=React.createElement;
export const RuleHit=defineComponent({
 name:"RuleHit",description:"One guardrail rule that fired, with its explainable reason.",
 props:z.object({code:z.string(),why:z.string()}),
 component:({props})=>h("li",{style:{margin:"6px 0"}},h("code",null,props.code)," — Why: ",props.why)});
export const VerdictCard=defineComponent({
 name:"VerdictCard",description:"Guardrail verdict card: BLOCK or ALLOW plus the rule hits behind it.",
 props:z.object({verdict:z.string(),hits:z.array(RuleHit.ref)}),
 component:({props,renderNode})=>h("section",{"data-verdict":props.verdict,style:{border:"2px solid "+(props.verdict==="BLOCK"?"#c0392b":"#1e8449"),borderRadius:12,padding:16,background:"#111",color:"#eee"}},
  h("h2",{style:{margin:"0 0 8px"}},props.verdict==="BLOCK"?"⛔ BLOCK":"✅ ALLOW"),
  h("ul",{style:{margin:0,paddingLeft:20}},renderNode(props.hits)),
  h("p",{style:{opacity:.7,fontSize:13}},"Rendered by Thesys OpenUI Renderer from OpenUI Lang"))});
export const library=createLibrary({root:"VerdictCard",components:[VerdictCard,RuleHit]});
