import { initBotId } from "botid/client/core";

// BotID: the browser proves it's a real person's browser before these POSTs go out; the server side calls
// looksLikeBot() (lib/botcheck.ts) and turns away scripts. Keep this list in step with every looksLikeBot() call.
initBotId({
  protect: [
    { path: "/api/inquiry", method: "POST" },
  ],
});
