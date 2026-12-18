import { checkBotId } from "botid/server";

// Vercel BotID check for the protected POSTs listed in instrumentation-client.ts.
// Off Vercel (local dev) BotID can't run, so requests pass through to the other defenses. On Vercel an
// error counts as a bot: better a refused submission (with a "refresh and try again" message) than a hole.
export async function looksLikeBot(): Promise<boolean> {
  try {
    // Only an explicit "not a bot" passes: botid returns isBot undefined if Vercel's verifier answers with an error.
    return (await checkBotId()).isBot !== false;
  } catch (err) {
    if (process.env.VERCEL !== "1") return false;
    console.error("botid: check failed, treating as bot", String(err));
    return true;
  }
}

export const BOT_REFUSAL = "We couldn't verify your browser. Please refresh the page and try again.";
