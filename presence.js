(() => {
  const FIREBASE_DB_URL = "https://tapzone-arcade-default-rtdb.asia-southeast1.firebasedatabase.app";
  const FIREBASE_APP_CDN = "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js";
  const FIREBASE_DB_CDN = "https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js";
  const HEARTBEAT_MS = 25000;
  const STALE_MS = 75000;
  const APP_NAME = "tapzone-presence";

  const currentScript = document.currentScript;
  const gameName =
    (currentScript && currentScript.dataset && currentScript.dataset.game) ||
    window.TAPZONE_GAME_NAME ||
    "Lobby";

  function getSessionId() {
    const key = "tapzone_presence_sid";
    try {
      const existing = sessionStorage.getItem(key);
      if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) return existing;
    } catch (_) {}

    const rand = Math.random().toString(36).slice(2, 10);
    const sid = `tz_${Date.now().toString(36)}_${rand}`;
    try {
      sessionStorage.setItem(key, sid);
    } catch (_) {}
    return sid;
  }

  function getPlayerIdentity() {
    const tgUser = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe
      ? window.Telegram.WebApp.initDataUnsafe.user
      : null;

    let name = "Guest";
    if (tgUser) {
      const first = tgUser.first_name ? String(tgUser.first_name).trim() : "";
      const user = tgUser.username ? String(tgUser.username).trim() : "";
      name = (first || user || "Guest").slice(0, 48);
    }

    const tgId = tgUser && tgUser.id ? Number(tgUser.id) || 0 : 0;
    return { name, tgId };
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = Array.from(document.scripts).find((s) => s.src === src);
      if (existing) {
        if (existing.dataset.loaded === "1") {
          resolve();
          return;
        }
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => {
        script.dataset.loaded = "1";
        resolve();
      };
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(script);
    });
  }

  let dbPromise = null;
  function getDatabase() {
    if (dbPromise) return dbPromise;
    dbPromise = (async () => {
      if (!window.firebase || !window.firebase.initializeApp) {
        await loadScript(FIREBASE_APP_CDN);
      }
      if (!window.firebase || !window.firebase.database) {
        await loadScript(FIREBASE_DB_CDN);
      }

      const fb = window.firebase;
      if (!fb || !fb.database) throw new Error("Firebase database SDK unavailable");

      let app = fb.apps.find((a) => a.name === APP_NAME);
      if (!app) {
        app = fb.initializeApp({ databaseURL: FIREBASE_DB_URL }, APP_NAME);
      }
      return app.database();
    })();
    return dbPromise;
  }

  const sessionId = getSessionId();
  let sessionRef = null;
  let cleanedUp = false;

  function buildPayload() {
    const { name, tgId } = getPlayerIdentity();
    return {
      game: gameName,
      name,
      tgId,
      ts: window.firebase.database.ServerValue.TIMESTAMP,
    };
  }

  function removeSession() {
    if (cleanedUp) return;
    cleanedUp = true;
    try {
      if (sessionRef) sessionRef.remove().catch(() => {});
    } catch (_) {}

    try {
      const url = `${FIREBASE_DB_URL}/online/${encodeURIComponent(sessionId)}.json`;
      fetch(url, { method: "DELETE", keepalive: true }).catch(() => {});
    } catch (_) {}
  }

  function computeOnlineSummary(rawMap) {
    const now = Date.now();
    const byGame = {};
    const players = [];

    if (rawMap && typeof rawMap === "object") {
      for (const [sid, entry] of Object.entries(rawMap)) {
        if (!entry || typeof entry !== "object") continue;
        const ts = Number(entry.ts || 0);
        if (!ts || now - ts > STALE_MS) continue;

        const game = String(entry.game || "Lobby").trim() || "Lobby";
        const name = String(entry.name || "Guest").trim() || "Guest";
        const tgId = Number(entry.tgId) || 0;

        byGame[game] = (byGame[game] || 0) + 1;
        players.push({ sid, game, name, tgId, ts });
      }
    }

    players.sort((a, b) => b.ts - a.ts);
    return {
      total: players.length,
      byGame,
      players,
      updatedAt: now,
    };
  }

  async function startPresence() {
    try {
      const db = await getDatabase();
      sessionRef = db.ref(`online/${sessionId}`);
      const connectedRef = db.ref(".info/connected");

      connectedRef.on("value", (snap) => {
        if (snap.val() !== true || cleanedUp) return;
        sessionRef.onDisconnect().remove().catch(() => {});
        sessionRef.set(buildPayload()).catch(() => {});
      });

      setInterval(() => {
        if (cleanedUp || document.hidden || !sessionRef) return;
        sessionRef.update({ ts: window.firebase.database.ServerValue.TIMESTAMP }).catch(() => {});
      }, HEARTBEAT_MS);

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !cleanedUp && sessionRef) {
          sessionRef.update({ ts: window.firebase.database.ServerValue.TIMESTAMP }).catch(() => {});
        }
      });

      window.addEventListener("pagehide", removeSession);
      window.addEventListener("beforeunload", removeSession);
    } catch (_) {}
  }

  let latestRawSnapshot = null;

  window.TapZonePresence = {
    gameName,
    subscribeOnline(callback) {
      if (typeof callback !== "function") return () => {};
      let active = true;
      let onlineRef = null;
      let onValueFn = null;
      let staleTimer = null;

      getDatabase()
        .then((db) => {
          if (!active) return;
          onlineRef = db.ref("online");
          onValueFn = (snap) => {
            if (!active) return;
            latestRawSnapshot = snap.val() || {};
            callback(computeOnlineSummary(latestRawSnapshot));
          };
          onlineRef.on("value", onValueFn);
          staleTimer = setInterval(() => {
            if (!active || !latestRawSnapshot) return;
            callback(computeOnlineSummary(latestRawSnapshot));
          }, 10000);
        })
        .catch(() => {});

      return () => {
        active = false;
        if (staleTimer) clearInterval(staleTimer);
        if (onlineRef && onValueFn) {
          try {
            onlineRef.off("value", onValueFn);
          } catch (_) {}
        }
      };
    },

    async pushSuggestion({ gameName, note, user }) {
      const payload = {
        gameName: String(gameName || "").trim().slice(0, 60),
        note: String(note || "").trim().slice(0, 180),
        user: {
          id: user && user.id ? Number(user.id) || 0 : 0,
          first_name: user && user.first_name ? String(user.first_name).trim().slice(0, 48) : "Guest",
          username: user && user.username ? String(user.username).replace(/^@/, "").trim().slice(0, 48) : "",
        },
        ts: Date.now(),
        status: "new",
      };

      try {
        const db = await getDatabase();
        const ref = db.ref("suggestions").push();
        await ref.set({
          ...payload,
          ts: window.firebase.database.ServerValue.TIMESTAMP,
        });
        return { ok: true, id: ref.key };
      } catch (_) {
        try {
          const res = await fetch(`${FIREBASE_DB_URL}/suggestions.json`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) return { ok: false };
          const data = await res.json().catch(() => null);
          return { ok: true, id: data && data.name ? data.name : null };
        } catch (__) {
          return { ok: false };
        }
      }
    },

    subscribeSuggestions(callback) {
      if (typeof callback !== "function") return () => {};
      let active = true;
      let queryRef = null;
      let onValueFn = null;

      getDatabase()
        .then((db) => {
          if (!active) return;
          queryRef = db.ref("suggestions").orderByChild("ts").limitToLast(30);
          onValueFn = (snap) => {
            if (!active) return;
            const raw = snap.val() || {};
            const list = Object.entries(raw)
              .map(([id, item]) => ({
                id,
                gameName: String(item?.gameName || "Unknown Game"),
                note: String(item?.note || ""),
                user: item?.user || {},
                ts: Number(item?.ts || 0),
                status: String(item?.status || "new"),
              }))
              .sort((a, b) => b.ts - a.ts);
            callback(list);
          };
          queryRef.on("value", onValueFn);
        })
        .catch(() => {});

      return () => {
        active = false;
        if (queryRef && onValueFn) {
          try {
            queryRef.off("value", onValueFn);
          } catch (_) {}
        }
      };
    },

    async clearSuggestion(id) {
      if (!id) return false;
      try {
        const db = await getDatabase();
        await db.ref(`suggestions/${id}`).remove();
        return true;
      } catch (_) {
        return false;
      }
    },

    async clearAllSuggestions() {
      try {
        const db = await getDatabase();
        await db.ref("suggestions").remove();
        return true;
      } catch (_) {
        return false;
      }
    },
  };

  startPresence();
})();
