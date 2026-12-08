(() => {
  const tg = window.Telegram?.WebApp;

  try {
    tg?.ready?.();
    tg?.expand?.();
    tg?.setHeaderColor?.("#060913");
    tg?.setBackgroundColor?.("#060913");
  } catch (_) {}

  const DEFAULT_BLOCK_ID = "64076";
  const GAME_BLOCK_IDS = {
    "Water Sort 3D": "64076",
    "Ludo Express": "64076",
    "Snakes & Ladders": "64076",
    "Carrom Disc Pool": "64076",
    "8-Ball Pool": "64076",
    "Blitz Chess": "64076",
    "Neon Pipe Flow": "64076",
    "River Rush": "64076",
    "river-rush": "64076",
    "Sweet Block Blast": "64076",
    "Screw Jam": "64076",
    "Tower Crushers": "64076",
    "bastion-breakers": "YOUR_BASTION_BLOCK_ID",
  };
  GAME_BLOCK_IDS["Bastion Breakers"] = /^\d+$/.test(GAME_BLOCK_IDS["bastion-breakers"])
    ? GAME_BLOCK_IDS["bastion-breakers"]
    : DEFAULT_BLOCK_ID;
  window.TAPZONE_GAME_BLOCK_IDS = GAME_BLOCK_IDS;

  const CAPTURED_TG_HASH = (() => {
    try {
      if (typeof window.__TZ_GET_FULL_TG_HASH__ === "function") {
        const norm = window.__TZ_GET_FULL_TG_HASH__();
        if (norm) return norm;
      }
      const rawHash =
        window.__RAW_TG_HASH__ ||
        window.location.hash ||
        sessionStorage.getItem("tz_full_tg_hash") ||
        localStorage.getItem("tz_full_tg_hash") ||
        sessionStorage.getItem("tz_tg_hash") ||
        "";
      if (rawHash && rawHash.includes("tgWebAppData")) {
        const p = new URLSearchParams(rawHash.charAt(0) === "#" ? rawHash.slice(1) : rawHash);
        if (!p.get("tgWebAppVersion")) p.set("tgWebAppVersion", tg?.version || "8.0");
        if (!p.get("tgWebAppPlatform")) p.set("tgWebAppPlatform", tg?.platform || "android");
        if (!p.get("tgWebAppThemeParams")) p.set("tgWebAppThemeParams", JSON.stringify(tg?.themeParams || {}));
        const full = "#" + p.toString();
        try { sessionStorage.setItem("tz_full_tg_hash", full); } catch (_) {}
        try { localStorage.setItem("tz_full_tg_hash", full); } catch (_) {}
        return full;
      }
      const rawInit = sessionStorage.getItem("__telegram__initParams");
      if (rawInit) {
        const parsed = JSON.parse(rawInit);
        if (parsed && parsed.tgWebAppData) {
          const p = new URLSearchParams();
          p.set("tgWebAppData", parsed.tgWebAppData);
          p.set("tgWebAppVersion", parsed.tgWebAppVersion || tg?.version || "8.0");
          p.set("tgWebAppPlatform", parsed.tgWebAppPlatform || tg?.platform || "android");
          const themeStr = typeof parsed.tgWebAppThemeParams === "string"
            ? parsed.tgWebAppThemeParams
            : JSON.stringify(parsed.tgWebAppThemeParams || tg?.themeParams || {});
          p.set("tgWebAppThemeParams", themeStr);
          const full = "#" + p.toString();
          try { sessionStorage.setItem("tz_full_tg_hash", full); } catch (_) {}
          try { localStorage.setItem("tz_full_tg_hash", full); } catch (_) {}
          return full;
        }
      }
      if (tg?.initData) {
        const p = new URLSearchParams();
        p.set("tgWebAppData", tg.initData);
        p.set("tgWebAppVersion", tg.version || "8.0");
        p.set("tgWebAppPlatform", tg.platform || "android");
        p.set("tgWebAppThemeParams", JSON.stringify(tg.themeParams || {}));
        const full = "#" + p.toString();
        try { sessionStorage.setItem("tz_full_tg_hash", full); } catch (_) {}
        try { localStorage.setItem("tz_full_tg_hash", full); } catch (_) {}
        return full;
      }
    } catch (_) {}
    return "";
  })();

  function buildGameLaunchUrl(baseUrl, blockId) {
    if (!baseUrl || String(baseUrl).startsWith("https://t.me/")) return baseUrl;
    try {
      const u = new URL(baseUrl);
      const existingBId = (u.searchParams.get("blockId") || "").trim();
      const cand = /^\d+$/.test(existingBId)
        ? existingBId
        : (/^\d+$/.test(String(blockId || "").trim()) ? String(blockId).trim() : DEFAULT_BLOCK_ID);
      u.searchParams.set("blockId", cand);
      const searchParams = new URLSearchParams(window.location.search);
      const tgUser = tg?.initDataUnsafe?.user;
      const tgUid = tgUser?.id ? String(tgUser.id) : "";
      const qUid = searchParams.get("uid") || "";
      let cachedUid = "";
      try { cachedUid = localStorage.getItem("tz_verified_uid") || localStorage.getItem("tz_uid") || ""; } catch (_) {}
      let uid = tgUid || (qUid && qUid !== "guest_browser" ? qUid : "") || (cachedUid && cachedUid !== "guest_browser" ? cachedUid : "");
      if (!uid) {
        uid = "web_" + Math.random().toString(36).slice(2, 10);
        try { localStorage.setItem("tz_uid", uid); } catch (_) {}
      }
      if (uid) u.searchParams.set("uid", uid);
      const tgFirstName = tgUser?.first_name ? String(tgUser.first_name).trim() : "";
      let savedName = "";
      try { savedName = (localStorage.getItem("tz_verified_name") || "").trim(); } catch (_) {}
      const qUname = (searchParams.get("uname") || "").trim();
      const uname =
        tgFirstName ||
        (savedName && savedName !== "Explorer" ? savedName : "") ||
        qUname ||
        tgUser?.username ||
        "Player";
      u.searchParams.set("uname", uname.slice(0, 32));
      u.searchParams.set("lobby", window.location.origin + window.location.pathname);
      const fullHash = (typeof window.__TZ_GET_FULL_TG_HASH__ === "function" && window.__TZ_GET_FULL_TG_HASH__()) || CAPTURED_TG_HASH;
      if (fullHash) u.hash = fullHash;
      return u.toString();
    } catch (_) {
      return baseUrl;
    }
  }
  window.buildGameLaunchUrl = buildGameLaunchUrl;

  const GAMES_CATALOG = [
    {
      id: "tournament",
      title: "🏆 Tournament & 2P Arena",
      games: [
        {
          title: "Ludo Express",
          badge: "TOURNAMENT",
          url: "https://t.me/TapZoneArcadeBot/ludoexpress",
          iconType: "ludo",
          themeColor: "gold",
          comingSoon: false,
        },
        {
          title: "8-Ball Pool",
          badge: "TOURNAMENT",
          url: "https://8-ball-pool-omega.vercel.app/",
          iconType: "pool",
          themeColor: "emerald",
          comingSoon: false,
        },
        {
          title: "Blitz Chess",
          badge: "TOURNAMENT",
          url: "https://blitz-chess.vercel.app/",
          iconType: "chess",
          themeColor: "emerald",
          comingSoon: false,
        },
      ],
    },
    {
      id: "classics",
      title: "🎲 Board & Table Classics",
      games: [
        {
          title: "Snakes & Ladders",
          badge: "NEW",
          url: "https://snakes-and-ladders-two-swart.vercel.app",
          iconType: "snakes",
          themeColor: "emerald",
          comingSoon: false,
        },
        {
          title: "Carrom Disc Pool",
          badge: "LIVE 1V1",
          url: "https://carrom-disc-pool.vercel.app",
          iconType: "carrom",
          themeColor: "walnut",
          comingSoon: false,
        },
      ],
    },
    {
      id: "puzzles",
      title: "🧩 Brain & 3D Puzzles",
      games: [
        {
          title: "Water Sort 3D",
          badge: "NEW 3D",
          url: "https://water-sort-3d.vercel.app",
          iconType: "watersort",
          themeColor: "sanctuary",
          comingSoon: false,
        },
        {
          title: "Screw Jam",
          badge: "3D",
          url: "https://t.me/TapZoneArcadeBot/play",
          iconType: "screw",
          themeColor: "orange",
          comingSoon: false,
        },
        {
          title: "Neon Pipe Flow",
          badge: "LIVE",
          url: "https://t.me/TapZoneArcadeBot/neonpipe",
          iconType: "pipe",
          themeColor: "cyan",
          comingSoon: false,
        },
        {
          title: "Sweet Block Blast",
          badge: "NEW",
          url: "https://sweet-block-blast.vercel.app",
          iconType: "sweet",
          themeColor: "royal",
          comingSoon: false,
        },
      ],
    },
    {
      id: "action-arcade",
      title: "🎯 Action & Arcade",
      games: [
        {
          title: "Tower Crushers",
          badge: "NEW 3D",
          url: "https://tower-crushers.vercel.app",
          iconType: "towercrushers",
          themeColor: "royal",
          comingSoon: false,
        },
        {
          title: "Bastion Breakers",
          badge: "NEW 3D",
          url: "https://bastion-breakers.vercel.app",
          iconType: "bastionbreakers",
          themeColor: "emerald",
          comingSoon: false,
        },
        {
          title: "River Rush",
          badge: "3D TILT",
          url: "https://river-rush-seven.vercel.app",
          iconType: "river",
          themeColor: "magenta",
          comingSoon: false,
        },
      ],
    },
    {
      id: "retro-arcade-live",
      title: "🕹️ Retro Arcade",
      games: [
        {
          title: "Pixel Ring Slam",
          badge: "LIVE 1V1",
          url: "https://pixel-ring-slam.vercel.app",
          iconType: "pixelringslam",
          themeColor: "royal",
          comingSoon: false,
        },
      ],
    },
    {
      id: "retro-arcade",
      title: "🕹️ Retro Arcade Classics",
      games: [
        {
          title: "Contra Commando",
          badge: "NEW",
          url: "https://retro-arcade-pack.vercel.app/?game=contra-commando",
          iconType: "contra",
          themeColor: "orange",
          comingSoon: false,
        },
        {
          title: "Metal Slug Squad",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=metal-slug-squad",
          iconType: "metalslug",
          themeColor: "gold",
          comingSoon: false,
        },
        {
          title: "Adventure Island",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=adventure-island-runner",
          iconType: "island",
          themeColor: "emerald",
          comingSoon: false,
        },
        {
          title: "Double Dragon",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=double-dragon-quest",
          iconType: "doubledragon",
          themeColor: "royal",
          comingSoon: false,
        },
        {
          title: "Alien Blaster",
          badge: "NEW",
          url: "https://retro-arcade-pack.vercel.app/?game=alien-planet-blaster",
          iconType: "alienblaster",
          themeColor: "cyan",
          comingSoon: false,
        },
        {
          title: "Super Jumper",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=super-jumper",
          iconType: "superjumper",
          themeColor: "gold",
          comingSoon: false,
        },
        {
          title: "Sky Striker 1945",
          badge: "NEW",
          url: "https://retro-arcade-pack.vercel.app/?game=sky-striker-1945",
          iconType: "skystriker",
          themeColor: "cyan",
          comingSoon: false,
        },
        {
          title: "Kung-Fu Master",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=kung-fu-master",
          iconType: "kungfu",
          themeColor: "orange",
          comingSoon: false,
        },
        {
          title: "Retro Brick Smash",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=retro-brick-smash",
          iconType: "bricksmash",
          themeColor: "sanctuary",
          comingSoon: false,
        },
        {
          title: "Retro Block Stack",
          badge: "RETRO",
          url: "https://retro-arcade-pack.vercel.app/?game=retro-block-stack",
          iconType: "blockstack",
          themeColor: "royal",
          comingSoon: false,
        },
      ],
    },
  ];

  // Flat registry derived from GAMES_CATALOG for 100+ games scalability
  const GAMES = GAMES_CATALOG.flatMap((cat) => cat.games);

  function getBadgeClass(badge) {
    const key = String(badge || "").toUpperCase();
    if (key === "NEW 3D") return "badge-new3d";
    if (key === "NEW") return "badge-new";
    if (key === "3D" || key === "3D TILT") return "badge-3d";
    if (key === "SOON") return "badge-soon";
    return "badge-live";
  }

  /* ---------------- High-Craft Procedural 3D Icon Renderer ---------------- */

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawSquircleBase(ctx, size, pad, radius, bgGradFn, borderColors) {
    const x = pad;
    const y = pad;
    const w = size - pad * 2;
    const h = size - pad * 2;

    // Deep ambient drop shadow
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, x, y, w, h, radius);
    ctx.fillStyle = "#090d1a";
    ctx.fill();
    ctx.restore();

    // Inner clip
    ctx.save();
    roundRect(ctx, x, y, w, h, radius);
    ctx.clip();
    bgGradFn(ctx, x, y, w, h);
    ctx.restore();

    // Metallic bevel border
    const bGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    bGrad.addColorStop(0, borderColors[0]);
    bGrad.addColorStop(0.5, borderColors[1]);
    bGrad.addColorStop(1, borderColors[2]);
    roundRect(ctx, x, y, w, h, radius);
    ctx.lineWidth = 5.5;
    ctx.strokeStyle = bGrad;
    ctx.stroke();

    // Specular glass reflection sweep across top
    ctx.save();
    roundRect(ctx, x + 3, y + 3, w - 6, h - 6, radius - 2);
    ctx.clip();
    const gloss = ctx.createLinearGradient(0, y, 0, y + h * 0.45);
    gloss.addColorStop(0, "rgba(255, 255, 255, 0.34)");
    gloss.addColorStop(0.65, "rgba(255, 255, 255, 0.06)");
    gloss.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gloss;
    ctx.beginPath();
    ctx.ellipse(size / 2, y + h * 0.1, w * 0.65, h * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGlossyPawn3D(ctx, x, y, cLight, cMid, cDark, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Contact shadow
    ctx.beginPath();
    ctx.ellipse(0, 15, 13, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
    ctx.fill();

    // Broad beveled base
    const baseG = ctx.createLinearGradient(-11, 8, 11, 16);
    baseG.addColorStop(0, cLight);
    baseG.addColorStop(0.5, cMid);
    baseG.addColorStop(1, cDark);
    ctx.beginPath();
    ctx.ellipse(0, 12, 11, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = baseG;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.stroke();

    // Tapered body
    const bodyG = ctx.createLinearGradient(-10, -10, 10, 13);
    bodyG.addColorStop(0, cLight);
    bodyG.addColorStop(0.55, cMid);
    bodyG.addColorStop(1, cDark);
    ctx.beginPath();
    ctx.moveTo(-9.5, 11);
    ctx.quadraticCurveTo(-7.5, -5, 0, -7);
    ctx.quadraticCurveTo(7.5, -5, 9.5, 11);
    ctx.closePath();
    ctx.fillStyle = bodyG;
    ctx.fill();
    ctx.stroke();

    // Spherical head
    const headG = ctx.createRadialGradient(-3, -14, 1.2, 0, -11, 10);
    headG.addColorStop(0, "#ffffff");
    headG.addColorStop(0.32, cLight);
    headG.addColorStop(0.75, cMid);
    headG.addColorStop(1, cDark);
    ctx.beginPath();
    ctx.arc(0, -11, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = headG;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawIsometricDice(ctx, cx, cy, s) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.12);

    ctx.beginPath();
    ctx.ellipse(0, s * 0.95, s * 1.05, s * 0.36, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.fill();

    const topV = [[0, -s * 1.12], [s, -s * 0.56], [0, 0], [-s, -s * 0.56]];
    const leftV = [[-s, -s * 0.56], [0, 0], [0, s * 0.98], [-s, s * 0.42]];
    const rightV = [[0, 0], [s, -s * 0.56], [s, s * 0.42], [0, s * 0.98]];

    function poly(pts, c1, c2) {
      const g = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#d97706";
      ctx.stroke();
    }

    poly(topV, "#ffffff", "#fef3c7");
    poly(leftV, "#fef3c7", "#fde68a");
    poly(rightV, "#fde68a", "#f59e0b");

    // Top 5 pips
    function pip(px, py, r, col) {
      ctx.beginPath();
      ctx.ellipse(px, py, r, r * 0.72, 0, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    }
    pip(0, -s * 0.56, 3.4, "#dc2626");
    pip(-s * 0.42, -s * 0.56, 2.5, "#0f172a");
    pip(s * 0.42, -s * 0.56, 2.5, "#0f172a");
    pip(0, -s * 0.82, 2.5, "#0f172a");
    pip(0, -s * 0.3, 2.5, "#0f172a");

    // Left 1 red pip
    ctx.beginPath();
    ctx.ellipse(-s * 0.5, s * 0.21, 4.2, 4.8, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626";
    ctx.fill();

    // Right 3 pips
    [[s * 0.28, s * 0.14], [s * 0.5, s * 0.22], [s * 0.72, s * 0.3]].forEach(([px, py]) => {
      ctx.beginPath();
      ctx.ellipse(px, py, 2.5, 3.1, 0.3, 0, Math.PI * 2);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
    });
    ctx.restore();
  }

  function renderIconLudo(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        const bg = c.createLinearGradient(x, y, x + w, y + h);
        bg.addColorStop(0, "#fffbeb");
        bg.addColorStop(1, "#f59e0b");
        c.fillStyle = bg;
        c.fillRect(x, y, w, h);

        // 4 quadrant yards
        const q = w * 0.39;
        const m = 12;
        roundRect(c, x + m, y + m, q, q, 14); c.fillStyle = "#dc2626"; c.fill();
        roundRect(c, x + w - m - q, y + m, q, q, 14); c.fillStyle = "#16a34a"; c.fill();
        roundRect(c, x + m, y + h - m - q, q, q, 14); c.fillStyle = "#2563eb"; c.fill();
        roundRect(c, x + w - m - q, y + h - m - q, q, q, 14); c.fillStyle = "#eab308"; c.fill();

        // Center star diamond
        c.beginPath();
        c.moveTo(size / 2, size / 2 - 26);
        c.lineTo(size / 2 + 26, size / 2);
        c.lineTo(size / 2, size / 2 + 26);
        c.lineTo(size / 2 - 26, size / 2);
        c.closePath();
        c.fillStyle = "#fef08a";
        c.fill();
        c.lineWidth = 3;
        c.strokeStyle = "#78350f";
        c.stroke();
      },
      ["#fef9c3", "#f59e0b", "#78350f"]
    );

    drawGlossyPawn3D(ctx, 64, 70, "#fca5a5", "#dc2626", "#7f1d1d", 1.12);
    drawGlossyPawn3D(ctx, 156, 70, "#86efac", "#16a34a", "#14532d", 1.12);
    drawGlossyPawn3D(ctx, 64, 152, "#93c5fd", "#2563eb", "#1e3a8a", 1.12);
    drawGlossyPawn3D(ctx, 156, 152, "#fef08a", "#eab308", "#78350f", 1.12);
    drawIsometricDice(ctx, 110, 114, 24);
  }

  function renderIconSnakes(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        const bg = c.createRadialGradient(size * 0.5, size * 0.3, 12, size * 0.5, size * 0.5, 130);
        bg.addColorStop(0, "#86efac");
        bg.addColorStop(0.55, "#15803d");
        bg.addColorStop(1, "#052e16");
        c.fillStyle = bg;
        c.fillRect(x, y, w, h);

        // Sunlit wooden tiles at bottom
        const pal = ["#fef3c7", "#6ee7b7", "#fcd34d", "#a3e635"];
        const cols = 4;
        const cw = w / cols;
        for (let r = 0; r < 2; r++) {
          for (let col = 0; col < cols; col++) {
            c.fillStyle = pal[(r + col) % 4];
            c.globalAlpha = r === 0 ? 0.25 : 0.72;
            c.fillRect(x + col * cw, y + h - (2 - r) * 30, cw, 30);
          }
        }
        c.globalAlpha = 1;
      },
      ["#fef08a", "#d97706", "#78350f"]
    );

    // 3D Bamboo & Gold Ladder
    ctx.save();
    ctx.translate(148, 116);
    ctx.rotate(0.24);
    ctx.lineCap = "round";

    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(4, -56);
    ctx.lineTo(4, 56);
    ctx.stroke();

    for (let ry = -40; ry <= 40; ry += 26) {
      ctx.beginPath();
      ctx.moveTo(-16, ry);
      ctx.lineTo(16, ry);
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#78350f";
      ctx.stroke();
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = "#fde047";
      ctx.stroke();
    }

    const rGrad = ctx.createLinearGradient(-20, -60, 20, 60);
    rGrad.addColorStop(0, "#fef9c3");
    rGrad.addColorStop(0.5, "#f59e0b");
    rGrad.addColorStop(1, "#78350f");
    [-16, 16].forEach((rx) => {
      ctx.beginPath();
      ctx.moveTo(rx, -60);
      ctx.lineTo(rx, 60);
      ctx.lineWidth = 10.5;
      ctx.strokeStyle = "#451a03";
      ctx.stroke();
      ctx.lineWidth = 7;
      ctx.strokeStyle = rGrad;
      ctx.stroke();

      for (let ry = -40; ry <= 40; ry += 26) {
        ctx.beginPath();
        ctx.arc(rx, ry, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#fde047";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#78350f";
        ctx.stroke();
      }
    });
    ctx.restore();

    // Sculpted 3D Emerald & Gold Coiled Cobra
    ctx.save();
    ctx.translate(78, 146);
    ctx.beginPath();
    ctx.ellipse(0, 34, 42, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fill();

    [[22, 34, 10, 14], [9, 27, 8.5, 13]].forEach(([cy, rx, ry, w]) => {
      ctx.beginPath();
      ctx.ellipse(0, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.lineWidth = w + 5;
      ctx.strokeStyle = "#064e3b";
      ctx.stroke();
      const cg = ctx.createLinearGradient(-rx, cy - ry, rx, cy + ry);
      cg.addColorStop(0, "#86efac");
      cg.addColorStop(0.5, "#16a34a");
      cg.addColorStop(1, "#065f46");
      ctx.lineWidth = w;
      ctx.strokeStyle = cg;
      ctx.stroke();
    });

    // Hood
    const hoodG = ctx.createRadialGradient(-6, -34, 3, 0, -28, 34);
    hoodG.addColorStop(0, "#bbf7d0");
    hoodG.addColorStop(0.45, "#16a34a");
    hoodG.addColorStop(1, "#064e3b");
    ctx.beginPath();
    ctx.moveTo(-10, 6);
    ctx.bezierCurveTo(-34, -18, -32, -56, 0, -64);
    ctx.bezierCurveTo(32, -56, 34, -18, 10, 6);
    ctx.closePath();
    ctx.fillStyle = hoodG;
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = "#fde047";
    ctx.stroke();

    for (let sy = -38; sy <= -8; sy += 10) {
      ctx.beginPath();
      ctx.moveTo(-9, sy);
      ctx.quadraticCurveTo(0, sy + 4, 9, sy);
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(254, 240, 138, 0.85)";
      ctx.stroke();
    }

    // 3D Head
    const hGrad = ctx.createRadialGradient(-4, -66, 2, 2, -60, 18);
    hGrad.addColorStop(0, "#dcfce7");
    hGrad.addColorStop(0.4, "#22c55e");
    hGrad.addColorStop(1, "#064e3b");
    ctx.beginPath();
    ctx.ellipse(2, -60, 16, 13, 0.08, 0, Math.PI * 2);
    ctx.fillStyle = hGrad;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#fde047";
    ctx.stroke();

    // Glowing amber eyes
    [-6, 10].forEach((ex) => {
      ctx.beginPath();
      ctx.arc(ex, -61, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(ex, -61, 1.3, 2.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#111827";
      ctx.fill();
    });

    // Forked crimson tongue
    ctx.beginPath();
    ctx.moveTo(10, -52);
    ctx.lineTo(25, -45);
    ctx.lineTo(31, -50);
    ctx.moveTo(25, -45);
    ctx.lineTo(30, -40);
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#ef4444";
    ctx.stroke();
    ctx.restore();
  }

  function renderIconScrew(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        // Warm carved oak-wood plank background
        const oak = c.createLinearGradient(x, y, x + w, y + h);
        oak.addColorStop(0, "#d97706");
        oak.addColorStop(0.5, "#92400e");
        oak.addColorStop(1, "#5c280a");
        c.fillStyle = oak;
        c.fillRect(x, y, w, h);

        // Plank seams & wood grain
        c.strokeStyle = "rgba(45, 16, 4, 0.45)";
        c.lineWidth = 2.5;
        [y + h * 0.33, y + h * 0.67].forEach((py) => {
          c.beginPath();
          c.moveTo(x, py);
          c.lineTo(x + w, py);
          c.stroke();
        });
        c.strokeStyle = "rgba(254, 240, 138, 0.12)";
        c.lineWidth = 1.8;
        for (let gy = y + 10; gy < y + h; gy += 12) {
          c.beginPath();
          c.moveTo(x, gy);
          c.bezierCurveTo(x + w * 0.33, gy + 3, x + w * 0.66, gy - 3, x + w, gy + 1);
          c.stroke();
        }
      },
      ["#fed7aa", "#ea580c", "#7c2d12"]
    );

    // Translucent frosted glass plate casting shadow onto oak
    ctx.save();
    ctx.translate(size / 2, size / 2 + 2);
    ctx.rotate(-0.08);

    ctx.shadowColor = "rgba(0, 0, 0, 0.52)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, -64, -52, 128, 104, 18);
    ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(size / 2, size / 2 + 2);
    ctx.rotate(-0.08);
    const glassG = ctx.createLinearGradient(-64, -52, 64, 52);
    glassG.addColorStop(0, "rgba(255, 255, 255, 0.48)");
    glassG.addColorStop(0.5, "rgba(224, 242, 254, 0.22)");
    glassG.addColorStop(1, "rgba(255, 255, 255, 0.32)");
    roundRect(ctx, -64, -52, 128, 104, 18);
    ctx.fillStyle = glassG;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.stroke();

    // 3 Shiny 3D Brushed-Steel & Gold Phillips/Slotted Bolts
    function drawBolt(bx, by, r, isGold, isPhillips) {
      ctx.save();
      ctx.translate(bx, by);
      // Drop shadow onto glass
      ctx.beginPath();
      ctx.arc(3, 5, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
      ctx.fill();

      // Bolt head radial metallic bevel
      const bg = ctx.createRadialGradient(-r * 0.32, -r * 0.35, 2, 0, 0, r);
      if (isGold) {
        bg.addColorStop(0, "#ffffff");
        bg.addColorStop(0.28, "#fef08a");
        bg.addColorStop(0.75, "#f59e0b");
        bg.addColorStop(1, "#78350f");
      } else {
        bg.addColorStop(0, "#ffffff");
        bg.addColorStop(0.32, "#e2e8f0");
        bg.addColorStop(0.78, "#94a3b8");
        bg.addColorStop(1, "#334155");
      }
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isGold ? "#fef9c3" : "#f8fafc";
      ctx.stroke();

      // Recessed groove
      ctx.strokeStyle = isGold ? "#451a03" : "#1e293b";
      ctx.lineWidth = 4.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, 0);
      ctx.lineTo(r * 0.48, 0);
      if (isPhillips) {
        ctx.moveTo(0, -r * 0.48);
        ctx.lineTo(0, r * 0.48);
      }
      ctx.stroke();
      ctx.restore();
    }

    drawBolt(-38, -24, 18, true, true);
    drawBolt(38, -24, 18, false, false);
    drawBolt(0, 26, 20, true, true);
    ctx.restore();
  }

  function renderIconPipe(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        const obs = c.createRadialGradient(size * 0.5, size * 0.45, 10, size * 0.5, size * 0.5, 130);
        obs.addColorStop(0, "#0f172a");
        obs.addColorStop(1, "#020617");
        c.fillStyle = obs;
        c.fillRect(x, y, w, h);

        // Circuit micro-grid
        c.strokeStyle = "rgba(0, 240, 255, 0.12)";
        c.lineWidth = 1.5;
        for (let g = 24; g < w; g += 24) {
          c.beginPath(); c.moveTo(x + g, y); c.lineTo(x + g, y + h); c.stroke();
          c.beginPath(); c.moveTo(x, y + g); c.lineTo(x + w, y + g); c.stroke();
        }
      },
      ["#a5f3fc", "#0284c7", "#1e3a8a"]
    );

    function drawPlasmaTube(drawPathFn, glowColor, tubeColor) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Dark outer casing
      drawPathFn(ctx);
      ctx.strokeStyle = "#082f49";
      ctx.lineWidth = 24;
      ctx.stroke();

      // Volumetric outer glow
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 18;
      drawPathFn(ctx);
      ctx.strokeStyle = tubeColor;
      ctx.lineWidth = 15;
      ctx.stroke();

      // White-hot inner core
      ctx.shadowBlur = 8;
      drawPathFn(ctx);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.94)";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();
    }

    // Cyan S-bend plasma conduit
    drawPlasmaTube((c) => {
      c.beginPath();
      c.moveTo(44, 72);
      c.lineTo(88, 72);
      c.quadraticCurveTo(110, 72, 110, 94);
      c.lineTo(110, 126);
      c.quadraticCurveTo(110, 148, 132, 148);
      c.lineTo(176, 148);
    }, "#00f0ff", "#06b6d4");

    // Magenta corner conduit
    drawPlasmaTube((c) => {
      c.beginPath();
      c.moveTo(44, 152);
      c.lineTo(72, 152);
    }, "#ff2e97", "#ec4899");

    // Lime conduit
    drawPlasmaTube((c) => {
      c.beginPath();
      c.moveTo(148, 68);
      c.lineTo(176, 68);
    }, "#4ade80", "#22c55e");

    // Brushed brass connector collars & energy nodes
    function drawBrassCollar(cx, cy, vertical) {
      ctx.save();
      ctx.translate(cx, cy);
      if (vertical) ctx.rotate(Math.PI / 2);
      const bg = ctx.createLinearGradient(0, -14, 0, 14);
      bg.addColorStop(0, "#fef08a");
      bg.addColorStop(0.5, "#d97706");
      bg.addColorStop(1, "#78350f");
      roundRect(ctx, -7, -14, 14, 28, 4);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = "#451a03";
      ctx.stroke();
      ctx.restore();
    }

    drawBrassCollar(56, 72, false);
    drawBrassCollar(164, 148, false);
    drawBrassCollar(110, 110, true);

    // Glowing node orbs
    [
      [72, 152, "#ff7cc2", "#ec4899"],
      [148, 68, "#86efac", "#22c55e"],
      [110, 110, "#fef9c3", "#f59e0b"],
    ].forEach(([nx, ny, c1, c2]) => {
      ctx.save();
      ctx.shadowColor = c2;
      ctx.shadowBlur = 14;
      const ng = ctx.createRadialGradient(nx - 4, ny - 4, 2, nx, ny, 16);
      ng.addColorStop(0, "#ffffff");
      ng.addColorStop(0.4, c1);
      ng.addColorStop(1, c2);
      ctx.beginPath();
      ctx.arc(nx, ny, 15, 0, Math.PI * 2);
      ctx.fillStyle = ng;
      ctx.fill();
      ctx.restore();
    });
  }

  function renderIconChest(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        const bg = c.createRadialGradient(size * 0.5, size * 0.48, 8, size * 0.5, size * 0.5, 130);
        bg.addColorStop(0, "#4c1d95");
        bg.addColorStop(0.55, "#1e1b4b");
        bg.addColorStop(1, "#090d1a");
        c.fillStyle = bg;
        c.fillRect(x, y, w, h);

        // Soft golden rays behind chest
        c.save();
        c.translate(size / 2, size / 2 + 6);
        for (let i = 0; i < 10; i++) {
          c.rotate((Math.PI * 2) / 10);
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(-14, -120);
          c.lineTo(14, -120);
          c.closePath();
          c.fillStyle = "rgba(253, 224, 71, 0.1)";
          c.fill();
        }
        c.restore();
      },
      ["#fef08a", "#d97706", "#78350f"]
    );

    ctx.save();
    ctx.translate(110, 120);

    // Shadow
    ctx.beginPath();
    ctx.ellipse(0, 46, 56, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.fill();

    // Glowing keyhole light beam upward
    const beamG = ctx.createLinearGradient(0, 12, 0, -76);
    beamG.addColorStop(0, "rgba(254, 240, 138, 0.85)");
    beamG.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = beamG;
    ctx.beginPath();
    ctx.moveTo(-10, 10);
    ctx.lineTo(-42, -74);
    ctx.lineTo(42, -74);
    ctx.lineTo(10, 10);
    ctx.closePath();
    ctx.fill();

    // Chest Lower Mahogany Body
    const mahog = ctx.createLinearGradient(-52, -4, 52, 42);
    mahog.addColorStop(0, "#b45309");
    mahog.addColorStop(0.5, "#78350f");
    mahog.addColorStop(1, "#451a03");
    roundRect(ctx, -52, -4, 104, 46, 12);
    ctx.fillStyle = mahog;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fbbf24";
    ctx.stroke();

    // Curved Lid
    const lidG = ctx.createLinearGradient(0, -48, 0, -2);
    lidG.addColorStop(0, "#d97706");
    lidG.addColorStop(0.55, "#92400e");
    lidG.addColorStop(1, "#451a03");
    ctx.beginPath();
    ctx.moveTo(-54, -2);
    ctx.quadraticCurveTo(-54, -46, 0, -46);
    ctx.quadraticCurveTo(54, -46, 54, -2);
    ctx.closePath();
    ctx.fillStyle = lidG;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fde047";
    ctx.stroke();

    // Brushed Gold Straps & Trim Band
    const goldB = ctx.createLinearGradient(-54, -10, 54, 4);
    goldB.addColorStop(0, "#fef9c3");
    goldB.addColorStop(0.5, "#fbbf24");
    goldB.addColorStop(1, "#b45309");
    roundRect(ctx, -54, -9, 108, 12, 4);
    ctx.fillStyle = goldB;
    ctx.fill();

    [-32, 32].forEach((sx) => {
      roundRect(ctx, sx - 5, -43, 10, 84, 3);
      ctx.fillStyle = goldB;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#78350f";
      ctx.stroke();
    });

    // Glowing Gold Front Lockplate
    ctx.save();
    ctx.shadowColor = "#fde047";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(0, 4, 14, 0, Math.PI * 2);
    ctx.fillStyle = goldB;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = "#451a03";
    ctx.stroke();
    ctx.restore();

    // Keyhole
    ctx.beginPath();
    ctx.arc(0, 2, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = "#fef9c3";
    ctx.fill();
    ctx.fillRect(-2.2, 3, 4.4, 7);

    // Floating Golden Sparkles
    function star(sx, sy, sz) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.3, -sz * 0.3);
      ctx.lineTo(sz, 0);
      ctx.lineTo(sz * 0.3, sz * 0.3);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 0.3, sz * 0.3);
      ctx.lineTo(-sz, 0);
      ctx.lineTo(-sz * 0.3, -sz * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    star(-44, -56, 8);
    star(46, -54, 9);
    star(0, -68, 7);
    star(56, 12, 6);
    ctx.restore();
  }

  function renderIconCarrom(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        // Dark-walnut outer rail frame inside squircle
        const wal = c.createLinearGradient(x, y, x + w, y + h);
        wal.addColorStop(0, "#4a2411");
        wal.addColorStop(0.5, "#2b1307");
        wal.addColorStop(1, "#160803");
        c.fillStyle = wal;
        c.fillRect(x, y, w, h);

        // Brushed-brass corner brackets
        const pad = 20;
        const innerX = x + pad;
        const innerY = y + pad;
        const innerW = w - pad * 2;
        const innerH = h - pad * 2;

        // Sunlit golden-maple playing surface
        const maple = c.createRadialGradient(
          size * 0.5,
          size * 0.48,
          8,
          size * 0.5,
          size * 0.5,
          innerW * 0.72
        );
        maple.addColorStop(0, "#fae5b4");
        maple.addColorStop(0.58, "#eec478");
        maple.addColorStop(1, "#d99c46");
        roundRect(c, innerX, innerY, innerW, innerH, 16);
        c.fillStyle = maple;
        c.fill();

        // Delicate maple wood grain lines
        c.save();
        roundRect(c, innerX, innerY, innerW, innerH, 16);
        c.clip();
        c.strokeStyle = "rgba(138, 78, 22, 0.12)";
        c.lineWidth = 1;
        for (let gy = innerY + 8; gy < innerY + innerH; gy += 12) {
          c.beginPath();
          c.moveTo(innerX, gy);
          c.lineTo(innerX + innerW, gy);
          c.stroke();
        }
        c.restore();

        // Brushed-brass inner frame trim
        roundRect(c, innerX, innerY, innerW, innerH, 16);
        c.lineWidth = 2.6;
        c.strokeStyle = "#d4a238";
        c.stroke();

        // 4 Netted Corner Pockets
        const pOff = 14;
        const pR = 11;
        [
          [innerX + pOff, innerY + pOff],
          [innerX + innerW - pOff, innerY + pOff],
          [innerX + pOff, innerY + innerH - pOff],
          [innerX + innerW - pOff, innerY + innerH - pOff],
        ].forEach(([px, py]) => {
          c.beginPath();
          c.arc(px, py, pR + 1.5, 0, Math.PI * 2);
          c.fillStyle = "#996b1d";
          c.fill();
          c.beginPath();
          c.arc(px, py, pR, 0, Math.PI * 2);
          c.fillStyle = "#0b0502";
          c.fill();
          c.lineWidth = 1.2;
          c.strokeStyle = "#e6b84c";
          c.stroke();
        });

        // Bottom & Top baseline accents
        c.strokeStyle = "rgba(69, 26, 3, 0.55)";
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(innerX + 34, innerY + innerH - 22);
        c.lineTo(innerX + innerW - 34, innerY + innerH - 22);
        c.moveTo(innerX + 34, innerY + 22);
        c.lineTo(innerX + innerW - 34, innerY + 22);
        c.stroke();

        // Red-and-Gold Center Mandala
        const mcx = size * 0.5;
        const mcy = size * 0.5;
        c.beginPath();
        c.arc(mcx, mcy, 34, 0, Math.PI * 2);
        c.lineWidth = 2;
        c.strokeStyle = "#9f1239";
        c.stroke();

        c.save();
        c.translate(mcx, mcy);
        for (let p = 0; p < 8; p++) {
          c.rotate(Math.PI / 4);
          c.beginPath();
          c.moveTo(0, -8);
          c.quadraticCurveTo(6, -19, 0, -30);
          c.quadraticCurveTo(-6, -19, 0, -8);
          c.closePath();
          c.fillStyle = p % 2 === 0 ? "rgba(159, 18, 57, 0.85)" : "rgba(24, 24, 27, 0.82)";
          c.fill();
        }
        c.restore();

        c.beginPath();
        c.arc(mcx, mcy, 10, 0, Math.PI * 2);
        c.fillStyle = "#9f1239";
        c.fill();
        c.lineWidth = 1.4;
        c.strokeStyle = "#fbbf24";
        c.stroke();
      },
      ["#fef08a", "#d4a238", "#78350f"]
    );

    // Subtle motion trail from Striker toward Queen
    ctx.save();
    ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(74, 152);
    ctx.lineTo(110, 110);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    function drawMiniCarromDisc(dx, dy, r, kind) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(dx + 2.5, dy + 3.5, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(18, 7, 2, 0.42)";
      ctx.fill();

      const g = ctx.createRadialGradient(dx - r * 0.3, dy - r * 0.3, 1, dx, dy, r);
      if (kind === "white") {
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.65, "#f4e0b8");
        g.addColorStop(1, "#9a6c34");
      } else if (kind === "black") {
        g.addColorStop(0, "#52525b");
        g.addColorStop(0.6, "#1f1f24");
        g.addColorStop(1, "#09090b");
      } else if (kind === "queen") {
        g.addColorStop(0, "#fda4af");
        g.addColorStop(0.55, "#e11d48");
        g.addColorStop(1, "#6b0a26");
      } else {
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.55, "#fef3c7");
        g.addColorStop(0.84, "#e6b84c");
        g.addColorStop(1, "#8c5d14");
      }
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();

      ctx.lineWidth = 1.4;
      ctx.strokeStyle =
        kind === "queen" || kind === "striker"
          ? "#fde047"
          : kind === "white"
          ? "rgba(120, 72, 24, 0.7)"
          : "rgba(212, 175, 110, 0.55)";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(dx, dy, r * 0.62, 0, Math.PI * 2);
      ctx.lineWidth = 1;
      ctx.strokeStyle =
        kind === "white"
          ? "rgba(148, 102, 48, 0.4)"
          : "rgba(254, 240, 138, 0.35)";
      ctx.stroke();

      if (kind === "striker") {
        ctx.save();
        ctx.translate(dx, dy);
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.25);
          ctx.lineTo(r * 0.14, -r * 0.54);
          ctx.lineTo(-r * 0.14, -r * 0.54);
          ctx.closePath();
          ctx.fillStyle = i % 2 === 0 ? "#065f46" : "#b45309";
          ctx.fill();
        }
        ctx.restore();
        ctx.beginPath();
        ctx.arc(dx, dy, r * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = "#e11d48";
        ctx.fill();
      }
      ctx.restore();
    }

    // Dynamic glossy 3D discs around mandala + Ruby Queen + Striker
    drawMiniCarromDisc(84, 96, 13, "white");
    drawMiniCarromDisc(134, 88, 13, "black");
    drawMiniCarromDisc(142, 132, 13, "white");
    drawMiniCarromDisc(104, 140, 13, "black");
    drawMiniCarromDisc(110, 110, 14, "queen");
    drawMiniCarromDisc(72, 152, 17.5, "striker");
  }

  function renderIconSweet(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        // Vibrant royal-blue arcade backdrop
        const bg = c.createRadialGradient(size * 0.5, size * 0.35, 10, size * 0.5, size * 0.52, w * 0.72);
        bg.addColorStop(0, "#3b82f6");
        bg.addColorStop(0.55, "#1d4ed8");
        bg.addColorStop(1, "#1e3a8a");
        c.fillStyle = bg;
        c.fillRect(x, y, w, h);

        // Sunken midnight-navy 8x8 puzzle board well
        const bw = w * 0.78;
        const bx = x + (w - bw) * 0.5;
        const by = y + (h - bw) * 0.5 + 4;
        roundRect(c, bx - 4, by - 4, bw + 8, bw + 8, 16);
        const rim = c.createLinearGradient(bx, by, bx + bw, by + bw);
        rim.addColorStop(0, "#fde047");
        rim.addColorStop(0.5, "#fb7185");
        rim.addColorStop(1, "#60a5fa");
        c.fillStyle = rim;
        c.fill();

        roundRect(c, bx, by, bw, bw, 13);
        c.fillStyle = "#0f1c3f";
        c.fill();

        // Subtle 8x8 cell pockets
        const pad = 6;
        const cs = (bw - pad * 2) / 8;
        for (let r = 0; r < 8; r++) {
          for (let col = 0; col < 8; col++) {
            const alt = (Math.floor(r / 4) + Math.floor(col / 4)) % 2 === 0;
            c.fillStyle = alt ? "#152658" : "#111f48";
            roundRect(c, bx + pad + col * cs + 0.8, by + pad + r * cs + 0.8, cs - 1.6, cs - 1.6, 2.5);
            c.fill();
          }
        }

        // Subtle golden-cyan energy shimmer along middle row
        const beam = c.createLinearGradient(bx, by + bw * 0.5, bx + bw, by + bw * 0.5);
        beam.addColorStop(0, "rgba(34, 211, 238, 0)");
        beam.addColorStop(0.5, "rgba(253, 224, 71, 0.35)");
        beam.addColorStop(1, "rgba(34, 211, 238, 0)");
        c.fillStyle = beam;
        c.fillRect(bx + 4, by + pad + cs * 3, bw - 8, cs * 2);
      },
      ["#fef08a", "#fb7185", "#1d4ed8"]
    );

    function drawMiniDessert(dx, dy, s, theme, tilt) {
      const r = s * 0.22;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(tilt);

      // Drop shadow
      ctx.fillStyle = "rgba(4, 9, 28, 0.52)";
      roundRect(ctx, -s * 0.5, -s * 0.5 + s * 0.1, s, s, r);
      ctx.fill();

      // 3D bottom lip
      const faceH = s * 0.92;
      ctx.fillStyle = theme === "donut" ? "#7c2d12" : theme === "icecream" ? "#78350f" : theme === "chocolate" ? "#1e0b04" : "#92400e";
      roundRect(ctx, -s * 0.5, -s * 0.5 + s * 0.08, s, faceH, r);
      ctx.fill();

      const x = -s * 0.5;
      const y = -s * 0.5;

      if (theme === "donut") {
        const g = ctx.createLinearGradient(x, y, x, y + faceH);
        g.addColorStop(0, "#fde68a"); g.addColorStop(0.6, "#f59e0b"); g.addColorStop(1, "#b45309");
        ctx.fillStyle = g; roundRect(ctx, x, y, s, faceH, r); ctx.fill();

        const p = s * 0.07;
        const glaze = ctx.createLinearGradient(x + p, y + p, x + s - p, y + faceH * 0.9);
        glaze.addColorStop(0, "#fecdd3"); glaze.addColorStop(0.35, "#fb7185"); glaze.addColorStop(1, "#be123c");
        ctx.fillStyle = glaze; roundRect(ctx, x + p, y + p * 0.7, s - p * 2, faceH * 0.84, r * 0.82); ctx.fill();

        ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.arc(0, -s * 0.04, s * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0f1c3f"; ctx.beginPath(); ctx.arc(0, -s * 0.04, s * 0.155, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = "rgba(255,255,255,0.78)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(0, -s * 0.04, s * 0.28, -2.5, -1.4); ctx.stroke();

        [[-0.25,-0.22,"#fef08a"], [0.25,-0.19,"#38bdf8"], [-0.24,0.16,"#ffffff"], [0.24,0.17,"#a7f3d0"]].forEach(([sx, sy, col], idx) => {
          ctx.strokeStyle = col; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(sx * s - 2, sy * s - 1); ctx.lineTo(sx * s + 2, sy * s + (idx % 2 ? -1 : 1)); ctx.stroke();
        });
      } else if (theme === "icecream") {
        const cg = ctx.createLinearGradient(x, y, x, y + faceH);
        cg.addColorStop(0, "#fde68a"); cg.addColorStop(0.6, "#d97706"); cg.addColorStop(1, "#92400e");
        ctx.fillStyle = cg; roundRect(ctx, x, y, s, faceH, r); ctx.fill();

        const p = s * 0.065;
        ctx.save();
        roundRect(ctx, x + p, y + p * 0.7, s - p * 2, faceH * 0.82, r * 0.84);
        ctx.clip();
        const mg = ctx.createLinearGradient(x, y, x + s, y + faceH);
        mg.addColorStop(0, "#d1fae5"); mg.addColorStop(0.5, "#34d399"); mg.addColorStop(1, "#059669");
        ctx.fillStyle = mg; ctx.fillRect(x, y, s, faceH);
        ctx.fillStyle = "#f472b6";
        ctx.beginPath();
        ctx.moveTo(x, y + faceH * 0.45);
        ctx.quadraticCurveTo(0, y + faceH * 0.2, x + s, y + faceH * 0.35);
        ctx.lineTo(x + s, y + faceH * 0.56);
        ctx.quadraticCurveTo(0, y + faceH * 0.4, x, y + faceH * 0.66);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(s * 0.19, -s * 0.2, s * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(s * 0.15, -s * 0.24, s * 0.04, 0, Math.PI * 2); ctx.fill();
      } else if (theme === "chocolate") {
        const bg = ctx.createLinearGradient(x, y, x + s, y + faceH);
        bg.addColorStop(0, "#9a582d"); bg.addColorStop(0.4, "#5c2d16"); bg.addColorStop(1, "#2b1006");
        ctx.fillStyle = bg; roundRect(ctx, x, y, s, faceH, r); ctx.fill();

        const p = s * 0.14;
        const tg = ctx.createLinearGradient(x + p, y + p, x + s - p, y + faceH - p);
        tg.addColorStop(0, "#854628"); tg.addColorStop(1, "#3b190b");
        ctx.fillStyle = tg; roundRect(ctx, x + p, y + p * 0.85, s - p * 2, faceH - p * 1.85, r * 0.6); ctx.fill();

        ctx.save();
        roundRect(ctx, x + 2, y + 2, s - 4, faceH - 4, r * 0.85);
        ctx.clip();
        ctx.lineCap = "round";
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = s * 0.12;
        ctx.beginPath(); ctx.moveTo(x - 2, y + faceH * 0.62); ctx.bezierCurveTo(x + s * 0.3, y + faceH * 0.25, x + s * 0.65, y + faceH * 0.8, x + s + 2, y + faceH * 0.3); ctx.stroke();
        ctx.restore();
      } else {
        ctx.save();
        roundRect(ctx, x, y, s, faceH, r);
        ctx.clip();
        const sg = ctx.createLinearGradient(x, y, x, y + faceH);
        sg.addColorStop(0, "#fef08a"); sg.addColorStop(0.7, "#f59e0b"); sg.addColorStop(1, "#b45309");
        ctx.fillStyle = sg; ctx.fillRect(x, y, s, faceH);
        ctx.fillStyle = "#e11d48"; ctx.fillRect(x, y + faceH * 0.58, s, faceH * 0.13);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(x, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s, y + faceH * 0.4);
        ctx.quadraticCurveTo(x + s * 0.75, y + faceH * 0.54, 0, y + faceH * 0.4);
        ctx.quadraticCurveTo(x + s * 0.25, y + faceH * 0.54, x, y + faceH * 0.4);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.ellipse(-s * 0.08, -s * 0.3, s * 0.08, s * 0.04, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(s * 0.02, -s * 0.23, s * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-s * 0.02, -s * 0.27, s * 0.035, 0, Math.PI * 2); ctx.fill();
      }

      ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
      ctx.lineWidth = 1.6;
      roundRect(ctx, x + 0.5, y + 0.5, s - 1, faceH - 1, r);
      ctx.stroke();
      ctx.restore();
    }

    // 4 Dynamic Glossy 3D Dessert Blocks over the 8x8 Grid
    drawMiniDessert(82, 86, 52, "donut", -0.09);
    drawMiniDessert(138, 84, 52, "icecream", 0.07);
    drawMiniDessert(84, 142, 52, "chocolate", 0.05);
    drawMiniDessert(140, 140, 52, "cake", -0.07);

    // Golden Crown + Sparkles at Top Center
    ctx.save();
    ctx.translate(110, 44);
    ctx.shadowColor = "rgba(251, 191, 36, 0.9)";
    ctx.shadowBlur = 10;
    const cg = ctx.createLinearGradient(0, -12, 0, 10);
    cg.addColorStop(0, "#fef9c3");
    cg.addColorStop(0.55, "#fbbf24");
    cg.addColorStop(1, "#d97706");
    ctx.fillStyle = cg;
    ctx.strokeStyle = "#fffbeb";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-14, 8);
    ctx.lineTo(14, 8);
    ctx.lineTo(12, -5);
    ctx.lineTo(5, 1);
    ctx.lineTo(0, -10);
    ctx.lineTo(-5, 1);
    ctx.lineTo(-12, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Twinkling golden sparkles
    [
      [48, 54, 7, "#fef08a"],
      [172, 54, 8, "#ffffff"],
      [46, 168, 6, "#fde047"],
      [174, 166, 7, "#fda4af"],
    ].forEach(([sx, sy, sz, col]) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.3, -sz * 0.3);
      ctx.lineTo(sz, 0);
      ctx.lineTo(sz * 0.3, sz * 0.3);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 0.3, sz * 0.3);
      ctx.lineTo(-sz, 0);
      ctx.lineTo(-sz * 0.3, -sz * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  function renderIconWaterSort(ctx, size) {
    const liquidPal = {
      ruby: { top: "#ff748e", mid: "#e11d48", deep: "#881337", rim: "#ffe4ea", glow: "rgba(244, 63, 94, 0.58)" },
      sapphire: { top: "#70b5ff", mid: "#2563eb", deep: "#1e3a8a", rim: "#dbeafe", glow: "rgba(59, 130, 246, 0.56)" },
      emerald: { top: "#4ade80", mid: "#10b981", deep: "#065f46", rim: "#d1fae5", glow: "rgba(16, 185, 129, 0.58)" },
      amber: { top: "#ffb357", mid: "#ea580c", deep: "#9a3412", rim: "#ffedd5", glow: "rgba(249, 115, 22, 0.58)" },
    };

    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        // Deep Royal Emerald-Teal Sanctuary backdrop
        const bg = c.createRadialGradient(size * 0.5, size * 0.35, 10, size * 0.5, size * 0.52, w * 0.72);
        bg.addColorStop(0, "#197b6d");
        bg.addColorStop(0.55, "#0d4c46");
        bg.addColorStop(1, "#042020");
        c.fillStyle = bg;
        c.fillRect(x, y, w, h);

        // Subtle stained-glass gold conservatory arch tracery
        c.strokeStyle = "rgba(250, 214, 118, 0.28)";
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(x + 22, y + h);
        c.lineTo(x + 22, y + 72);
        c.arc(size * 0.5, y + 72, w * 0.5 - 22, Math.PI, 0, false);
        c.lineTo(x + w - 22, y + h);
        c.stroke();

        // Volumetric golden sunbeam sweep
        c.save();
        c.translate(x + w * 0.25, y - 12);
        c.rotate(-0.35);
        const ray = c.createLinearGradient(0, 0, 56, 0);
        ray.addColorStop(0, "rgba(255, 244, 198, 0)");
        ray.addColorStop(0.5, "rgba(253, 228, 148, 0.20)");
        ray.addColorStop(1, "rgba(255, 244, 198, 0)");
        c.fillStyle = ray;
        c.fillRect(0, 0, 56, h + 40);
        c.restore();

        // 3D Beveled Carrara Marble & Burnished Gold Pedestal Shelf
        const shLeft = x + 16;
        const shRight = x + w - 16;
        const shW = shRight - shLeft;
        const surfY = y + h - 32;
        const deckH = 10;
        const trimH = 7;

        c.fillStyle = "rgba(2, 12, 12, 0.56)";
        roundRect(c, shLeft + 4, surfY + deckH + trimH - 1, shW - 8, 9, 4);
        c.fill();

        c.beginPath();
        c.moveTo(shLeft + 8, surfY);
        c.lineTo(shRight - 8, surfY);
        c.lineTo(shRight, surfY + deckH);
        c.lineTo(shLeft, surfY + deckH);
        c.closePath();
        const mG = c.createLinearGradient(0, surfY, 0, surfY + deckH);
        mG.addColorStop(0, "#ded7c8");
        mG.addColorStop(0.35, "#faf7f0");
        mG.addColorStop(1, "#cfc5b2");
        c.fillStyle = mG;
        c.fill();

        // Glowing colored caustic pools beneath each crystal tube
        [
          { cx: 67, glow: liquidPal.emerald.glow },
          { cx: 110, glow: liquidPal.sapphire.glow },
          { cx: 153, glow: liquidPal.amber.glow },
        ].forEach((pt) => {
          const cg = c.createRadialGradient(pt.cx, surfY + 5, 2, pt.cx, surfY + 5, 24);
          cg.addColorStop(0, pt.glow);
          cg.addColorStop(1, "rgba(255, 255, 255, 0)");
          c.fillStyle = cg;
          c.beginPath();
          c.ellipse(pt.cx, surfY + 5, 24, 4.5, 0, 0, Math.PI * 2);
          c.fill();
        });

        roundRect(c, shLeft, surfY + deckH - 0.5, shW, trimH + 0.5, 2.5);
        const gTrim = c.createLinearGradient(shLeft, 0, shRight, 0);
        gTrim.addColorStop(0, "#8d5f14");
        gTrim.addColorStop(0.28, "#f7dd8b");
        gTrim.addColorStop(0.55, "#fff2c2");
        gTrim.addColorStop(0.82, "#d49d30");
        gTrim.addColorStop(1, "#845812");
        c.fillStyle = gTrim;
        c.fill();
      },
      ["#fff0b5", "#d49f35", "#09443e"]
    );

    function traceMiniTube(cx, topY, tw, th, insetPx) {
      const iw = tw - insetPx * 2;
      const ih = th - insetPx * 1.4;
      const it = topY + insetPx * 0.4;
      const r = iw * 0.5;
      const bodyBot = it + ih - r;
      ctx.beginPath();
      ctx.moveTo(cx - r, it);
      ctx.lineTo(cx - r, bodyBot);
      ctx.arc(cx, bodyBot, r, Math.PI, 0, true);
      ctx.lineTo(cx + r, it);
      ctx.closePath();
    }

    function drawMiniCrystalTube(cx, topY, tw, th, layers, cork, beam, tilt) {
      if (beam) {
        ctx.save();
        const bCy = topY + th * 0.45;
        const bg = ctx.createRadialGradient(cx, bCy, 4, cx, bCy, tw * 1.35);
        bg.addColorStop(0, "rgba(253, 232, 152, 0.40)");
        bg.addColorStop(0.6, "rgba(250, 212, 108, 0.14)");
        bg.addColorStop(1, "rgba(250, 212, 108, 0)");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(cx, bCy, tw * 1.35, th * 0.88, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(cx, topY + th * 0.5);
      ctx.rotate(tilt || 0);
      ctx.translate(-cx, -(topY + th * 0.5));

      // Back glass body
      traceMiniTube(cx, topY, tw, th, 0);
      const backG = ctx.createLinearGradient(cx - tw * 0.5, 0, cx + tw * 0.5, 0);
      backG.addColorStop(0, "rgba(180, 238, 232, 0.25)");
      backG.addColorStop(0.3, "rgba(255, 255, 255, 0.36)");
      backG.addColorStop(0.8, "rgba(160, 224, 218, 0.14)");
      backG.addColorStop(1, "rgba(180, 238, 232, 0.28)");
      ctx.fillStyle = backG;
      ctx.fill();

      // Liquid layers clipped inside bore
      ctx.save();
      traceMiniTube(cx, topY, tw, th, 2.4);
      ctx.clip();
      const usableH = th * 0.80;
      const liqBottom = topY + th * 0.975;
      const unitH = usableH / 4;
      const hw = tw * 0.56;

      layers.forEach((key, idx) => {
        const p = liquidPal[key];
        const yBot = liqBottom - idx * unitH;
        const yTop = yBot - unitH;
        const lg = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
        lg.addColorStop(0, p.deep);
        lg.addColorStop(0.28, p.mid);
        lg.addColorStop(0.5, p.top);
        lg.addColorStop(1, p.deep);
        ctx.fillStyle = lg;
        ctx.fillRect(cx - hw, yTop, hw * 2, unitH + (idx === 0 ? 14 : 1));

        if (idx === layers.length - 1) {
          ctx.fillStyle = p.rim;
          ctx.beginPath();
          ctx.ellipse(cx, yTop, hw * 0.92, 2.8, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = "rgba(255,255,255,0.34)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx - hw, yTop);
          ctx.lineTo(cx + hw, yTop);
          ctx.stroke();
        }
      });

      // Shimmering micro-bubbles
      [[-0.22, 0.22, 1.5], [0.18, 0.42, 1.2], [-0.08, 0.65, 1.6], [0.14, 0.8, 1.1]].forEach(([rx, ry, br]) => {
        const bx = cx + rx * tw * 0.65;
        const by = liqBottom - ry * (layers.length * unitH - 6);
        ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Specular highlight streaks
      ctx.save();
      traceMiniTube(cx, topY, tw, th, 0);
      ctx.clip();
      const sL = ctx.createLinearGradient(cx - tw * 0.45, 0, cx - tw * 0.14, 0);
      sL.addColorStop(0, "rgba(255,255,255,0)");
      sL.addColorStop(0.45, "rgba(255,255,255,0.58)");
      sL.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sL;
      ctx.fillRect(cx - tw * 0.45, topY, tw * 0.32, th);
      ctx.restore();

      // Outer glass rim
      traceMiniTube(cx, topY, tw, th, 0);
      ctx.strokeStyle = cork ? "rgba(250, 216, 118, 0.94)" : "rgba(225, 244, 240, 0.72)";
      ctx.lineWidth = cork ? 1.8 : 1.4;
      ctx.stroke();

      // Glass lip collar
      const lipW = tw * 1.14;
      const lipH = 6.2;
      const lipX = cx - lipW * 0.5;
      const lipY = topY - lipH * 0.45;
      const lGrad = ctx.createLinearGradient(lipX, lipY, lipX + lipW, lipY + lipH);
      lGrad.addColorStop(0, "rgba(255,255,255,0.95)");
      lGrad.addColorStop(0.5, "rgba(212,244,240,0.78)");
      lGrad.addColorStop(1, "rgba(232,194,98,0.84)");
      roundRect(ctx, lipX, lipY, lipW, lipH, lipH * 0.5);
      ctx.fillStyle = lGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(247, 214, 116, 0.88)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Gold-rimmed cork stopper
      if (cork) {
        const ctW = tw * 0.82;
        const cbW = tw * 0.64;
        const ch = 10.5;
        const cbY = topY + 1.5;
        const ctY = cbY - ch;
        const cg = ctx.createLinearGradient(cx - ctW * 0.5, 0, cx + ctW * 0.5, 0);
        cg.addColorStop(0, "#966534");
        cg.addColorStop(0.4, "#deb078");
        cg.addColorStop(1, "#7c4e22");
        ctx.beginPath();
        ctx.moveTo(cx - ctW * 0.5, ctY + 2);
        ctx.lineTo(cx + ctW * 0.5, ctY + 2);
        ctx.lineTo(cx + cbW * 0.5, cbY);
        ctx.lineTo(cx - cbW * 0.5, cbY);
        ctx.closePath();
        ctx.fillStyle = cg;
        ctx.fill();

        const capW = ctW * 1.1;
        const capH = 4.8;
        const capG = ctx.createLinearGradient(cx - capW * 0.5, 0, cx + capW * 0.5, 0);
        capG.addColorStop(0, "#a67418");
        capG.addColorStop(0.4, "#fff0b2");
        capG.addColorStop(1, "#875b10");
        roundRect(ctx, cx - capW * 0.5, ctY - capH * 0.42, capW, capH, capH * 0.45);
        ctx.fillStyle = capG;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 251, 232, 0.94)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      ctx.restore();
    }

    // 3 Gleaming 3D Crystal Tubes on the Marble-Gold Pedestal Shelf
    drawMiniCrystalTube(67, 68, 32, 108, ["emerald", "emerald", "emerald", "emerald"], true, true, -0.02);
    drawMiniCrystalTube(110, 62, 33, 114, ["sapphire", "amber", "ruby", "emerald"], false, false, 0);
    drawMiniCrystalTube(153, 70, 32, 106, ["amber", "ruby", "sapphire"], false, false, 0.04);

    // Golden Sanctuary Sparkles
    [
      [44, 58, 6.5, "#fff1b8"],
      [88, 52, 5.5, "#fde68a"],
      [172, 58, 6, "#ffe4ea"],
    ].forEach(([sx, sy, sz, col]) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.3, -sz * 0.3);
      ctx.lineTo(sz, 0);
      ctx.lineTo(sz * 0.3, sz * 0.3);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 0.3, sz * 0.3);
      ctx.lineTo(-sz, 0);
      ctx.lineTo(-sz * 0.3, -sz * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  function renderIconPool(ctx, size) {
    drawSquircleBase(ctx, size, 14, 36, (c, x, y, w, h) => {
      // Rich emerald tournament felt with overhead pool-lamp glow
      const felt = c.createRadialGradient(size * 0.52, size * 0.44, 8, size * 0.5, size * 0.5, w * 0.72);
      felt.addColorStop(0, "#199c6b");
      felt.addColorStop(0.55, "#0d6444");
      felt.addColorStop(1, "#04291b");
      c.fillStyle = felt;
      c.fillRect(x, y, w, h);

      // Angled 3D mahogany rail & gold corner casting along top-left
      c.save();
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + w * 0.75, y);
      c.lineTo(x + w * 0.58, y + 30);
      c.lineTo(x + 30, y + 30);
      c.lineTo(x + 30, y + h * 0.65);
      c.lineTo(x, y + h * 0.78);
      c.closePath();
      const railGrad = c.createLinearGradient(x, y, x + 48, y + 48);
      railGrad.addColorStop(0, "#7c2d12");
      railGrad.addColorStop(0.5, "#451a03");
      railGrad.addColorStop(1, "#270e02");
      c.fillStyle = railGrad;
      c.fill();

      // Gold corner pocket casting
      const goldCast = c.createLinearGradient(x, y, x + 36, y + 36);
      goldCast.addColorStop(0, "#fef08a");
      goldCast.addColorStop(0.5, "#d4a64a");
      goldCast.addColorStop(1, "#855e18");
      c.fillStyle = goldCast;
      c.beginPath();
      c.arc(x + 22, y + 22, 16, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#030712";
      c.beginPath();
      c.arc(x + 24, y + 24, 11, 0, Math.PI * 2);
      c.fill();
      c.restore();

      function draw3DBall(bx, by, r, color, stripe, num) {
        c.save();
        // Contact shadow
        c.fillStyle = "rgba(0, 0, 0, 0.5)";
        c.beginPath();
        c.ellipse(bx + r * 0.18, by + r * 0.28, r * 1.02, r * 0.88, 0, 0, Math.PI * 2);
        c.fill();

        // Sphere base
        c.fillStyle = stripe ? "#f8fafc" : color;
        c.beginPath();
        c.arc(bx, by, r, 0, Math.PI * 2);
        c.fill();

        if (stripe) {
          c.save();
          c.beginPath();
          c.arc(bx, by, r, 0, Math.PI * 2);
          c.clip();
          c.fillStyle = color;
          c.fillRect(bx - r, by - r * 0.48, r * 2, r * 0.96);
          c.restore();
        }

        // Number disc
        c.fillStyle = "#f8fafc";
        c.beginPath();
        c.arc(bx, by, r * 0.44, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#09090b";
        c.font = `900 ${Math.round(r * 0.68)}px Outfit, sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(String(num), bx, by + 1);

        // 3D spherical gloss
        const hl = c.createRadialGradient(bx - r * 0.35, by - r * 0.35, 1, bx, by, r);
        hl.addColorStop(0, "rgba(255, 255, 255, 0.85)");
        hl.addColorStop(0.28, "rgba(255, 255, 255, 0.18)");
        hl.addColorStop(0.7, "rgba(0, 0, 0, 0)");
        hl.addColorStop(1, "rgba(0, 0, 0, 0.42)");
        c.fillStyle = hl;
        c.beginPath();
        c.arc(bx, by, r, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      // Secondary solid & striped balls
      draw3DBall(size * 0.33, size * 0.68, size * 0.115, "#dc2626", false, 3);
      draw3DBall(size * 0.72, size * 0.36, size * 0.11, "#f59e0b", true, 9);

      // Hero glossy 3D 8-Ball
      draw3DBall(size * 0.56, size * 0.55, size * 0.21, "#111827", false, 8);

      // Diagonally angled 3D wooden cue stick with chalked tip
      c.save();
      c.lineCap = "round";
      const tx = size * 0.41;
      const ty = size * 0.41;
      const bx = size * 0.1;
      const by = size * 0.12;
      c.strokeStyle = "rgba(0, 0, 0, 0.48)";
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(tx + 3, ty + 5);
      c.lineTo(bx + 3, by + 5);
      c.stroke();

      const cueG = c.createLinearGradient(tx, ty, bx, by);
      cueG.addColorStop(0, "#38bdf8");
      cueG.addColorStop(0.08, "#f8fafc");
      cueG.addColorStop(0.14, "#fde68a");
      cueG.addColorStop(0.65, "#d97706");
      cueG.addColorStop(1, "#451a03");
      c.strokeStyle = cueG;
      c.lineWidth = 8.5;
      c.beginPath();
      c.moveTo(tx, ty);
      c.lineTo(bx, by);
      c.stroke();
      c.restore();
    }, ["#a7f3d0", "#10b981", "#064e3b"]);
  }

  function renderIconChess(ctx, size) {
    drawSquircleBase(ctx, size, 14, 36, (c, x, y, w, h) => {
      // Royal obsidian backdrop with volumetric golden spotlight
      const bg = c.createRadialGradient(size * 0.5, size * 0.22, 8, size * 0.5, size * 0.5, w * 0.78);
      bg.addColorStop(0, "#312512");
      bg.addColorStop(0.45, "#151a28");
      bg.addColorStop(1, "#05070e");
      c.fillStyle = bg;
      c.fillRect(x, y, w, h);

      // Volumetric spotlight beam
      const beam = c.createLinearGradient(size * 0.5, y, size * 0.5, y + h * 0.85);
      beam.addColorStop(0, "rgba(253, 224, 71, 0.34)");
      beam.addColorStop(0.65, "rgba(245, 185, 66, 0.08)");
      beam.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(size * 0.35, y);
      c.lineTo(size * 0.65, y);
      c.lineTo(size * 0.92, y + h * 0.86);
      c.lineTo(size * 0.08, y + h * 0.86);
      c.closePath();
      c.fill();

      // 3D Perspective Walnut-and-Ivory Chessboard Stage
      c.save();
      const topY = size * 0.6;
      const botY = size * 0.88;
      const topW = size * 0.56;
      const botW = size * 0.82;
      // Gold board bevel base
      c.fillStyle = "#855e18";
      c.beginPath();
      c.moveTo(size * 0.5 - topW * 0.5 - 4, topY - 2);
      c.lineTo(size * 0.5 + topW * 0.5 + 4, topY - 2);
      c.lineTo(size * 0.5 + botW * 0.5 + 5, botY + 8);
      c.lineTo(size * 0.5 - botW * 0.5 - 5, botY + 8);
      c.closePath();
      c.fill();

      for (let r = 0; r < 3; r++) {
        const t0 = r / 3;
        const t1 = (r + 1) / 3;
        const y0 = topY + (botY - topY) * t0;
        const y1 = topY + (botY - topY) * t1;
        const w0 = topW + (botW - topW) * t0;
        const w1 = topW + (botW - topW) * t1;
        for (let col = 0; col < 4; col++) {
          const f0 = col / 4;
          const f1 = (col + 1) / 4;
          const x00 = size * 0.5 - w0 * 0.5 + w0 * f0;
          const x01 = size * 0.5 - w0 * 0.5 + w0 * f1;
          const x10 = size * 0.5 - w1 * 0.5 + w1 * f0;
          const x11 = size * 0.5 - w1 * 0.5 + w1 * f1;
          c.fillStyle = (r + col) % 2 === 0 ? "#f3eedc" : "#5c3a21";
          c.beginPath();
          c.moveTo(x00, y0);
          c.lineTo(x01, y0);
          c.lineTo(x11, y1);
          c.lineTo(x10, y1);
          c.closePath();
          c.fill();
        }
      }
      c.restore();

      // Glowing Royal Crown Emblem at top
      c.save();
      const crY = size * 0.22;
      c.fillStyle = "#fcd34d";
      c.shadowColor = "rgba(251, 191, 36, 0.75)";
      c.shadowBlur = 10;
      c.beginPath();
      c.moveTo(size * 0.42, crY + 8);
      c.lineTo(size * 0.4, crY - 4);
      c.lineTo(size * 0.46, crY + 2);
      c.lineTo(size * 0.5, crY - 8);
      c.lineTo(size * 0.54, crY + 2);
      c.lineTo(size * 0.6, crY - 4);
      c.lineTo(size * 0.58, crY + 8);
      c.closePath();
      c.fill();
      c.restore();

      // Sculpted 3D Metallic Gold Knight (left)
      c.save();
      const kx = size * 0.37;
      const ky = size * 0.72;
      c.fillStyle = "rgba(0,0,0,0.55)";
      c.beginPath();
      c.ellipse(kx, ky + 3, 20, 6, 0, 0, Math.PI * 2);
      c.fill();
      const kGrad = c.createLinearGradient(kx - 16, ky - 58, kx + 18, ky);
      kGrad.addColorStop(0, "#fef9c3");
      kGrad.addColorStop(0.45, "#f59e0b");
      kGrad.addColorStop(1, "#78350f");
      c.fillStyle = kGrad;
      c.strokeStyle = "#fef08a";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(kx - 16, ky);
      c.lineTo(kx + 16, ky);
      c.lineTo(kx + 12, ky - 18);
      c.quadraticCurveTo(kx + 20, ky - 40, kx + 4, ky - 52);
      c.lineTo(kx - 2, ky - 58);
      c.lineTo(kx - 18, ky - 42);
      c.quadraticCurveTo(kx - 20, ky - 32, kx - 8, ky - 30);
      c.quadraticCurveTo(kx - 12, ky - 14, kx - 16, ky);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      // Sculpted 3D Obsidian King (right)
      c.save();
      const gx = size * 0.63;
      const gy = size * 0.74;
      c.fillStyle = "rgba(0,0,0,0.6)";
      c.beginPath();
      c.ellipse(gx, gy + 3, 22, 6.5, 0, 0, Math.PI * 2);
      c.fill();
      const gGrad = c.createLinearGradient(gx - 18, gy - 68, gx + 18, gy);
      gGrad.addColorStop(0, "#475569");
      gGrad.addColorStop(0.45, "#1e293b");
      gGrad.addColorStop(1, "#020617");
      c.fillStyle = gGrad;
      c.strokeStyle = "#fcd34d";
      c.lineWidth = 1.8;
      // Cross
      c.beginPath();
      c.moveTo(gx, gy - 72);
      c.lineTo(gx, gy - 58);
      c.moveTo(gx - 6, gy - 66);
      c.lineTo(gx + 6, gy - 66);
      c.stroke();
      // King body
      c.beginPath();
      c.moveTo(gx - 17, gy);
      c.lineTo(gx + 17, gy);
      c.lineTo(gx + 12, gy - 20);
      c.quadraticCurveTo(gx + 22, gy - 44, gx + 10, gy - 54);
      c.quadraticCurveTo(gx, gy - 60, gx - 10, gy - 54);
      c.quadraticCurveTo(gx - 22, gy - 44, gx - 12, gy - 20);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }, ["#fef08a", "#d4a64a", "#78350f"]);
  }

  function drawRetroSquircle(c, size, bgTop, bgBot, borderColors, drawArtFn) {
    drawSquircleBase(c, size, 12, 44, (ctx, x, y, w, h) => {
      const g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, bgTop);
      g.addColorStop(1, bgBot);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, w, h);

      ctx.fillStyle = "rgba(255,255,255,0.06)";
      for (let gy = y + 18; gy < y + h; gy += 16) {
        ctx.fillRect(x, gy, w, 1);
      }
      drawArtFn(ctx, size);
    }, borderColors);
  }

  function renderIconPixelRingSlam(c, size) {
    drawRetroSquircle(c, size, "#4c1d95", "#090d1a", ["#f472b6", "#a855f7", "#3b0764"], (ctx, s) => {
      // Wrestling ring mat & corner posts
      ctx.fillStyle = "#1e1b4b";
      ctx.fillRect(s * 0.2, s * 0.44, s * 0.6, s * 0.34);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 4;
      ctx.strokeRect(s * 0.2, s * 0.44, s * 0.6, s * 0.34);

      // Ring ropes
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(s * 0.2, s * 0.52);
      ctx.lineTo(s * 0.8, s * 0.52);
      ctx.stroke();

      // Two pixel brawlers facing off
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(s * 0.28, s * 0.35, 22, 28);
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(s * 0.31, s * 0.25, 16, 14);

      ctx.fillStyle = "#f97316";
      ctx.fillRect(s * 0.61, s * 0.35, 22, 28);
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(s * 0.64, s * 0.25, 16, 14);

      // Impact star burst
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.42, 11, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function renderIconContra(c, size) {
    drawRetroSquircle(c, size, "#7f1d1d", "#0f172a", ["#fca5a5", "#ef4444", "#7f1d1d"], (ctx, s) => {
      // Spread-gun 5-way laser fan
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 4;
      [-0.45, -0.22, 0, 0.22, 0.45].forEach((a) => {
        ctx.beginPath();
        ctx.moveTo(s * 0.34, s * 0.56);
        ctx.lineTo(s * 0.34 + Math.cos(a) * 95, s * 0.56 + Math.sin(a) * 95);
        ctx.stroke();
      });
      // Commando bust & red headband
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(s * 0.22, s * 0.46, 36, 48);
      ctx.fillStyle = "#fde68a";
      ctx.beginPath();
      ctx.arc(s * 0.3, s * 0.4, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(s * 0.21, s * 0.34, 42, 9);
      // [S] badge
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(s * 0.72, s * 0.28, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "900 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("S", s * 0.72, s * 0.31);
    });
  }

  function renderIconMetalSlug(c, size) {
    drawRetroSquircle(c, size, "#78350f", "#1e1b4b", ["#fde047", "#f59e0b", "#78350f"], (ctx, s) => {
      // 3D Mini Slug Tank
      ctx.fillStyle = "#334155";
      roundRect(ctx, s * 0.2, s * 0.62, s * 0.58, 28, 14);
      ctx.fill();
      ctx.fillStyle = "#facc15";
      roundRect(ctx, s * 0.25, s * 0.46, s * 0.46, 32, 8);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      roundRect(ctx, s * 0.34, s * 0.33, s * 0.28, 22, 7);
      ctx.fill();
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(s * 0.58, s * 0.38, 44, 10);
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(s * 0.82, s * 0.43, 10, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function renderIconAdventureIsland(c, size) {
    drawRetroSquircle(c, size, "#0284c7", "#065f46", ["#6ee7b7", "#10b981", "#064e3b"], (ctx, s) => {
      // Skateboard
      ctx.fillStyle = "#ec4899";
      roundRect(ctx, s * 0.22, s * 0.68, s * 0.56, 14, 7);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(s * 0.32, s * 0.78, 8, 0, Math.PI * 2);
      ctx.arc(s * 0.68, s * 0.78, 8, 0, Math.PI * 2);
      ctx.fill();
      // 3D Stone Axe
      ctx.fillStyle = "#b45309";
      ctx.fillRect(s * 0.46, s * 0.3, 12, 76);
      ctx.fillStyle = "#e2e8f0";
      roundRect(ctx, s * 0.3, s * 0.26, 48, 26, 8);
      ctx.fill();
    });
  }

  function renderIconDoubleDragon(c, size) {
    drawRetroSquircle(c, size, "#831843", "#1e1b4b", ["#f9a8d4", "#ec4899", "#831843"], (ctx, s) => {
      // Impact star
      ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.5, 56, 0, Math.PI * 2);
      ctx.fill();
      // 3D Fist
      ctx.fillStyle = "#fb923c";
      roundRect(ctx, s * 0.3, s * 0.32, s * 0.4, s * 0.36, 16);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(s * 0.34, s * 0.64, s * 0.32, 18);
    });
  }

  function renderIconAlienBlaster(c, size) {
    drawRetroSquircle(c, size, "#4c1d95", "#090d1a", ["#c4b5fd", "#8b5cf6", "#4c1d95"], (ctx, s) => {
      // Plasma beam
      ctx.fillStyle = "#00f0ff";
      ctx.fillRect(s * 0.46, s * 0.46, s * 0.38, 10);
      // Jetpack Helmet
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.arc(s * 0.38, s * 0.48, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#06b6d4";
      roundRect(ctx, s * 0.36, s * 0.4, 28, 16, 6);
      ctx.fill();
      // Jet flame
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(s * 0.2, s * 0.58);
      ctx.lineTo(s * 0.3, s * 0.58);
      ctx.lineTo(s * 0.25, s * 0.8);
      ctx.fill();
    });
  }

  function renderIconSuperJumper(c, size) {
    drawRetroSquircle(c, size, "#2563eb", "#1e3a8a", ["#fde047", "#f59e0b", "#b45309"], (ctx, s) => {
      // 3D Question Block
      const bx = s * 0.27;
      const by = s * 0.28;
      const bs = s * 0.46;
      ctx.fillStyle = "#facc15";
      roundRect(ctx, bx, by, bs, bs, 14);
      ctx.fill();
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#78350f";
      ctx.font = "900 58px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("?", s * 0.5, s * 0.61);
    });
  }

  function renderIconSkyStriker(c, size) {
    drawRetroSquircle(c, size, "#0369a1", "#0f172a", ["#67e8f9", "#06b6d4", "#0e7490"], (ctx, s) => {
      // Fighter Jet
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(s * 0.5, s * 0.2);
      ctx.lineTo(s * 0.78, s * 0.64);
      ctx.lineTo(s * 0.56, s * 0.58);
      ctx.lineTo(s * 0.6, s * 0.78);
      ctx.lineTo(s * 0.5, s * 0.72);
      ctx.lineTo(s * 0.4, s * 0.78);
      ctx.lineTo(s * 0.44, s * 0.58);
      ctx.lineTo(s * 0.22, s * 0.64);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#00f0ff";
      ctx.beginPath();
      ctx.ellipse(s * 0.5, s * 0.42, 7, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function renderIconKungFu(c, size) {
    drawRetroSquircle(c, size, "#9a3412", "#450a0a", ["#fdba74", "#f97316", "#9a3412"], (ctx, s) => {
      // Sunburst
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.48, 44, 0, Math.PI * 2);
      ctx.fill();
      // Martial artist silhouette
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(s * 0.44, s * 0.34, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 12;
      ctx.strokeStyle = "#0f172a";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s * 0.44, s * 0.44);
      ctx.lineTo(s * 0.42, s * 0.62);
      ctx.lineTo(s * 0.76, s * 0.46); // flying kick
      ctx.moveTo(s * 0.42, s * 0.62);
      ctx.lineTo(s * 0.3, s * 0.78);
      ctx.stroke();
    });
  }

  function renderIconBrickSmash(c, size) {
    drawRetroSquircle(c, size, "#0f766e", "#090d1a", ["#5eead4", "#14b8a6", "#0f766e"], (ctx, s) => {
      const cols = ["#ef4444", "#f97316", "#facc15", "#22c55e"];
      cols.forEach((col, r) => {
        ctx.fillStyle = col;
        for (let i = 0; i < 3; i++) {
          roundRect(ctx, s * 0.2 + i * 46, s * 0.24 + r * 18, 40, 12, 4);
          ctx.fill();
        }
      });
      // Paddle & ball
      ctx.fillStyle = "#38bdf8";
      roundRect(ctx, s * 0.28, s * 0.74, s * 0.44, 14, 7);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(s * 0.54, s * 0.62, 10, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function renderIconBlockStack(c, size) {
    drawRetroSquircle(c, size, "#312e81", "#090d1a", ["#a5b4fc", "#6366f1", "#312e81"], (ctx, s) => {
      const cell = 24;
      const drawCell = (gx, gy, col) => {
        ctx.fillStyle = col;
        roundRect(ctx, s * 0.23 + gx * cell, s * 0.24 + gy * cell, cell - 2, cell - 2, 4);
        ctx.fill();
      };
      // T-piece (purple)
      [[1, 0], [0, 1], [1, 1], [2, 1]].forEach(([x, y]) => drawCell(x, y, "#a855f7"));
      // L-piece (orange)
      [[3, 1], [3, 2], [3, 3], [4, 3]].forEach(([x, y]) => drawCell(x, y, "#f97316"));
      // I-piece (cyan)
      [[0, 3], [1, 3], [2, 3]].forEach(([x, y]) => drawCell(x, y, "#00f0ff"));
    });
  }

  function renderIconTowerCrushers(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        // Dusk twilight sky gradient
        const sky = c.createLinearGradient(x, y, x, y + h);
        sky.addColorStop(0, "#eb9ac9");
        sky.addColorStop(0.35, "#7e22ce");
        sky.addColorStop(0.75, "#3b0764");
        sky.addColorStop(1, "#140424");
        c.fillStyle = sky;
        c.fillRect(x, y, w, h);

        // Volumetric dusk sunbeam glow
        c.save();
        const sunG = c.createRadialGradient(x + w * 0.5, y + h * 0.25, 4, x + w * 0.5, y + h * 0.28, w * 0.65);
        sunG.addColorStop(0, "rgba(255, 236, 179, 0.45)");
        sunG.addColorStop(0.5, "rgba(244, 114, 182, 0.16)");
        sunG.addColorStop(1, "rgba(0, 0, 0, 0)");
        c.fillStyle = sunG;
        c.fillRect(x, y, w, h);
        c.restore();

        // Distant mountain silhouette
        c.fillStyle = "rgba(59, 7, 100, 0.72)";
        c.beginPath();
        c.moveTo(x, y + h * 0.7);
        c.lineTo(x + w * 0.28, y + h * 0.45);
        c.lineTo(x + w * 0.55, y + h * 0.58);
        c.lineTo(x + w * 0.78, y + h * 0.4);
        c.lineTo(x + w, y + h * 0.62);
        c.lineTo(x + w, y + h);
        c.lineTo(x, y + h);
        c.closePath();
        c.fill();

        // Glowing violet canyon energy river
        const riv = c.createLinearGradient(0, y + h - 28, 0, y + h);
        riv.addColorStop(0, "#c084fc");
        riv.addColorStop(1, "#4c1d95");
        c.fillStyle = riv;
        c.fillRect(x, y + h - 26, w, 26);

        // Left & right twilight purple cliffs + bridge
        c.fillStyle = "#17072b";
        c.beginPath();
        c.moveTo(x, y + h * 0.52);
        c.lineTo(x + w * 0.34, y + h * 0.68);
        c.lineTo(x + w * 0.34, y + h);
        c.lineTo(x, y + h);
        c.closePath();
        c.fill();

        c.beginPath();
        c.moveTo(x + w, y + h * 0.54);
        c.lineTo(x + w * 0.66, y + h * 0.68);
        c.lineTo(x + w * 0.66, y + h);
        c.lineTo(x + w, y + h);
        c.closePath();
        c.fill();

        c.fillStyle = "#7c5836";
        c.fillRect(x + w * 0.32, y + h * 0.68, w * 0.36, 7);

        // 3D Extruded Stone-and-Gold Fortress Tower with Crimson Spire (Right)
        const tx = x + w * 0.69;
        const ty = y + h * 0.42;
        const tw = w * 0.22;
        const th = h * 0.26;
        // 3D side extrusion
        c.fillStyle = "#334155";
        c.fillRect(tx + tw, ty - 4, 6, th);
        // Front stone-and-gold tower
        const tGrad = c.createLinearGradient(tx, ty, tx, ty + th);
        tGrad.addColorStop(0, "#cbd5e1");
        tGrad.addColorStop(1, "#475569");
        c.fillStyle = tGrad;
        roundRect(c, tx, ty, tw, th, 3);
        c.fill();
        c.fillStyle = "#fbbf24";
        c.fillRect(tx + 2, ty + 3, tw - 4, 4);
        // 3D Faceted Crimson Spire
        c.fillStyle = "#ef4444";
        c.beginPath();
        c.moveTo(tx - 3, ty);
        c.lineTo(tx + tw * 0.5, ty - 24);
        c.lineTo(tx + tw * 0.5, ty);
        c.closePath();
        c.fill();
        c.fillStyle = "#991b1b";
        c.beginPath();
        c.moveTo(tx + tw * 0.5, ty - 24);
        c.lineTo(tx + tw + 3, ty);
        c.lineTo(tx + tw * 0.5, ty);
        c.closePath();
        c.fill();

        // Glowing 3D Beveled Glass Multiplier Gates ("x40" & "x10")
        const drawGate3D = (gx, gy, gw, gh, label, col, glow) => {
          c.save();
          c.shadowColor = glow;
          c.shadowBlur = 12;
          c.fillStyle = "#1e293b";
          roundRect(c, gx - 2, gy - 2, gw + 4, gh + 4, 7);
          c.fill();
          c.fillStyle = col + "44";
          c.strokeStyle = col;
          c.lineWidth = 2.2;
          roundRect(c, gx, gy, gw, gh, 5);
          c.fill();
          c.stroke();
          c.shadowBlur = 0;
          c.font = "900 15px system-ui, sans-serif";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.lineWidth = 3;
          c.strokeStyle = "#ffffff";
          c.strokeText(label, gx + gw * 0.5, gy + gh * 0.5 + 1);
          c.fillStyle = glow;
          c.fillText(label, gx + gw * 0.5, gy + gh * 0.5 + 1);
          c.restore();
        };

        drawGate3D(x + w * 0.34, y + h * 0.16, 46, 30, "x40", "#4ade80", "#16a34a");
        drawGate3D(x + w * 0.37, y + h * 0.39, 44, 28, "x10", "#38bdf8", "#0284c7");

        // 3D Metallic Gold-and-Steel Cannon (Left)
        c.save();
        const cx = x + w * 0.2;
        const cy = y + h * 0.63;
        c.fillStyle = "#0f172a";
        roundRect(c, cx - 14, cy + 2, 28, 9, 4);
        c.fill();
        c.translate(cx, cy);
        c.rotate(-0.55);
        const barGrad = c.createLinearGradient(0, -6, 0, 6);
        barGrad.addColorStop(0, "#e2e8f0");
        barGrad.addColorStop(0.5, "#64748b");
        barGrad.addColorStop(1, "#1e293b");
        c.fillStyle = barGrad;
        roundRect(c, -6, -6, 30, 12, 4);
        c.fill();
        c.fillStyle = "#fbbf24";
        c.fillRect(18, -7, 6, 14);
        c.restore();
      },
      ["#fde68a", "#9d4edd", "#3b0764"]
    );
  }

  function renderIconBastionBreakers(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        // Lush sunlit valley sky
        const sky = c.createLinearGradient(x, y, x, y + h);
        sky.addColorStop(0, "#1d4ed8");
        sky.addColorStop(0.45, "#38bdf8");
        sky.addColorStop(1, "#bbf7d0");
        c.fillStyle = sky;
        c.fillRect(x, y, w, h);

        // Distant misty mountain range
        c.fillStyle = "rgba(30, 58, 138, 0.35)";
        c.beginPath();
        c.moveTo(x, y + h * 0.65);
        c.lineTo(x + w * 0.25, y + h * 0.38);
        c.lineTo(x + w * 0.52, y + h * 0.54);
        c.lineTo(x + w * 0.8, y + h * 0.34);
        c.lineTo(x + w, y + h * 0.58);
        c.lineTo(x + w, y + h);
        c.lineTo(x, y + h);
        c.closePath();
        c.fill();

        // Deep central canyon chasm
        c.fillStyle = "#14532d";
        c.fillRect(x, y + h * 0.72, w, h * 0.28);

        // Left & right steep green cliffs
        const cliffGrad = c.createLinearGradient(0, y + h * 0.5, 0, y + h);
        cliffGrad.addColorStop(0, "#4ade80");
        cliffGrad.addColorStop(0.25, "#16a34a");
        cliffGrad.addColorStop(1, "#1e293b");
        c.fillStyle = cliffGrad;
        c.beginPath();
        c.moveTo(x, y + h * 0.56);
        c.lineTo(x + w * 0.44, y + h * 0.64);
        c.lineTo(x + w * 0.52, y + h);
        c.lineTo(x, y + h);
        c.closePath();
        c.fill();

        c.beginPath();
        c.moveTo(x + w, y + h * 0.52);
        c.lineTo(x + w * 0.76, y + h * 0.66);
        c.lineTo(x + w * 0.72, y + h);
        c.lineTo(x + w, y + h);
        c.closePath();
        c.fill();

        // Tank-Tread Stone Twin-Spire Castle on Left Green Cliff
        const cx = x + w * 0.23;
        const cy = y + h * 0.61;
        // Caterpillar tank treads
        c.fillStyle = "#0f172a";
        roundRect(c, cx - 22, cy - 7, 44, 11, 5);
        c.fill();
        c.strokeStyle = "#64748b";
        c.lineWidth = 1.5;
        c.stroke();
        c.fillStyle = "#94a3b8";
        [-14, -4, 6, 16].forEach((wx) => {
          c.beginPath();
          c.arc(cx + wx, cy - 1.5, 2.5, 0, Math.PI * 2);
          c.fill();
        });

        // Stone masonry hull & twin spires
        const stoneGrad = c.createLinearGradient(cx - 18, cy - 36, cx + 18, cy - 7);
        stoneGrad.addColorStop(0, "#e2e8f0");
        stoneGrad.addColorStop(1, "#64748b");
        c.fillStyle = stoneGrad;
        roundRect(c, cx - 18, cy - 26, 36, 20, 3);
        c.fill();
        roundRect(c, cx - 18, cy - 39, 13, 18, 2);
        c.fill();
        roundRect(c, cx + 5, cy - 39, 13, 18, 2);
        c.fill();

        // Arched timber door
        c.fillStyle = "#78350f";
        roundRect(c, cx - 5, cy - 16, 10, 10, [5, 5, 0, 0]);
        c.fill();

        // Twin emerald shingled roofs
        const drawSpire = (sx, sy) => {
          c.fillStyle = "#10b981";
          c.beginPath();
          c.moveTo(sx - 8, sy);
          c.lineTo(sx, sy - 14);
          c.lineTo(sx + 8, sy);
          c.closePath();
          c.fill();
          c.strokeStyle = "#064e3b";
          c.lineWidth = 1.2;
          c.stroke();
        };
        drawSpire(cx - 11.5, cy - 39);
        drawSpire(cx + 11.5, cy - 39);

        // Glowing Canyon Multiplier Gates ("x20" gold & "x50" green)
        const drawGate = (gx, gy, gw, gh, label, col, glow) => {
          c.save();
          c.shadowColor = glow;
          c.shadowBlur = 10;
          c.fillStyle = "#0f172a";
          roundRect(c, gx - 2, gy - 2, gw + 4, gh + 4, 6);
          c.fill();
          c.fillStyle = col + "44";
          c.strokeStyle = col;
          c.lineWidth = 2;
          roundRect(c, gx, gy, gw, gh, 4);
          c.fill();
          c.stroke();
          c.shadowBlur = 0;
          c.font = "900 13px system-ui, sans-serif";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.lineWidth = 2.6;
          c.strokeStyle = "#0f172a";
          c.strokeText(label, gx + gw * 0.5, gy + gh * 0.5 + 1);
          c.fillStyle = col;
          c.fillText(label, gx + gw * 0.5, gy + gh * 0.5 + 1);
          c.restore();
        };

        drawGate(x + w * 0.52, y + h * 0.16, 40, 26, "x20", "#facc15", "#eab308");
        drawGate(x + w * 0.56, y + h * 0.45, 40, 26, "x50", "#4ade80", "#16a34a");

        // Blue Rocket Swarm arcing through the gates
        const rockets = [
          { rx: x + w * 0.42, ry: y + h * 0.34, ang: -0.45 },
          { rx: x + w * 0.66, ry: y + h * 0.28, ang: 0.15 },
          { rx: x + w * 0.78, ry: y + h * 0.36, ang: 0.35 },
          { rx: x + w * 0.72, ry: y + h * 0.48, ang: 0.28 },
          { rx: x + w * 0.85, ry: y + h * 0.44, ang: 0.42 },
        ];
        rockets.forEach((rk) => {
          c.save();
          c.translate(rk.rx, rk.ry);
          c.rotate(rk.ang);
          c.strokeStyle = "#38bdf8";
          c.lineWidth = 3;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(-14, 0);
          c.lineTo(0, 0);
          c.stroke();
          c.fillStyle = "#e0f2fe";
          c.beginPath();
          c.arc(2, 0, 2.6, 0, Math.PI * 2);
          c.fill();
          c.restore();
        });
      },
      ["#bae6fd", "#0284c7", "#064e3b"]
    );
  }

  function renderIconRiver(ctx, size) {
    drawSquircleBase(
      ctx,
      size,
      14,
      36,
      (c, x, y, w, h) => {
        const sky = c.createLinearGradient(0, y, 0, y + h);
        sky.addColorStop(0, "#fde047");
        sky.addColorStop(0.3, "#fb7185");
        sky.addColorStop(0.55, "#0ea5e9");
        sky.addColorStop(1, "#0369a1");
        c.fillStyle = sky;
        c.fillRect(x, y, w, h);

        // Canyon silhouette cliffs
        c.fillStyle = "rgba(88, 28, 135, 0.56)";
        c.beginPath();
        c.moveTo(x, y + 38);
        c.lineTo(x + 56, y + 72);
        c.lineTo(x + 28, y + 106);
        c.lineTo(x, y + 106);
        c.closePath();
        c.fill();

        c.beginPath();
        c.moveTo(x + w, y + 34);
        c.lineTo(x + w - 58, y + 76);
        c.lineTo(x + w - 22, y + 106);
        c.lineTo(x + w, y + 106);
        c.closePath();
        c.fill();

        // Layered 3D turquoise canyon rapids
        [
          [y + 114, "#06b6d4"],
          [y + 136, "#22d3ee"],
          [y + 158, "#0284c7"],
        ].forEach(([wy, col], idx) => {
          c.beginPath();
          c.moveTo(x, wy);
          c.bezierCurveTo(x + w * 0.35, wy - 14 + idx * 4, x + w * 0.65, wy + 14, x + w, wy - 4);
          c.lineTo(x + w, y + h);
          c.lineTo(x, y + h);
          c.closePath();
          c.fillStyle = col;
          c.fill();
        });
      },
      ["#fbcfe8", "#ec4899", "#701a75"]
    );

    // Shimmering 3D Gold Coins along the river rapids
    [
      [54, 78, 11],
      [164, 72, 12],
      [154, 158, 10],
    ].forEach(([cx, cy, r]) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx + 1.5, cy + 2.5, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(8, 47, 73, 0.45)";
      ctx.fill();

      const cg = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 1, cx, cy, r);
      cg.addColorStop(0, "#fef9c3");
      cg.addColorStop(0.5, "#facc15");
      cg.addColorStop(1, "#ca8a04");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = "#fef08a";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(161, 98, 7, 0.65)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    });

    // Sleek 3D Hydro-Racer Speedboat
    ctx.save();
    ctx.translate(110, 120);
    ctx.rotate(-0.14);

    // Water shadow
    ctx.beginPath();
    ctx.ellipse(2, 24, 48, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(8, 47, 73, 0.45)";
    ctx.fill();

    // Hull shadow side
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(36, 26);
    ctx.quadraticCurveTo(0, 42, -36, 26);
    ctx.closePath();
    ctx.fillStyle = "#991b1b";
    ctx.fill();

    // Main 3D Crimson & Gold Hull
    const hullG = ctx.createLinearGradient(-34, -50, 34, 34);
    hullG.addColorStop(0, "#fde047");
    hullG.addColorStop(0.25, "#ef4444");
    hullG.addColorStop(1, "#991b1b");
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(34, 22);
    ctx.quadraticCurveTo(0, 36, -34, 22);
    ctx.closePath();
    ctx.fillStyle = hullG;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#fef9c3";
    ctx.stroke();

    // Swept Cyan Cockpit Canopy with glass sheen
    const glassG = ctx.createLinearGradient(-16, -24, 16, 16);
    glassG.addColorStop(0, "#e0f2fe");
    glassG.addColorStop(0.45, "#06b6d4");
    glassG.addColorStop(1, "#1e3a8a");
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.lineTo(17, 10);
    ctx.quadraticCurveTo(0, 18, -17, 10);
    ctx.closePath();
    ctx.fillStyle = glassG;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Twin Outboard Thrusters
    [-14, 14].forEach((tx) => {
      roundRect(ctx, tx - 5, 22, 10, 14, 3);
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    ctx.restore();

    // White water-spray splashes & foam droplets
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineCap = "round";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(58, 152);
    ctx.quadraticCurveTo(42, 138, 36, 126);
    ctx.moveTo(156, 138);
    ctx.quadraticCurveTo(170, 124, 174, 112);
    ctx.stroke();

    [
      [42, 118, 4], [32, 134, 3], [52, 162, 4.5],
      [176, 106, 4], [168, 126, 3.5], [150, 154, 4.5],
      [96, 168, 3.5], [122, 166, 4],
    ].forEach(([dx, dy, r]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.fill();
    });
    ctx.restore();
  }

  const ICON_RENDERERS = {
    river: renderIconRiver,
    ludo: renderIconLudo,
    snakes: renderIconSnakes,
    screw: renderIconScrew,
    pipe: renderIconPipe,
    carrom: renderIconCarrom,
    sweet: renderIconSweet,
    watersort: renderIconWaterSort,
    pool: renderIconPool,
    chess: renderIconChess,
    chest: renderIconChest,
    contra: renderIconContra,
    metalslug: renderIconMetalSlug,
    island: renderIconAdventureIsland,
    doubledragon: renderIconDoubleDragon,
    alienblaster: renderIconAlienBlaster,
    superjumper: renderIconSuperJumper,
    skystriker: renderIconSkyStriker,
    kungfu: renderIconKungFu,
    bricksmash: renderIconBrickSmash,
    blockstack: renderIconBlockStack,
    pixelringslam: renderIconPixelRingSlam,
    towercrushers: renderIconTowerCrushers,
    bastionbreakers: renderIconBastionBreakers,
  };

  function getBadgeClass(badge) {
    const key = String(badge || "").toUpperCase();
    if (key === "NEW 3D") return "badge-new3d";
    if (key === "NEW") return "badge-new";
    if (key === "RETRO") return "badge-retro";
    if (key === "3D" || key === "3D TILT") return "badge-3d";
    if (key === "SOON") return "badge-soon";
    return "badge-live";
  }

  const BOT_URL = "https://t.me/TapZoneArcadeBot";
  const SHARE_TEXT = "Play instant 3D & neon arcade games on TapZone Arcade!";

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.remove("hidden");
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2400);
  }

  function initProfile() {
    const user = tg?.initDataUnsafe?.user;
    const nameEl = document.getElementById("tg-username");
    const avatarEl = document.getElementById("tg-avatar");
    const fallbackEl = document.getElementById("tg-avatar-fallback");
    if (!nameEl) return;

    const fullName = user
      ? [user.first_name, user.last_name].filter(Boolean).join(" ").trim()
      : "";
    let cachedName = "";
    try { cachedName = localStorage.getItem("tz_verified_name") || ""; } catch (_) {}
    const displayName = fullName || user?.username || cachedName || "Explorer";
    if (fullName || user?.username) {
      try { localStorage.setItem("tz_verified_name", displayName); } catch (_) {}
    }
    nameEl.textContent = displayName;

    const initials =
      displayName
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p.charAt(0).toUpperCase())
        .join("") || "EX";

    if (fallbackEl) fallbackEl.textContent = initials;

    if (user?.photo_url && avatarEl && fallbackEl) {
      avatarEl.onload = () => {
        avatarEl.classList.remove("hidden");
        fallbackEl.classList.add("hidden");
      };
      avatarEl.onerror = () => {
        avatarEl.classList.add("hidden");
        fallbackEl.classList.remove("hidden");
      };
      avatarEl.src = user.photo_url;
    }
  }

  function openTelegramUrl(url) {
    try {
      tg?.HapticFeedback?.impactOccurred?.("light");
    } catch (_) {}

    if (typeof tg?.openTelegramLink === "function" && url.startsWith("https://t.me/")) {
      try {
        tg.openTelegramLink(url);
        return;
      } catch (_) {}
    }

    window.location.href = url;
  }

  function buildGameTile(game) {
    const item = document.createElement("div");
    item.className = "catalog-item";

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "app-tile";
    tile.dataset.theme = game.themeColor || "gold";
    tile.setAttribute("aria-label", game.comingSoon ? game.title : `Play ${game.title}`);

    const badgeHtml = game.badge
      ? `<span class="tile-badge ${getBadgeClass(game.badge)}">${game.badge}</span>`
      : "";

    const iconWrap = document.createElement("div");
    iconWrap.className = "tile-icon-wrap";

    const canvas = document.createElement("canvas");
    canvas.className = "tile-icon-canvas";
    canvas.width = 220;
    canvas.height = 220;
    canvas.setAttribute("aria-hidden", "true");

    const ctx = canvas.getContext("2d");
    const renderer = ICON_RENDERERS[game.iconType] || renderIconChest;
    if (ctx) renderer(ctx, 220);

    iconWrap.appendChild(canvas);

    tile.innerHTML = badgeHtml;
    tile.appendChild(iconWrap);

    tile.addEventListener("click", () => {
      if (game.comingSoon || !game.url) {
        try {
          tg?.HapticFeedback?.notificationOccurred?.("warning");
        } catch (_) {}
        showToast("🎁 New game launching soon!");
        return;
      }
      const launchUrl = buildGameLaunchUrl(game.url, GAME_BLOCK_IDS[game.title]);
      openTelegramUrl(launchUrl);
    });

    const titleEl = document.createElement("span");
    titleEl.className = "catalog-title-under";
    titleEl.textContent = game.title;

    item.appendChild(tile);
    item.appendChild(titleEl);
    return item;
  }

  function renderGames() {
    const container = document.getElementById("games-list");
    if (!container) return;

    container.innerHTML = "";
    for (const cat of GAMES_CATALOG) {
      const section = document.createElement("div");
      section.className = "catalog-category";
      section.dataset.categoryId = cat.id;
      if (cat.id === "retro-arcade-live" || cat.id === "retro-arcade") {
        section.style.display = "none";
      }

      const header = document.createElement("div");
      header.className = "catalog-header";
      header.innerHTML = `<h3 class="catalog-title">${cat.title}</h3><span class="catalog-count">${cat.games.length} Games</span>`;

      const row = document.createElement("div");
      row.className = "catalog-row";
      for (const game of cat.games) {
        row.appendChild(buildGameTile(game));
      }

      section.appendChild(header);
      section.appendChild(row);
      container.appendChild(section);
    }
  }

  const inviteBtn = document.getElementById("btn-invite");
  if (inviteBtn) {
    inviteBtn.addEventListener("click", () => {
      const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(BOT_URL)}&text=${encodeURIComponent(SHARE_TEXT)}`;
      openTelegramUrl(shareUrl);
    });
  }

  /* ---------------- New Game Suggestion Box ---------------- */
  const SUGGEST_COOLDOWN_KEY = "tapzone_suggest_cooldown_ts";
  const SUGGEST_SAVED_KEY = "tapzone_saved_suggestions";
  const SUGGEST_COOLDOWN_MS = 10000;

  function initSuggestionBox() {
    const openBtn = document.getElementById("btnOpenSuggest");
    const modal = document.getElementById("suggestModal");
    const closeBtn = document.getElementById("btnCloseSuggest");
    const form = document.getElementById("suggestForm");
    const chipsWrap = document.getElementById("suggestChips");
    const gameInput = document.getElementById("suggestGameInput");
    const noteInput = document.getElementById("suggestNoteInput");
    const submitBtn = document.getElementById("btnSubmitSuggest");
    const fallbackBox = document.getElementById("suggestFallbackBox");
    const fallbackLink = document.getElementById("btnSuggestTelegramFallback");

    if (!openBtn || !modal || !form || !gameInput || !submitBtn) return;

    const chipButtons = chipsWrap ? Array.from(chipsWrap.querySelectorAll(".suggest-chip")) : [];
    const chipNames = chipButtons.map((btn) => btn.dataset.game || btn.textContent.trim());

    function syncChipHighlight() {
      const val = gameInput.value.trim().toLowerCase();
      chipButtons.forEach((btn) => {
        const chipName = (btn.dataset.game || btn.textContent).trim().toLowerCase();
        btn.classList.toggle("active", Boolean(val) && val.includes(chipName));
      });
    }

    function openModal() {
      if (fallbackBox) fallbackBox.classList.add("hidden");
      syncChipHighlight();
      modal.classList.remove("hidden");
      setTimeout(() => gameInput.focus(), 60);
    }

    function closeModal() {
      modal.classList.add("hidden");
    }

    function saveSuggestionLocally(entry) {
      try {
        const raw = localStorage.getItem(SUGGEST_SAVED_KEY);
        const list = raw ? JSON.parse(raw) : [];
        const next = Array.isArray(list) ? list : [];
        next.unshift(entry);
        localStorage.setItem(SUGGEST_SAVED_KEY, JSON.stringify(next.slice(0, 20)));
      } catch (_) {}
    }

    openBtn.addEventListener("click", () => {
      try {
        tg?.HapticFeedback?.impactOccurred?.("light");
      } catch (_) {}
      openModal();
    });

    closeBtn?.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });

    chipsWrap?.addEventListener("click", (e) => {
      const chip = e.target.closest(".suggest-chip");
      if (!chip) return;
      const picked = (chip.dataset.game || chip.textContent).trim();
      const current = gameInput.value.trim();

      if (!current || chipNames.includes(current)) {
        gameInput.value = picked;
      } else if (!current.toLowerCase().includes(picked.toLowerCase())) {
        const appended = `${current}, ${picked}`;
        if (appended.length <= 60) {
          gameInput.value = appended;
        } else {
          gameInput.value = picked;
        }
      }

      if (fallbackBox) fallbackBox.classList.add("hidden");
      syncChipHighlight();
      gameInput.focus();
    });

    gameInput.addEventListener("input", () => {
      if (fallbackBox) fallbackBox.classList.add("hidden");
      syncChipHighlight();
    });

    fallbackLink?.addEventListener("click", (e) => {
      if (typeof tg?.openTelegramLink === "function") {
        e.preventDefault();
        openTelegramUrl(fallbackLink.href);
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const gameName = gameInput.value.trim().slice(0, 60);
      const note = (noteInput?.value || "").trim().slice(0, 180);

      if (!gameName) {
        showToast("Please type or tap a game name first!");
        gameInput.focus();
        return;
      }

      let lastSent = 0;
      try {
        lastSent = Number(localStorage.getItem(SUGGEST_COOLDOWN_KEY) || 0);
      } catch (_) {}

      const remainingMs = SUGGEST_COOLDOWN_MS - (Date.now() - lastSent);
      if (remainingMs > 0) {
        showToast(`⏳ Please wait ${Math.ceil(remainingMs / 1000)}s before sending again.`);
        return;
      }

      const rawUser = tg?.initDataUnsafe?.user;
      const user = rawUser
        ? {
            id: rawUser.id || null,
            first_name: rawUser.first_name || "",
            username: rawUser.username || "",
          }
        : null;

      try {
        localStorage.setItem(SUGGEST_COOLDOWN_KEY, String(Date.now()));
      } catch (_) {}

      saveSuggestionLocally({ gameName, note, at: new Date().toISOString() });

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      let savedToFirebase = false;
      let deliveredToTelegram = false;

      const fbPromise =
        window.TapZonePresence && typeof window.TapZonePresence.pushSuggestion === "function"
          ? window.TapZonePresence.pushSuggestion({ gameName, note, user })
              .then((res) => Boolean(res && res.ok))
              .catch(() => false)
          : Promise.resolve(false);

      const apiPromise = fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameName, note, user }),
      })
        .then(async (response) => {
          const data = await response.json().catch(() => null);
          return response.ok && data?.ok === true;
        })
        .catch(() => false);

      [savedToFirebase, deliveredToTelegram] = await Promise.all([fbPromise, apiPromise]);

      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;

      if (savedToFirebase || deliveredToTelegram) {
        try {
          tg?.HapticFeedback?.notificationOccurred?.("success");
        } catch (_) {}
        showToast("✅ Sent to Admin!");
        gameInput.value = "";
        if (noteInput) noteInput.value = "";
        if (fallbackBox) fallbackBox.classList.add("hidden");
        syncChipHighlight();
        closeModal();
      } else {
        showToast("✅ Thanks! Your suggestion has been saved");
        if (fallbackLink) {
          const tgText = note
            ? `New Game Suggestion: ${gameName} — ${note}`
            : `New Game Suggestion: ${gameName}`;
          fallbackLink.href = `${BOT_URL}?text=${encodeURIComponent(tgText)}`;
        }
        if (fallbackBox) fallbackBox.classList.remove("hidden");
      }
    });
  }

  /* ---------------- Admin-Only Live Online Monitor ---------------- */
  const ADMIN_TG_ID = 319891668;
  const ADMIN_PIN = "4321";
  const ADMIN_UNLOCK_KEY = "tapzone_admin_unlocked";
  const MONITORED_GAMES = [
    "Lobby",
    "Ludo Express",
    "Snakes & Ladders",
    "Screw Jam",
    "Neon Pipe Flow",
    "Carrom Disc Pool",
    "Sweet Block Blast",
    "Water Sort 3D",
    "8-Ball Pool",
    "Blitz Chess",
  ];

  function initAdminLiveMonitor() {
    const liveBtn = document.getElementById("btnAdminLive");
    const liveCountEl = document.getElementById("adminLiveCount");
    const liveModal = document.getElementById("adminLiveModal");
    const closeLiveBtn = document.getElementById("btnCloseAdminLive");
    const totalOnlineEl = document.getElementById("adminTotalOnline");
    const gameBreakdownEl = document.getElementById("adminGameBreakdown");
    const playersListEl = document.getElementById("adminPlayersList");
    const suggestBadgeEl = document.getElementById("adminSuggestBadge");
    const suggestionsListEl = document.getElementById("adminSuggestionsList");
    const clearAllBtn = document.getElementById("btnClearAllSuggestions");

    const pinModal = document.getElementById("adminPinModal");
    const closePinBtn = document.getElementById("btnCloseAdminPin");
    const pinForm = document.getElementById("adminPinForm");
    const pinInput = document.getElementById("adminPinInput");
    const brandTrigger = document.querySelector(".brand-compact");

    if (!liveBtn || !liveModal) return;

    let isUnlocked = false;
    let unsubscribe = null;
    let unsubscribeSuggestions = null;
    let tapTimestamps = [];
    let latestSummary = { total: 0, byGame: {}, players: [] };
    let latestSuggestions = [];

    function formatShortTime(ts) {
      if (!ts) return "just now";
      const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
      if (diffSec < 60) return `${diffSec}s ago`;
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
      return `${Math.floor(diffSec / 3600)}h ago`;
    }

    function renderSuggestionsInbox(list) {
      latestSuggestions = Array.isArray(list) ? list : [];
      if (suggestBadgeEl) {
        suggestBadgeEl.textContent = `💡 ${latestSuggestions.length}`;
        suggestBadgeEl.classList.toggle("hidden", latestSuggestions.length === 0);
      }
      if (!suggestionsListEl) return;
      suggestionsListEl.innerHTML = "";

      if (latestSuggestions.length === 0) {
        const empty = document.createElement("p");
        empty.className = "admin-empty-note";
        empty.textContent = "No player game requests yet.";
        suggestionsListEl.appendChild(empty);
        return;
      }

      for (const item of latestSuggestions) {
        const card = document.createElement("div");
        card.className = "admin-suggest-item";

        const body = document.createElement("div");
        body.className = "admin-suggest-body";

        const title = document.createElement("span");
        title.className = "admin-suggest-game";
        title.textContent = item.gameName;
        body.appendChild(title);

        if (item.note) {
          const noteEl = document.createElement("span");
          noteEl.className = "admin-suggest-note";
          noteEl.textContent = item.note;
          body.appendChild(noteEl);
        }

        const senderName = item.user?.first_name || "Guest";
        const senderHandle = item.user?.username ? ` (@${item.user.username})` : "";
        const meta = document.createElement("span");
        meta.className = "admin-suggest-meta";
        meta.textContent = `${senderName}${senderHandle} • ${formatShortTime(item.ts)}`;
        body.appendChild(meta);

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "btn-clear-suggest";
        clearBtn.textContent = "Clear";
        clearBtn.addEventListener("click", () => {
          window.TapZonePresence?.clearSuggestion?.(item.id);
        });

        card.appendChild(body);
        card.appendChild(clearBtn);
        suggestionsListEl.appendChild(card);
      }
    }

    function renderMonitorSummary(summary) {
      latestSummary = summary || { total: 0, byGame: {}, players: [] };
      const total = Number(latestSummary.total) || 0;
      if (liveCountEl) liveCountEl.textContent = String(total);
      if (totalOnlineEl) totalOnlineEl.textContent = String(total);

      if (gameBreakdownEl) {
        gameBreakdownEl.innerHTML = "";
        const extraGames = Object.keys(latestSummary.byGame || {}).filter(
          (g) => !MONITORED_GAMES.includes(g)
        );
        const orderedGames = [...MONITORED_GAMES, ...extraGames];

        for (const gameName of orderedGames) {
          const count = Number((latestSummary.byGame && latestSummary.byGame[gameName]) || 0);
          const row = document.createElement("div");
          row.className = "admin-game-row";

          const nameSpan = document.createElement("span");
          nameSpan.className = "admin-game-name";
          nameSpan.textContent = gameName;

          const countSpan = document.createElement("span");
          countSpan.className = `admin-game-count${count === 0 ? " is-zero" : ""}`;
          countSpan.textContent = String(count);

          row.appendChild(nameSpan);
          row.appendChild(countSpan);
          gameBreakdownEl.appendChild(row);
        }
      }

      if (playersListEl) {
        playersListEl.innerHTML = "";
        const list = Array.isArray(latestSummary.players) ? latestSummary.players : [];
        if (list.length === 0) {
          const empty = document.createElement("p");
          empty.className = "admin-empty-note";
          empty.textContent = "No active sessions in the last 75s.";
          playersListEl.appendChild(empty);
        } else {
          for (const p of list) {
            const row = document.createElement("div");
            row.className = "admin-player-row";

            const nameSpan = document.createElement("span");
            nameSpan.className = "admin-player-name";
            nameSpan.textContent = p.tgId ? `${p.name} (#${p.tgId})` : p.name;

            const metaSpan = document.createElement("span");
            metaSpan.className = "admin-player-meta";
            metaSpan.textContent = p.game;

            row.appendChild(nameSpan);
            row.appendChild(metaSpan);
            playersListEl.appendChild(row);
          }
        }
      }
    }

    function unlockAdminMonitor() {
      if (isUnlocked) return;
      isUnlocked = true;
      try {
        sessionStorage.setItem(ADMIN_UNLOCK_KEY, "1");
      } catch (_) {}

      liveBtn.classList.add("is-admin-visible");
      renderMonitorSummary(latestSummary);

      if (!unsubscribe && window.TapZonePresence && typeof window.TapZonePresence.subscribeOnline === "function") {
        unsubscribe = window.TapZonePresence.subscribeOnline((summary) => {
          renderMonitorSummary(summary);
        });
      }

      if (!unsubscribeSuggestions && window.TapZonePresence && typeof window.TapZonePresence.subscribeSuggestions === "function") {
        unsubscribeSuggestions = window.TapZonePresence.subscribeSuggestions((list) => {
          renderSuggestionsInbox(list);
        });
      }
    }

    clearAllBtn?.addEventListener("click", () => {
      window.TapZonePresence?.clearAllSuggestions?.();
    });

    const currentTgId = tg?.initDataUnsafe?.user?.id;
    let restoredPin = false;
    try {
      restoredPin = sessionStorage.getItem(ADMIN_UNLOCK_KEY) === "1";
    } catch (_) {}

    if (currentTgId === ADMIN_TG_ID || restoredPin) {
      unlockAdminMonitor();
    }

    function openPinModal() {
      if (!pinModal || !pinInput) return;
      pinInput.value = "";
      pinModal.classList.remove("hidden");
      setTimeout(() => pinInput.focus(), 50);
    }

    function closePinModal() {
      pinModal?.classList.add("hidden");
    }

    brandTrigger?.addEventListener("click", () => {
      if (isUnlocked) return;
      const now = Date.now();
      tapTimestamps = tapTimestamps.filter((t) => now - t <= 2000);
      tapTimestamps.push(now);
      if (tapTimestamps.length >= 5) {
        tapTimestamps = [];
        openPinModal();
      }
    });

    closePinBtn?.addEventListener("click", closePinModal);
    pinModal?.addEventListener("click", (e) => {
      if (e.target === pinModal) closePinModal();
    });

    pinForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = (pinInput?.value || "").trim();
      if (entered === ADMIN_PIN) {
        closePinModal();
        unlockAdminMonitor();
        showToast("🟢 Admin Live Monitor unlocked");
      } else {
        if (pinInput) {
          pinInput.value = "";
          pinInput.focus();
        }
        showToast("Invalid PIN");
      }
    });

    liveBtn.addEventListener("click", () => {
      if (!isUnlocked) return;
      renderMonitorSummary(latestSummary);
      liveModal.classList.remove("hidden");
    });

    closeLiveBtn?.addEventListener("click", () => liveModal.classList.add("hidden"));
    liveModal.addEventListener("click", (e) => {
      if (e.target === liveModal) liveModal.classList.add("hidden");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        liveModal.classList.add("hidden");
        closePinModal();
      }
    });
  }

  function initSocialAndLeaderboard() {
    const inviteInput = document.getElementById("tzInviteLinkInput");
    const btnCopy = document.getElementById("tzBtnCopyInvite");
    const btnShare = document.getElementById("tzBtnShareInvite");
    const elFriendsJoined = document.getElementById("tzFriendsJoinedVal");
    const elTotalEarned = document.getElementById("tzReferralEarnedVal");
    const lbList = document.getElementById("tzLeaderboardList");
    const myRankEl = document.getElementById("tzLeaderboardMyRank");
    const myRankName = document.getElementById("tzMyRankName");
    const myRankWallet = document.getElementById("tzMyRankWallet");
    const myRankCoins = document.getElementById("tzMyRankCoins");

    const tg = window.Telegram && window.Telegram.WebApp;
    const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    function resolveIsolatedUid() {
      if (tgUser && tgUser.id) {
        const id = String(tgUser.id);
        try { localStorage.setItem("tz_uid", id); } catch (_) {}
        return id;
      }
      const urlUid = (new URLSearchParams(window.location.search).get("uid") || "").trim();
      if (urlUid && urlUid !== "guest_browser") {
        try { localStorage.setItem("tz_uid", urlUid); } catch (_) {}
        return urlUid;
      }
      try {
        const verified = (localStorage.getItem("tz_verified_uid") || "").trim();
        if (verified && verified !== "guest_browser") return verified;
        const stored = (localStorage.getItem("tz_uid") || "").trim();
        if (stored && stored !== "guest_browser") return stored;
        const generated = "web_" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("tz_uid", generated);
        return generated;
      } catch (_) {
        return "web_" + Math.random().toString(36).slice(2, 10);
      }
    }
    let currentUid = resolveIsolatedUid();
    let currentName =
      (tgUser && (tgUser.username || [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ").trim())) ||
      (function () { try { return localStorage.getItem("tz_verified_name") || ""; } catch (_) { return ""; } })() ||
      "Explorer";
    let currentCoins = 100;
    let currentWallet = 0;

    function getInviteUrl() {
      return `https://t.me/TapZoneArcadeBot/arcade?startapp=ref_${encodeURIComponent(currentUid)}`;
    }

    if (inviteInput) {
      inviteInput.value = getInviteUrl();
    }

    btnCopy?.addEventListener("click", async () => {
      const link = getInviteUrl();
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(link);
          copied = true;
        }
      } catch (_) {}
      if (!copied) {
        try {
          const ta = document.createElement("textarea");
          ta.value = link;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          ta.style.top = "0";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          ta.setSelectionRange(0, 99999);
          copied = document.execCommand("copy");
          ta.remove();
        } catch (_) {}
      }
      try { tg?.HapticFeedback?.notificationOccurred?.("success"); } catch (_) {}
      showToast("✅ Link Copied!");
    });

    btnShare?.addEventListener("click", () => {
      const inviteUrl = getInviteUrl();
      const text = "🎮 Play 3D Pool, Chess, Ludo & win ₹100 Vouchers on TapZone Arcade! Join with my link:";
      const shareLink = `https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(text)}`;
      try { tg?.HapticFeedback?.impactOccurred?.("light"); } catch (_) {}
      if (tg && typeof tg.openTelegramLink === "function") {
        try {
          tg.openTelegramLink(shareLink);
          return;
        } catch (_) {}
      }
      window.open(shareLink, "_blank", "noopener");
    });

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function formatDisplayName(id, entry) {
      const raw = entry && (entry.displayName || entry.username || entry.name);
      if (raw && String(raw).trim() && String(raw).trim() !== "Explorer") {
        return String(raw).trim().slice(0, 22);
      }
      const tail = String(id || "0000").slice(-4);
      return `Player #${tail}`;
    }

    const tickerBtn = document.getElementById("tzWinnersTickerBtn");
    const tickerTrack = document.getElementById("tzWinnersTickerTrack");
    const top10Modal = document.getElementById("tzTop10Modal");
    const closeTop10Btn = document.getElementById("tzBtnCloseTop10");

    tickerBtn?.addEventListener("click", () => {
      top10Modal?.classList.remove("hidden");
    });
    closeTop10Btn?.addEventListener("click", () => {
      top10Modal?.classList.add("hidden");
    });
    top10Modal?.addEventListener("click", (e) => {
      if (e.target === top10Modal) top10Modal.classList.add("hidden");
    });

    async function refreshLeaderboard() {
      try {
        const res = await fetch(
          "https://tapzone-arcade-default-rtdb.asia-southeast1.firebasedatabase.app/users.json",
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("Fetch failed");
        const raw = (await res.json()) || {};
        const rows = [];
        for (const [id, entry] of Object.entries(raw)) {
          if (!entry || typeof entry !== "object") continue;
          const w = Number(entry.wallet !== undefined ? entry.wallet : entry.walletBalance || 0) || 0;
          const c = Math.max(0, Math.floor(Number(entry.coins || 0)));
          rows.push({
            id,
            name: formatDisplayName(id, entry),
            wallet: w,
            coins: c,
          });
        }
        rows.sort((a, b) => {
          if (b.wallet !== a.wallet) return b.wallet - a.wallet;
          return b.coins - a.coins;
        });

        const top10 = rows.slice(0, 10);

        if (lbList) {
          if (top10.length === 0) {
            lbList.innerHTML = '<div class="tz-lb-loading">No winners yet. Be the first!</div>';
          } else {
            const medals = ["🥇", "🥈", "🥉"];
            lbList.innerHTML = top10
              .map((r, idx) => {
                const rankStr = idx < 3 ? medals[idx] : `#${idx + 1}`;
                const isMe = r.id === currentUid ? " is-me" : "";
                return `<div class="tz-lb-row${isMe}">
                  <span class="tz-lb-rank">${rankStr}</span>
                  <span class="tz-lb-name">${escapeHtml(r.name)}</span>
                  <span class="tz-lb-scores">
                    <span class="tz-lb-wallet">₹${r.wallet.toFixed(2)}</span>
                    <span class="tz-lb-coins">${r.coins.toLocaleString("en-IN")} 🪙</span>
                  </span>
                </div>`;
              })
              .join("");
          }
        }

        const myIdx = rows.findIndex((r) => r.id === currentUid);
        if (myRankEl) {
          const rankLabel = myIdx >= 0 ? `#${myIdx + 1}` : "Unranked";
          const rankSpan = myRankEl.querySelector(".tz-lb-rank");
          if (rankSpan) rankSpan.textContent = `You (${rankLabel})`;
        }
        if (myRankName) myRankName.textContent = currentName;
        if (myRankWallet) myRankWallet.textContent = `₹${Number(currentWallet).toFixed(2)}`;
        if (myRankCoins) myRankCoins.textContent = `${Math.floor(currentCoins).toLocaleString("en-IN")} 🪙`;
      } catch (_) {
        if (lbList && lbList.children.length === 0) {
          lbList.innerHTML = '<div class="tz-lb-loading">Unable to load rankings right now.</div>';
        }
      }
    }

    let referralSyncInFlight = false;
    async function reconcileCreditedReferrals(uid, validJoinedCount) {
      if (!uid || uid === "guest_browser" || referralSyncInFlight) return;
      const joined = Math.max(0, Math.floor(Number(validJoinedCount || 0)));
      if (joined <= 0) return;
      const lsKey = "tz_credited_referrals_" + uid;
      let lsCredited = 0;
      try { lsCredited = Math.max(0, Math.floor(Number(localStorage.getItem(lsKey) || 0))); } catch (_) {}
      if (lsCredited >= joined) return;

      referralSyncInFlight = true;
      try {
        const base = "https://tapzone-arcade-default-rtdb.asia-southeast1.firebasedatabase.app/users/" + encodeURIComponent(uid);
        const credRes = await fetch(base + "/creditedReferrals.json", { cache: "no-store" });
        if (!credRes.ok) return;
        const rawCred = await credRes.json();
        const fbCredited = typeof rawCred === "number" ? Math.max(0, Math.floor(rawCred)) : null;
        if (fbCredited === null) {
          // Initialize creditedReferrals for legacy accounts without re-crediting
          await fetch(base + "/creditedReferrals.json", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(joined),
          });
          try { localStorage.setItem(lsKey, String(joined)); } catch (_) {}
          return;
        }
        const effectiveCredited = Math.max(fbCredited, lsCredited);
        if (joined > effectiveCredited) {
          const deltaCoins = (joined - effectiveCredited) * 250;
          const coinsRes = await fetch(base + "/coins.json", { cache: "no-store" });
          if (!coinsRes.ok) return;
          const rawCoins = await coinsRes.json();
          const curCoins = typeof rawCoins === "number" ? Math.max(0, Math.floor(rawCoins)) : 0;
          const nextCoins = curCoins + deltaCoins;
          await fetch(base + "/coins.json", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nextCoins),
          });
          fetch(base + "/lastCoinSource.json", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ repo: "tapzone-arcade-lobby", delta: deltaCoins, before: curCoins, after: nextCoins, ts: Date.now() }),
            keepalive: true,
          }).catch(() => {});
          await fetch(base + "/creditedReferrals.json", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(joined),
          });
          try { localStorage.setItem(lsKey, String(joined)); } catch (_) {}
          currentCoins = nextCoins;
          if (myRankCoins) myRankCoins.textContent = `${Math.floor(currentCoins).toLocaleString("en-IN")} 🪙`;
        } else {
          try { localStorage.setItem(lsKey, String(effectiveCredited)); } catch (_) {}
        }
      } catch (_) {
      } finally {
        referralSyncInFlight = false;
      }
    }

    window.TapZoneLobbySocial = {
      updateStats({ userId, username, coins, wallet, referralsCount }) {
        if (userId && userId !== "guest_browser") currentUid = userId;
        if (username) currentName = username;
        if (typeof coins === "number") currentCoins = coins;
        if (typeof wallet === "number") currentWallet = wallet;
        if (inviteInput) inviteInput.value = getInviteUrl();

        const count = Math.max(0, Math.floor(Number(referralsCount || 0)));
        if (elFriendsJoined) elFriendsJoined.textContent = String(count);
        if (elTotalEarned) elTotalEarned.textContent = `${(count * 250).toLocaleString("en-IN")} 🪙`;
        if (myRankName) myRankName.textContent = currentName;
        if (myRankWallet) myRankWallet.textContent = `₹${Number(currentWallet).toFixed(2)}`;
        if (myRankCoins) myRankCoins.textContent = `${Math.floor(currentCoins).toLocaleString("en-IN")} 🪙`;
        reconcileCreditedReferrals(currentUid, count);
      },
    };

    const FALLBACK_TICKER_WINNERS = [
      "🏆 Karthika won ₹0.75 in Ludo Express",
      "⚡ Arun won ₹0.75 in 8-Ball Pool",
      "♟️ Rahul won ₹0.75 in Blitz Chess",
      "🎯 Divya won ₹0.45 in Carrom Disc Pool",
      "💧 Sneha won +50 🪙 in Water Sort 3D",
      "🏰 Vikram won +60 🪙 in Bastion Breakers",
      "🗼 Ananya won +55 🪙 in Tower Crushers",
      "🐍 Rohan won +40 🪙 in Snakes & Ladders",
      "🍬 Priya won +45 🪙 in Sweet Block Blast",
      "🔩 Kiran won +50 🪙 in Screw Jam",
      "🔌 Meera won +35 🪙 in Neon Pipe Flow",
      "🚤 Aditya won +50 🪙 in River Rush",
    ];

    async function refreshLiveWinners() {
      if (!tickerTrack) return;
      try {
        const res = await fetch(
          "https://tapzone-arcade-default-rtdb.asia-southeast1.firebasedatabase.app/winners.json?orderBy=%22$key%22&limitToLast=15",
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("Winners fetch failed");
        const raw = (await res.json()) || {};
        const entries = [];
        for (const [key, entry] of Object.entries(raw)) {
          if (!entry || typeof entry !== "object") continue;
          const name = String(entry.name || "").trim().slice(0, 24);
          const game = String(entry.game || "").trim().slice(0, 32);
          const reward = String(entry.reward || "").trim().slice(0, 24);
          if (!name || !game || !reward) continue;
          entries.push({
            key,
            name,
            game,
            reward,
            ts: Number(entry.ts || 0) || 0,
          });
        }
        entries.sort((a, b) => {
          if (b.ts !== a.ts) return b.ts - a.ts;
          return b.key < a.key ? -1 : b.key > a.key ? 1 : 0;
        });

        const realItems = entries.map(
          (e) => `🏆 ${escapeHtml(e.name)} won ${escapeHtml(e.reward)} in ${escapeHtml(e.game)}`
        );
        const targetCount = 14;
        const combined = [];
        for (const item of realItems) {
          if (combined.length >= 15) break;
          if (combined[combined.length - 1] !== item) {
            combined.push(item);
          }
        }
        for (const fb of FALLBACK_TICKER_WINNERS) {
          if (combined.length >= targetCount) break;
          if (combined[combined.length - 1] !== fb) {
            combined.push(fb);
          }
        }
        const items = combined.length > 0 ? combined : FALLBACK_TICKER_WINNERS;
        const nextHtml = `<span>${items.join("  •  ")}</span>`;
        if (tickerTrack.dataset.lastHtml !== nextHtml) {
          tickerTrack.dataset.lastHtml = nextHtml;
          tickerTrack.innerHTML = nextHtml;
        }
      } catch (_) {
        if (!tickerTrack.dataset.lastHtml && tickerTrack.children.length === 0) {
          tickerTrack.innerHTML = `<span>${FALLBACK_TICKER_WINNERS.join("  •  ")}</span>`;
        }
      }
    }

    refreshLiveWinners();
    setInterval(refreshLiveWinners, 12000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") refreshLiveWinners();
    });
    window.addEventListener("pageshow", () => refreshLiveWinners());
    window.addEventListener("focus", () => refreshLiveWinners());

    refreshLeaderboard();
    setInterval(refreshLeaderboard, 30000);
  }

  function initLobbyTelegramBackButton() {
    const modalIds = [
      "adminLiveModal",
      "suggestModal",
      "adminPinModal",
      "tzCoinsModal",
      "tzWalletModal",
      "tzTop10Modal",
      "tzCgOverlay",
    ];

    function getOpenModal() {
      for (let i = modalIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(modalIds[i]);
        if (el && !el.classList.contains("hidden")) return el;
      }
      return null;
    }

    function syncBackButton() {
      try {
        const bb = tg && tg.BackButton;
        if (!bb) return;
        if (getOpenModal()) bb.show();
        else bb.hide();
      } catch (_) {}
    }

    function onLobbyBackClick() {
      const openEl = getOpenModal();
      if (openEl) {
        openEl.classList.add("hidden");
        syncBackButton();
      }
    }

    try {
      const bb = tg && tg.BackButton;
      if (bb) {
        if (typeof bb.offClick === "function") bb.offClick(onLobbyBackClick);
        bb.onClick(onLobbyBackClick);
      }
    } catch (_) {}

    const observer = new MutationObserver(syncBackButton);
    modalIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
    syncBackButton();
  }

  initProfile();
  renderGames();
  initSuggestionBox();
  initAdminLiveMonitor();
  initSocialAndLeaderboard();
  initLobbyTelegramBackButton();
})();
