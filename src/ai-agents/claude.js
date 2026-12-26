// Talks to Claude from the visitor's browser with the visitor's own API key.
// The key is kept in this browser only and is sent only to api.anthropic.com.
const MODEL = "claude-opus-5-6";
const KEY = "ai-agents-key";
const $ = (id) => document.getElementById(id);

const stores = () => [sessionStorage, localStorage];
function readKey() {
  for (const s of stores())
    try {
      const k = s.getItem(KEY);
      if (k) return k;
    } catch {
      /* storage is blocked */
    }
  return memoryKey;
}
let memoryKey = "";
function writeKey(key, remember) {
  memoryKey = key;
  for (const s of stores())
    try {
      s.removeItem(KEY);
    } catch {
      /* storage is blocked */
    }
  if (key)
    try {
      (remember ? localStorage : sessionStorage).setItem(KEY, key);
    } catch {
      /* the key still works until the page is closed */
    }
  showLabel();
}

/** Opens the key window. Resolves with the key, or "" when it is closed without one. */
export function askKey(message = "") {
  const d = $("key");
  $("key-err").textContent = message;
  $("key-err").hidden = !message;
  $("key-input").value = "";
  $("key-forget").hidden = !readKey();
  d.returnValue = "";
  d.showModal();
  return new Promise((ok) =>
    d.addEventListener(
      "close",
      () => {
        const v = $("key-input").value.trim();
        $("key-input").value = "";
        if (d.returnValue === "forget") writeKey("");
        if (d.returnValue !== "save" || !v) return ok("");
        writeKey(v, $("key-remember").checked);
        ok(v);
      },
      { once: true },
    ),
  );
}
$("key-open").onclick = () => askKey();
showLabel();
function showLabel() {
  $("key-open").textContent = readKey() ? "API key added" : "Add API key";
}

const b64 = (blob) =>
  new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(",")[1]);
    r.onerror = no;
    r.readAsDataURL(blob);
  });

/** One answer from Claude as text. Throws { code } for problems the page can explain. */
async function ask(input, { signal, images = [], webSearch } = {}) {
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  const client = new Anthropic({ apiKey: readKey(), dangerouslyAllowBrowser: true });
  const messages = typeof input === "string" ? [{ role: "user", content: input }] : [...input];
  if (images.length) {
    const pics = await Promise.all(
      images.map(async (i) => ({
        type: "image",
        source: { type: "base64", media_type: i.type, data: await b64(i) },
      })),
    );
    messages[0] = {
      role: "user",
      content: [...pics, { type: "text", text: messages[0].content }],
    };
  }
  let text = "";
  let container;
  try {
    for (let turn = 0; turn < 6; turn++) {
      const r = await client.beta.messages
        .stream(
          {
            model: MODEL,
            max_tokens: 32000,
            output_config: { effort: "medium" },
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            messages,
            ...(webSearch
              ? { tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 8 }] }
              : {}),
            ...(container ? { container } : {}),
          },
          { signal },
        )
        .finalMessage();
      container = r.container?.id ?? container;
      text += r.content.map((b) => (b.type === "text" ? b.text : "")).join("");
      if (r.stop_reason === "refusal") throw { code: "refused" };
      if (r.stop_reason === "max_tokens") throw { code: "too_long" };
      if (r.stop_reason !== "pause_turn") return text;
      messages.push({ role: "assistant", content: r.content });
    }
    throw { code: "too_long" };
  } catch (e) {
    if (signal?.aborted || e instanceof Anthropic.APIUserAbortError) throw { code: "cancelled" };
    if (e instanceof Anthropic.AuthenticationError) {
      writeKey("");
      throw { code: "bad_key" };
    }
    if (e instanceof Anthropic.RateLimitError) throw { code: "rate_limited" };
    if (e instanceof Anthropic.APIConnectionError) throw { code: "offline" };
    if (e instanceof Anthropic.InternalServerError) throw { code: "busy" };
    if (e instanceof Anthropic.APIError)
      throw new Error("The Claude API answered: " + (e.error?.error?.message || e.message));
    throw e;
  }
}

export function parseJson(text) {
  const from = text.indexOf("{");
  const to = text.lastIndexOf("}");
  try {
    return JSON.parse(text.slice(from, to + 1));
  } catch {
    throw { code: "invalid_json" };
  }
}

/** Asks for a key when there is none, then returns the function the tools call. */
export async function getSample() {
  if (!readKey() && !(await askKey())) throw { code: "cancelled" };
  const sample = async (input, opts) => ({ text: await ask(input, opts) });
  sample.json = async (input, opts) => parseJson(await ask(input, opts));
  return sample;
}
