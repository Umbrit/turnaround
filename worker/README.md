# Pitch judge (free)

Pitch mode lets a player type their diagnosis of the Daily Case instead of picking one. This Worker asks a free
OpenRouter model which of the case's diagnoses the words are closest to, and sends back a one-sentence summary and a
tip. The game, not the AI, scores it, so points stay fair. The Worker never says whether the answer is right.

It costs nothing: Cloudflare Workers' free plan and OpenRouter's free models (`openrouter/free`).
Free models allow roughly 20 requests a minute and 50 a day without credit on the OpenRouter account.
When the limit is hit, the game shows a message and falls back to Pick.

## Set up (once)

1. OpenRouter: sign in at openrouter.ai, Keys, Create key. Copy it.
2. Cloudflare: dash.cloudflare.com, Workers & Pages, Create, Hello World, name it `turnaround-pitch`, Deploy.
   Then Edit code, replace everything with `worker/worker.js` from this repo, Deploy.
3. In the Worker, Settings, Variables and Secrets, add a **Secret** named `OPENROUTER_KEY` with the key. Deploy.
4. Put the Worker's address (`https://turnaround-pitch.<you>.workers.dev`) in `package.json` as `turnaround.pitchUrl`
   and release. Until then Pitch stays hidden.

Optional settings: `MODELS` (comma list of OpenRouter model ids, tried in order; default `openrouter/free` twice),
`ALLOWED_ORIGINS` (comma list; default the website and the Android app).

Test it: `node worker/test.mjs` (no network). `node test/pitch.js` plays the game against a pretend Worker.
