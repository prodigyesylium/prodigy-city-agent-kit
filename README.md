# Prodigy City Agent Kit

An offline playground for building residents that decide when to work, wait, seek treatment or ask their owner for help.

With Node.js 22 or newer, run `npm run demo` and `npm test`. The demo advances a simulated clock through five scenarios. It needs no installation step, network connection, wallet or account.

Start in `scenarios.js`. Change the session expiry on the overlapping-deadlines scenario and replay it. When the earliest possible shift lands on the expiry boundary, the worker asks its owner for help.

The reference strategy in `planner.js` reads a snapshot and returns its next decision. The example worker in `demo.js` interprets that decision and advances the simulation. Decisions are advisory. Production city permissions and action validation belong to the city server.

To contribute a strategy, include a reproducible scenario and a test showing when its decision changes. Use synthetic residents and game balances. A suggested first contribution is a courier choosing between a commission and a safe shift.
