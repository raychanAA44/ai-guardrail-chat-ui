# AI Guardrail Chat UI — Burn The Chat (Thesys OpenUI)

Blocks unsafe prompts with explainable verdicts. The verdict UI is
**generative UI built with Thesys OpenUI** (not Open WebUI):

1. `src/guardrail.mjs` — rule engine (`audit`) + `verdictToOpenUILang`,
   which expresses each verdict as an **OpenUI Lang** program, e.g.
   `root = VerdictCard("BLOCK", [hit0, hit1, hit2])`.
2. `src/openui-library.js` — custom OpenUI component library defined
   with `defineComponent` + `createLibrary` from
   `@openuidev/react-lang` (`VerdictCard`, `RuleHit`, Zod props).
3. `src/App.jsx` — feeds the OpenUI Lang program to OpenUI's
   `<Renderer response library isStreaming onError onAction />`,
   which parses and renders it live as you type.
4. `src/server.mjs` — optional LLM path: `generateSystemPrompt`
   from `@openuidev/lang-core` + OpenUI Gateway
   (`https://api.thesys.dev/v1`, `THESYS_API_KEY`) intended so a model emits
   the same OpenUI Lang against the same library (not yet tested
   with a live key; the shipped demo path is the local engine).

## Run
```bash
npm install
npm run dev     # Vite dev server
npm test        # guardrail + OpenUI Lang assertions
npm run build   # production bundle
```

Demo video: `demo.mp4` (prompt -> OpenUI Lang -> Renderer verdict).

Note: `demo.mp4` is a narrated slide walkthrough of the real flow (prompt -> OpenUI Lang -> Renderer); run `npm run dev` for the live UI. `make-demo.py` regenerates it.
