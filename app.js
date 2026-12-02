(() => {
  const tg = window.Telegram?.WebApp;

  try {
    tg?.ready?.();
    tg?.expand?.();
    tg?.setHeaderColor?.("#060913");
    tg?.setBackgroundColor?.("#060913");
  } catch (_) {}

  try {
    if (typeof window.show_12401858 === "function") {
      window.show_12401858({
        type: "inApp",
        inAppSettings: {
          frequency: 2,
          capping: 0.1,
          interval: 30,
          timeout: 5,
          everyPage: false,
        },
      });
    }
  } catch (_) {}

  const GAMES = [
    {
      id: "screw-jam",
      title: "Screw Jam: Unbolt Master",
      genre: "Puzzle",
      accent: "gold",
      description: "Unbolt layered plates in the right order before the workshop timer runs out.",
      cover: "assets/screw-jam.png",
      url: "https://t.me/TapZoneArcadeBot/play",
    },
    {
      id: "neon-pipe",
      title: "Neon Pipe Flow",
      genre: "Logic",
      accent: "cyan",
      description: "Rotate cybernetic conduits to route pressurized plasma to the core outlet.",
      cover: "assets/neon-pipe.png",
      url: "https://t.me/TapZoneArcadeBot/neonpipe",
    },
    {
      id: "river-rush",
      title: "River Rush: Boat Adventure",
      genre: "3D Action",
      accent: "magenta",
      description: "Dodge rapids, collect coins, and upgrade speedboats through wild river canyons.",
      cover: "assets/river-rush.png",
      url: "https://t.me/TapZoneArcadeBot/riverrush",
    },
    {
      id: "ludo-express",
      title: "Ludo Express",
      genre: "Multiplayer",
      accent: "gold",
      description: "Roll, hop, and crown! Play live with friends via Telegram link, Pass & Play, or Smart Bots.",
      cover: "ludo-express.png",
      url: "https://t.me/TapZoneArcadeBot/ludoexpress",
    },
    {
      id: "rummy-royale",
      title: "Rummy Royale",
      genre: "Multiplayer",
      accent: "gold",
      description: "13-Card Indian Rummy! Play live with friends via Telegram link, Pass & Play, or Smart Bots.",
      cover: "rummy-royale.png",
      url: "https://t.me/TapZoneArcadeBot/rummyroyale",
    },
  ];

  const BOT_URL = "https://t.me/TapZoneArcadeBot";
  const SHARE_TEXT = "Play 5 instant neon arcade games on TapZone Arcade!";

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

  function createFallbackSvg(title, accent) {
    const color = accent === "gold" ? "#ffd166" : accent === "magenta" ? "#ff2e97" : "#00f0ff";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="#0d1326"/>
      <circle cx="320" cy="180" r="110" fill="${color}" fill-opacity="0.16"/>
      <text x="320" y="190" fill="${color}" font-family="sans-serif" font-size="26" font-weight="800" text-anchor="middle">${title}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function renderGames() {
    const container = document.getElementById("games-list");
    if (!container) return;

    container.innerHTML = "";
    for (const game of GAMES) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "game-card";
      card.setAttribute("aria-label", `Play ${game.title}`);

      card.innerHTML = `
        <div class="game-cover-wrap">
          <img class="game-cover" src="${game.cover}" alt="${game.title}" loading="eager" />
          <div class="game-cover-scrim" aria-hidden="true"></div>
          <span class="genre-badge" data-accent="${game.accent}">${game.genre}</span>
        </div>
        <div class="game-body">
          <div class="game-meta">
            <h3 class="game-title">${game.title}</h3>
            <p class="game-desc">${game.description}</p>
          </div>
          <span class="btn-play">▶ PLAY</span>
        </div>
      `;

      const img = card.querySelector(".game-cover");
      img.addEventListener("error", () => {
        img.src = createFallbackSvg(game.title, game.accent);
      }, { once: true });

      card.addEventListener("click", () => openTelegramUrl(game.url));
      container.appendChild(card);
    }
  }

  const inviteBtn = document.getElementById("btn-invite");
  if (inviteBtn) {
    inviteBtn.addEventListener("click", () => {
      const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(BOT_URL)}&text=${encodeURIComponent(SHARE_TEXT)}`;
      openTelegramUrl(shareUrl);
    });
  }

  renderGames();
})();
