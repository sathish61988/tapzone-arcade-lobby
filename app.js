(() => {
  const tg = window.Telegram?.WebApp;

  try {
    tg?.ready?.();
    tg?.expand?.();
    tg?.setHeaderColor?.("#060913");
    tg?.setBackgroundColor?.("#060913");
  } catch (_) {}

  // Data-driven launcher registry: add future games by appending one object here.
  const GAMES = [
    {
      title: "Ludo Express",
      badge: "LIVE",
      url: "https://t.me/TapZoneArcadeBot/ludoexpress",
      iconType: "ludo",
      themeColor: "gold",
      comingSoon: false,
    },
    {
      title: "Snakes & Ladders",
      badge: "NEW",
      url: "https://snakes-and-ladders-two-swart.vercel.app",
      iconType: "snakes",
      themeColor: "emerald",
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
      title: "River Rush",
      badge: "3D",
      url: "https://t.me/TapZoneArcadeBot/riverrush",
      iconType: "river",
      themeColor: "magenta",
      comingSoon: false,
    },
    {
      title: "Coming Soon",
      badge: "SOON",
      url: "",
      iconType: "chest",
      themeColor: "slate",
      comingSoon: true,
    },
  ];

  const ICONS = {
    ludo: `
      <svg class="tile-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="ludo-wood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>
        <rect x="10" y="14" width="80" height="76" rx="16" fill="#78350f"/>
        <rect x="10" y="10" width="80" height="76" rx="16" fill="url(#ludo-wood)" stroke="#fffbeb" stroke-width="2.5"/>
        <rect x="17" y="17" width="30" height="28" rx="6" fill="#ef4444"/>
        <rect x="53" y="17" width="30" height="28" rx="6" fill="#22c55e"/>
        <rect x="17" y="51" width="30" height="28" rx="6" fill="#3b82f6"/>
        <rect x="53" y="51" width="30" height="28" rx="6" fill="#eab308"/>
        <polygon points="50,36 62,48 50,60 38,48" fill="#fef08a" stroke="#78350f" stroke-width="2"/>
        <g transform="translate(65, 58)">
          <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="2.2"/>
          <circle cx="-6" cy="-6" r="2.6" fill="#1e293b"/>
          <circle cx="6" cy="-6" r="2.6" fill="#1e293b"/>
          <circle cx="0" cy="0" r="3" fill="#dc2626"/>
          <circle cx="-6" cy="6" r="2.6" fill="#1e293b"/>
          <circle cx="6" cy="6" r="2.6" fill="#1e293b"/>
        </g>
      </svg>`,
    snakes: `
      <svg class="tile-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
        <g transform="translate(68,52) rotate(14)">
          <line x1="-10" y1="-34" x2="-10" y2="34" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <line x1="10" y1="-34" x2="10" y2="34" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <line x1="-10" y1="-18" x2="10" y2="-18" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="-10" y1="18" x2="10" y2="18" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="-10" y1="-34" x2="-10" y2="34" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="10" y1="-34" x2="10" y2="34" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="-10" y1="-18" x2="10" y2="-18" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="-10" y1="18" x2="10" y2="18" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <path d="M 24 76 C 10 62, 52 54, 34 38 C 22 28, 36 16, 40 20" fill="none" stroke="#064e3b" stroke-width="15" stroke-linecap="round"/>
        <path d="M 24 76 C 10 62, 52 54, 34 38 C 22 28, 36 16, 40 20" fill="none" stroke="#4ade80" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="40" cy="22" rx="12" ry="10" fill="#22c55e" stroke="#fde047" stroke-width="2"/>
        <circle cx="36" cy="20" r="2.6" fill="#fef08a"/>
        <circle cx="44" cy="20" r="2.6" fill="#fef08a"/>
        <circle cx="36" cy="20" r="1.2" fill="#111827"/>
        <circle cx="44" cy="20" r="1.2" fill="#111827"/>
        <path d="M 48 25 L 58 29" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    screw: `
      <svg class="tile-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
        <rect x="14" y="20" width="72" height="58" rx="14" fill="#7c2d12"/>
        <rect x="14" y="16" width="72" height="58" rx="14" fill="#fed7aa" stroke="#fff7ed" stroke-width="2.5"/>
        <rect x="22" y="24" width="56" height="42" rx="10" fill="#f97316"/>
        <g fill="#fde047" stroke="#78350f" stroke-width="2">
          <circle cx="32" cy="34" r="9"/>
          <circle cx="68" cy="34" r="9"/>
          <circle cx="50" cy="56" r="10"/>
        </g>
        <g stroke="#78350f" stroke-width="2.4" stroke-linecap="round">
          <line x1="28" y1="34" x2="36" y2="34"/>
          <line x1="32" y1="30" x2="32" y2="38"/>
          <line x1="64" y1="34" x2="72" y2="34"/>
          <line x1="45" y1="56" x2="55" y2="56"/>
          <line x1="50" y1="51" x2="50" y2="61"/>
        </g>
      </svg>`,
    pipe: `
      <svg class="tile-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M 16 30 L 42 30 Q 56 30 56 44 L 56 58 Q 56 72 70 72 L 84 72" fill="none" stroke="#083344" stroke-width="20" stroke-linecap="round"/>
        <path d="M 16 30 L 42 30 Q 56 30 56 44 L 56 58 Q 56 72 70 72 L 84 72" fill="none" stroke="#00f0ff" stroke-width="11" stroke-linecap="round"/>
        <path d="M 16 30 L 42 30 Q 56 30 56 44 L 56 58 Q 56 72 70 72 L 84 72" fill="none" stroke="#e0f2fe" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="24" cy="70" r="12" fill="#ec4899" stroke="#fbcfe8" stroke-width="2.5"/>
        <circle cx="76" cy="28" r="12" fill="#22c55e" stroke="#bbf7d0" stroke-width="2.5"/>
        <circle cx="56" cy="50" r="9" fill="#fde047" stroke="#fffbeb" stroke-width="2"/>
      </svg>`,
    river: `
      <svg class="tile-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M 14 74 Q 34 62 50 74 T 86 74" fill="none" stroke="#a5f3fc" stroke-width="6" stroke-linecap="round"/>
        <path d="M 20 84 Q 38 74 54 84 T 82 84" fill="none" stroke="#67e8f9" stroke-width="4" stroke-linecap="round"/>
        <g transform="translate(50, 48) rotate(-8)">
          <path d="M 0 -30 L 20 18 Q 0 26 -20 18 Z" fill="#fef08a" stroke="#fffbeb" stroke-width="2.5"/>
          <path d="M 0 -22 L 11 12 L -11 12 Z" fill="#38bdf8"/>
          <rect x="-6" y="14" width="12" height="10" rx="3" fill="#dc2626"/>
        </g>
      </svg>`,
    chest: `
      <svg class="tile-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="chest-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>
        <rect x="16" y="34" width="68" height="44" rx="10" fill="#78350f" stroke="#fbbf24" stroke-width="3"/>
        <path d="M 16 42 Q 16 20 50 20 Q 84 20 84 42 Z" fill="#92400e" stroke="#fde047" stroke-width="3"/>
        <rect x="16" y="40" width="68" height="7" fill="url(#chest-gold)"/>
        <circle cx="50" cy="48" r="9" fill="url(#chest-gold)" stroke="#451a03" stroke-width="2"/>
        <circle cx="50" cy="46" r="2.5" fill="#451a03"/>
        <rect x="48.5" y="47" width="3" height="5" fill="#451a03"/>
        <path d="M 78 16 L 80 21 L 85 23 L 80 25 L 78 30 L 76 25 L 71 23 L 76 21 Z" fill="#fef08a"/>
        <path d="M 24 14 L 25.5 18 L 29.5 19.5 L 25.5 21 L 24 25 L 22.5 21 L 18.5 19.5 L 22.5 18 Z" fill="#fef08a"/>
      </svg>`,
  };

  function getBadgeClass(badge) {
    const key = String(badge || "").toUpperCase();
    if (key === "NEW") return "badge-new";
    if (key === "3D") return "badge-3d";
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

    if (user) {
      const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
      const displayName = fullName || user.username || "Explorer";
      nameEl.textContent = displayName;
      if (user.photo_url && avatarEl && fallbackEl) {
        avatarEl.src = user.photo_url;
        avatarEl.classList.remove("hidden");
        fallbackEl.classList.add("hidden");
      } else if (fallbackEl) {
        fallbackEl.textContent = displayName.charAt(0).toUpperCase() || "⚡";
      }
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

  function renderGames() {
    const container = document.getElementById("games-list");
    if (!container) return;

    container.innerHTML = "";
    for (const game of GAMES) {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "app-tile";
      tile.dataset.theme = game.themeColor || "gold";
      tile.setAttribute("aria-label", game.comingSoon ? game.title : `Play ${game.title}`);

      const badgeHtml = game.badge
        ? `<span class="tile-badge ${getBadgeClass(game.badge)}">${game.badge}</span>`
        : "";
      const iconHtml = ICONS[game.iconType] || ICONS.chest;

      tile.innerHTML = `
        ${badgeHtml}
        <div class="tile-icon-wrap">${iconHtml}</div>
        <span class="tile-title">${game.title}</span>
      `;

      tile.addEventListener("click", () => {
        if (game.comingSoon || !game.url) {
          try {
            tg?.HapticFeedback?.notificationOccurred?.("warning");
          } catch (_) {}
          showToast("🎁 New game launching soon!");
          return;
        }
        openTelegramUrl(game.url);
      });

      container.appendChild(tile);
    }
  }

  const inviteBtn = document.getElementById("btn-invite");
  if (inviteBtn) {
    inviteBtn.addEventListener("click", () => {
      const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(BOT_URL)}&text=${encodeURIComponent(SHARE_TEXT)}`;
      openTelegramUrl(shareUrl);
    });
  }

  initProfile();
  renderGames();
})();
