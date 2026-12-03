function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseBody(raw) {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch (_) {
      return {};
    }
  }
  return {};
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: false, error: "Method not allowed" }));
    return;
  }

  const body = parseBody(req.body);
  const gameName = String(body.gameName || "").trim().slice(0, 60);
  const note = String(body.note || "").trim().slice(0, 180);

  if (!gameName) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: false, error: "Game name is required" }));
    return;
  }

  const botToken = process.env.BOT_TOKEN;
  const adminChatId = process.env.ADMIN_CHAT_ID || "319891668";
  if (!botToken) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        ok: false,
        error: "BOT_TOKEN environment variable is missing in Vercel project settings.",
      })
    );
    return;
  }

  const u = body.user && typeof body.user === "object" ? body.user : {};
  const firstName = String(u.first_name || "Explorer").trim().slice(0, 48);
  const username = String(u.username || "").replace(/^@/, "").trim().slice(0, 48);
  const userId = u.id !== undefined && u.id !== null ? String(u.id).trim().slice(0, 32) : "";

  const playerParts = [escapeHtml(firstName)];
  if (username) playerParts.push(`(@${escapeHtml(username)})`);
  if (userId) playerParts.push(`[ID: ${escapeHtml(userId)}]`);

  const text = [
    "💡 <b>New TapZone Game Suggestion</b>",
    "",
    `🎮 <b>Game:</b> ${escapeHtml(gameName)}`,
    `📝 <b>Note:</b> ${note ? escapeHtml(note) : "—"}`,
    `👤 <b>Player:</b> ${playerParts.join(" ")}`,
  ].join("\n");

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: adminChatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    const tgData = await tgRes.json().catch(() => null);
    if (!tgRes.ok || !tgData || tgData.ok !== true) {
      const isForbidden = tgRes.status === 403 || (tgData && tgData.error_code === 403);
      res.statusCode = isForbidden ? 403 : 502;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          ok: false,
          error: isForbidden
            ? "Telegram returned 403 Forbidden. Admin (319891668) must open @TapZoneArcadeBot and press /start first."
            : (tgData && tgData.description) || "Failed to deliver Telegram message",
        })
      );
      return;
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: true }));
  } catch (_) {
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: false, error: "Telegram API request failed" }));
  }
};
