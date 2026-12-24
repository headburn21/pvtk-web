/* PVTK Web Edition v2 — APK Authentic HUD, 645 Tiles, Full Sprite/Skin/Pet/Audio & Localhost Security AI */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const TILE = 32;
  const SAVE_KEY = "pvtk_web_save_v2";
  const IS_LOCAL = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  const root = document.getElementById("pvtk-app");
  if (!root) return;

  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>
    <div class="hud-top">
      <div class="hud-left-pack">
        <div class="status-row">
          <div class="avatar-wrap" onclick="PVTK.openModal('char')" title="Karakter & Skin">
            <div class="avatar-face" id="hud-face"></div>
            <div class="avatar-ring" id="hud-ring"></div>
            <span class="vip-pill" id="hud-vip">V10</span>
            <span class="lv-pill" id="hud-lv">99</span>
          </div>
          <div class="bar-stack">
            <div class="apk-bar"><div class="apk-fill hp" id="bar-hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" id="bar-mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" id="bar-exp" style="width:85%"></div></div>
          </div>
          <div class="pet-slot" onclick="PVTK.openModal('pet')" title="Pet Aktif">
            <img id="hud-pet-img" alt="Pet">
            <span class="pet-lv" id="hud-pet-lv">99</span>
          </div>
        </div>
        <div class="cp-strip">
          <span>CP:</span><span class="cp-val" id="hud-cp">999999</span>
          <span class="sec-badge" id="sec-badge" title="Status Keamanan">EDGE</span>
        </div>
      </div>

      <div class="minimap-wrap">
        <div class="minimap-box" onclick="PVTK.openModal('worldmap')">
          <canvas id="pvtk-minimap" width="88" height="84"></canvas>
          <div class="coord-tag" id="hud-coord">15 15</div>
        </div>
        <div class="map-title" id="hud-map">Sun City (Home)</div>
      </div>
    </div>

    <div class="side-left">
      <button class="apk-fab redbag" title="Daily & Event" onclick="PVTK.openModal('event')">🧧</button>
      <button class="apk-fab audio" id="btn-audio" title="BGM/SFX APK" onclick="PVTK.toggleAudio()">🔊</button>
    </div>
    <div class="side-right">
      <button class="apk-fab lantern" title="Toko & Gear" onclick="PVTK.openModal('shop',1)">🏮</button>
      <button class="apk-fab modbtn" title="MOD / GM Panel" onclick="PVTK.openModal('gm')">MOD</button>
      <button class="apk-fab" title="Battle Arena" onclick="PVTK.startBattle()">⚔️</button>
    </div>

    <div class="chat-ticker" id="chat-ticker"></div>
    <div class="toast" id="toast"></div>

    <div class="hud-bottom">
      <div class="hud-row" id="hud-row-top">
        <button class="abtn" onclick="PVTK.openModal('worldmap')"><span class="ic">🗺️</span>Map</button>
        <button class="abtn" onclick="PVTK.openModal('social')"><span class="ic">👥</span>Social</button>
        <button class="abtn" onclick="PVTK.quickPotion()"><span class="ic">🧪</span>Potion</button>
        <button class="abtn" onclick="PVTK.openModal('system')"><span class="ic">⚙️</span>System</button>
        <button class="abtn" onclick="PVTK.openModal('pet')"><span class="ic">🐾</span>Pet</button>
        <button class="abtn" onclick="PVTK.openModal('mail')"><span class="ic">✉️</span>Mail</button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><span class="ic">↪️</span>Hide</button>
      </div>
      <div class="hud-row" id="hud-row-bot">
        <button class="abtn chat-pill" onclick="PVTK.openModal('chat')"><span class="ic">💬</span>Chat</button>
        <button class="abtn" onclick="PVTK.openModal('quest')"><span class="ic">📜</span>Quest</button>
        <button class="abtn" onclick="PVTK.openModal('bag')"><span class="ic">🎒</span>Item</button>
        <button class="abtn" onclick="PVTK.openModal('char')"><span class="ic">🛡️</span>Char</button>
        <button class="abtn" onclick="PVTK.openModal('near')"><span class="ic">🧭</span>Near</button>
        <button class="abtn" onclick="PVTK.openModal('event')"><span class="ic">🏯</span>Realm</button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><span class="ic" id="hide-ic">↩️</span><span id="hide-tx">Hide</span></button>
      </div>
    </div>

    <div class="modal-bg" id="modal-bg" onclick="if(event.target===this)PVTK.closeModal()">
      <div class="modal">
        <div class="modal-hd"><h3 id="modal-title">Menu</h3><button class="btn-x" onclick="PVTK.closeModal()">✕</button></div>
        <div class="modal-bd" id="modal-body"></div>
      </div>
    </div>
  `;

  // Set tekstur HUD asli dari assets/common
  document.getElementById("hud-ring").style.backgroundImage = `url("${BASE}assets/common/216.png")`;
  document.getElementById("hud-face").style.backgroundImage = `url("${BASE}assets/common/115.png")`;
  document.getElementById("hud-pet-img").src = `${BASE}assets/ani/12185.png`;

  // Audio Engine menggunakan 130 file .ogg asli APK
  const audio = {
    enabled: true,
    bgm: null,
    curBgm: "",
    playSfx(name) {
      if (!this.enabled) return;
      try {
        const a = new Audio(`${BASE}assets/audio/${name}.ogg`);
        a.volume = 0.55;
        a.play().catch(() => {});
      } catch {}
    },
    playBgm(name) {
      if (!this.enabled || this.curBgm === name) return;
      try {
        if (this.bgm) this.bgm.pause();
        this.bgm = new Audio(`${BASE}assets/audio/${name}.ogg`);
        this.bgm.loop = true;
        this.bgm.volume = 0.28;
        this.bgm.play().then(() => { this.curBgm = name; }).catch(() => {});
      } catch {}
    },
  };

  // Security AI Localhost Bridge (aktif penuh saat dibuka di http://127.0.0.1:8787)
  const guard = {
    token: "",
    active: false,
    async init() {
      const badge = document.getElementById("sec-badge");
      if (!IS_LOCAL) {
        try {
          const r = await fetch(`${BASE}api/session`);
          if (r.ok) { badge.textContent = "CF-SEC"; badge.style.borderColor = "#3ce078"; }
        } catch {}
        return;
      }
      try {
        const r = await fetch("/api/guard/handshake");
        if (r.ok) {
          const d = await r.json();
          this.token = d.token || "";
          this.active = !!this.token;
          badge.textContent = "AI-GUARD";
          badge.style.borderColor = "#1cfffc";
          badge.style.color = "#1cfffc";
        }
      } catch {}
    },
    report(type) {
      if (!this.active || !this.token) return;
      fetch("/api/guard/event", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Guard-Token": this.token },
        body: JSON.stringify({
          type, player: state.name, gx: state.gx, gy: state.gy,
          hp: state.hp, atk: state.atk, level: state.level, vip: state.vip,
          copper: state.copper, gm_verified: state.name.includes("[GM]"),
        }),
      }).then(r => r.json()).then(res => {
        if (res && res.verdict && res.verdict !== "ALLOW") {
          showToast(`Security AI: ${res.verdict} (${res.risk_score})`);
        }
      }).catch(() => {});
    },
  };

  // Konfigurasi peta menyerupai lantai berlian Sun City APK asli (497.png + bercak 444.png + pilar 249.png)
  const MAPS = {
    1000: {
      id: 1000, name: "Sun City (Home)", bgm: "bgm_town", cols: 30, rows: 30, spawn: [15, 15],
      tiles: { main: 497, road: 497, grass: 444, border: 496 },
      pillars: [[10,9],[19,9],[10,19],[19,19],[12,3],[17,3],[12,24],[17,24],[3,12],[3,17],[25,12],[25,17]],
      grassSpots: [[15,10],[16,10],[15,20],[16,20],[9,15],[21,15]],
      gridFn(r, c, cols, rows) {
        if (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) return "border";
        if (this.grassSpots.some(([gx, gy]) => Math.abs(gx - c) <= 1 && Math.abs(gy - r) <= 1)) return "grass";
        return "main";
      },
    },
    3000: {
      id: 3000, name: "Moon City (Home)", bgm: "bgm_snow", cols: 30, rows: 30, spawn: [15, 15],
      tiles: { main: 928, road: 691, grass: 709, border: 709 },
      pillars: [[10,10],[19,10],[10,19],[19,19]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? "border" : (r >= 10 && r <= 20 && c >= 10 && c <= 20) ? "main" : "road",
    },
    1: {
      id: 1, name: "East Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [10, 10],
      tiles: { main: 803, road: 497, grass: 444, border: 444 },
      pillars: [[8,8],[15,8]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? "road" : "grass",
    },
    2: {
      id: 2, name: "West Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [10, 10],
      tiles: { main: 996, road: 996, grass: 997, border: 997 },
      pillars: [[8,8],[15,8]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? "road" : "grass",
    },
    500: {
      id: 500, name: "Dragon Altar (World Boss)", bgm: "bgm_dungeon", cols: 28, rows: 28, spawn: [14, 14],
      tiles: { main: 106, road: 106, grass: 106, border: 1146 },
      pillars: [[7,7],[19,7],[7,19],[19,19]],
      gridFn: (r, c, cols, rows) => (r >= 6 && r <= rows - 7 && c >= 6 && c <= cols - 7) ? "main" : "border",
    },
  };

  // Katalog visual skin/sayap/pet dari aset APK asli yang sudah terverifikasi
  const WINGS = [
    { id: "none", name: "Tanpa Sayap", file: "" },
    { id: "red", name: "Sayap Naga Merah", file: "assets/ani/14169.png" },
    { id: "ice", name: "Sayap Es Astral", file: "assets/ani/18117.png" },
    { id: "gold", name: "Sayap Emas VIP", file: "assets/ani/18123.png" },
  ];
  const PET_SKINS = [
    { id: "cat", name: "Pet Emas PVTK", file: "assets/ani/12185.png" },
    { id: "wolf", name: "Pet Serigala Putih", file: "assets/ani/14173.png" },
    { id: "ram", name: "Tunggangan Domba", file: "assets/ani/14145.png" },
    { id: "cloud", name: "Awan Terbang", file: "assets/ani/14161.png" },
  ];

  let dbData = {
    npcs: [], monsters: [], skills: [], petSkills: [], adminGear: [], events: [], daily: [], quests: [], manifest: null,
  };

  let state = {
    name: "[GM]giing", level: 99, vip: 10, faceIdx: 0, ringIdx: 0,
    wingId: "red", petSkinId: "cat", menuHidden: false,
    hp: 25000, maxHp: 25000, mp: 12000, maxMp: 12000,
    exp: 8500, maxExp: 10000, atk: 2450, def: 1650, cp: 999999,
    copper: 9999999, gold: 99999,
    mapId: 1000, gx: 15, gy: 15, px: 15 * TILE, py: 15 * TILE,
    gmGod: true, gmOneHit: false,
    pet: { name: "Celestial Pet", lv: 99, bonusAtk: 850, px: 14 * TILE, py: 15 * TILE },
    bag: [
      { id: 10001, name: "Super HP Potion (+8000)", type: "potion", qty: 30, healHp: 8000 },
      { id: 20001, name: "[GM] Pedang Naga +15", type: "weapon", qty: 1, equipped: true, atk: 1850 },
    ],
    mails: [
      { id: 1, title: "Hadiah Pendiri GiiNG", body: "Klaim 500.000 Copper + 10.000 Daun Emas.", copper: 500000, gold: 10000, claimed: false },
    ],
    chat: [{ from: "[SYSTEM]", text: "PVTK Web v2 aktif! 645 tile, HUD APK, & 130 audio .ogg siap." }],
  };

  const imgs = {};
  function getImg(rel) {
    if (!rel) return null;
    if (!imgs[rel]) {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.src = `${BASE}${rel}`;
      imgs[rel] = im;
    }
    return imgs[rel];
  }

  async function fetchJson(rel) {
    try {
      const r = await fetch(`${BASE}${rel}`);
      return r.ok ? await r.json() : null;
    } catch { return null; }
  }

  async function loadAllData() {
    [497, 496, 162, 444, 249, 691, 928, 709, 803, 997, 996, 106, 1146].forEach(id => getImg(`assets/tiles/${id}.png`));
    ["assets/common/11.png", "assets/common/115.png", "assets/common/213.png", "assets/common/25.png",
     "assets/ani/12185.png", "assets/ani/14169.png", "assets/ani/18117.png", "assets/ani/18123.png",
     "assets/ani/14173.png", "assets/ani/14145.png", "assets/ani/14161.png", "assets/ani/18098.png"].forEach(getImg);

    const [world, npcsDb, mobsDb, skDb, petSkDb, gearDb, evDb, dailyDb, qDb, man] = await Promise.all([
      fetchJson("assets/data/world_data.json"),
      fetchJson("assets/data/db/npcs_master.json"),
      fetchJson("assets/data/db/monsters_master.json"),
      fetchJson("assets/data/db/skills_master.json"),
      fetchJson("assets/data/db/pet_skills_master.json"),
      fetchJson("assets/data/db/admin_gear_catalog.json"),
      fetchJson("assets/data/db/world_events.json"),
      fetchJson("assets/data/db/daily_login_rewards.json"),
      fetchJson("assets/data/db/starter_quests.json"),
      fetchJson("assets/data/asset_manifest.json"),
    ]);

    if (Array.isArray(npcsDb) && npcsDb.length) {
      dbData.npcs = npcsDb.map(n => ({
        map_id: +n.map_id, id: +n.npc_id, type: +n.npc_type, name: n.name || "NPC",
        gx: +n.gx || 15, gy: +n.gy || 15, welcome: n.welcome || "Selamat datang!",
        jump: +n.npc_type === 3 && +n.jump_map_id > 0 ? [+n.jump_map_id, +n.jump_gx || 15, +n.jump_gy || 15] : null,
        shopId: +n.npc_type === 2 ? Math.max(1, +n.jump_map_id || 1) : 0,
      }));
    } else if (world && Array.isArray(world.npcs)) {
      dbData.npcs = world.npcs;
    }

    if (Array.isArray(mobsDb)) dbData.monsters = mobsDb;
    if (Array.isArray(skDb)) dbData.skills = skDb;
    if (Array.isArray(petSkDb)) dbData.petSkills = petSkDb;
    if (Array.isArray(gearDb)) dbData.adminGear = gearDb;
    if (Array.isArray(evDb)) dbData.events = evDb;
    if (Array.isArray(dailyDb)) dbData.daily = dailyDb;
    if (Array.isArray(qDb)) dbData.quests = qDb;
    if (man) dbData.manifest = man;

    const c = man && man.counts ? `${man.counts.tiles_png} tile, ${man.counts.common_png} UI, ${man.counts.ani_packs_png + man.counts.ani_png} sprite, ${man.counts.audio_ogg} audio` : "aset APK";
    addChat("[ASSET]", `Terhubung penuh: ${c} & ${dbData.npcs.length} NPC!`);
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        Object.assign(state, JSON.parse(raw));
        state.px = state.gx * TILE; state.py = state.gy * TILE;
        state.pet.px = (state.gx - 1) * TILE; state.pet.py = state.gy * TILE;
      }
    } catch {}
  }
  function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch {} }

  const canvas = document.getElementById("pvtk-game");
  const ctx = canvas.getContext("2d");
  const mmCtx = document.getElementById("pvtk-minimap").getContext("2d");
  let targetPx = state.px, targetPy = state.py, pendingNpc = null, camX = 0, camY = 0, facing = 1, walkStep = 0;

  function resize() {
    const rect = root.getBoundingClientRect();
    canvas.width = Math.max(240, Math.floor(rect.width));
    canvas.height = Math.max(320, Math.floor(rect.height));
    ctx.imageSmoothingEnabled = false;
  }
  window.addEventListener("resize", resize);
  resize();

  const curMap = () => MAPS[state.mapId] || MAPS[1000];
  const mapNpcs = () => dbData.npcs.filter(n => n.map_id === state.mapId);
  const isBlocked = (gx, gy) => {
    const m = curMap();
    return gx < 0 || gy < 0 || gx >= m.cols || gy >= m.rows || m.pillars.some(([px, py]) => px === gx && py === gy);
  };

  canvas.addEventListener("pointerdown", (e) => {
    audio.playBgm(curMap().bgm || "bgm_town");
    const r = canvas.getBoundingClientRect();
    const wx = e.clientX - r.left + camX, wy = e.clientY - r.top + camY;
    const gx = Math.floor(wx / TILE), gy = Math.floor(wy / TILE);
    const hit = mapNpcs().find(n => Math.hypot((n.gx + 0.5) * TILE - wx, (n.gy + 0.3) * TILE - wy) < 34);
    if (hit) {
      audio.playSfx("sfx_ui_select");
      pendingNpc = hit;
      targetPx = hit.gx * TILE;
      targetPy = isBlocked(hit.gx, hit.gy + 1) ? hit.gy * TILE : (hit.gy + 1) * TILE;
      return;
    }
    pendingNpc = null;
    if (!isBlocked(gx, gy)) {
      targetPx = gx * TILE; targetPy = gy * TILE;
    } else {
      showToast("Terhalang pilar batu!");
    }
  });

  let lastGuardReport = 0;
  function update(dt) {
    const spd = 165 * dt;
    const dx = targetPx - state.px, dy = targetPy - state.py, dist = Math.hypot(dx, dy);
    if (dist > 2) {
      if (Math.abs(dx) > 1) facing = dx >= 0 ? 1 : -1;
      walkStep += dt * 10;
      const nx = state.px + (dx / dist) * Math.min(spd, dist);
      const ny = state.py + (dy / dist) * Math.min(spd, dist);
      const ngx = Math.round(nx / TILE), ngy = Math.round(ny / TILE);
      if (!isBlocked(ngx, ngy)) {
        state.px = nx; state.py = ny; state.gx = ngx; state.gy = ngy;
        if (performance.now() - lastGuardReport > 1200) { lastGuardReport = performance.now(); guard.report("move"); }
      } else {
        targetPx = state.px; targetPy = state.py;
      }
    } else if (pendingNpc) {
      const npc = pendingNpc; pendingNpc = null; interactNpc(npc);
    }

    const pdx = (state.px - facing * TILE * 0.95) - state.pet.px;
    const pdy = (state.py + TILE * 0.55) - state.pet.py;
    const pd = Math.hypot(pdx, pdy);
    if (pd > 4) { state.pet.px += (pdx / pd) * Math.min(spd * 0.92, pd); state.pet.py += (pdy / pd) * Math.min(spd * 0.92, pd); }

    const m = curMap();
    camX = Math.max(0, Math.min(m.cols * TILE - canvas.width, state.px + TILE / 2 - canvas.width / 2));
    camY = Math.max(0, Math.min(m.rows * TILE - canvas.height, state.py + TILE / 2 - canvas.height / 2));
    document.getElementById("hud-coord").textContent = `${state.gx} ${state.gy}`;
  }

  function draw() {
    const m = curMap();
    ctx.fillStyle = "#181d22";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const c0 = Math.max(0, Math.floor(camX / TILE)), c1 = Math.min(m.cols - 1, Math.ceil((camX + canvas.width) / TILE));
    const r0 = Math.max(0, Math.floor(camY / TILE)), r1 = Math.min(m.rows - 1, Math.ceil((camY + canvas.height) / TILE));

    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const key = m.gridFn(r, c, m.cols, m.rows);
        const tid = m.tiles[key] || 497;
        const sx = Math.floor(c * TILE - camX), sy = Math.floor(r * TILE - camY);
        const im = getImg(`assets/tiles/${tid}.png`);
        if (im && im.complete && im.naturalWidth >= 24) {
          const tc = Math.max(1, Math.floor(im.naturalWidth / 24));
          const tr = Math.max(1, Math.floor(im.naturalHeight / 24));
          ctx.drawImage(im, (c % tc) * 24, (r % tr) * 24, 24, 24, sx, sy, TILE, TILE);
        } else {
          ctx.fillStyle = (r + c) % 2 ? "#c2ba9c" : "#ada588";
          ctx.fillRect(sx, sy, TILE, TILE);
        }
      }
    }

    // Pilar batu asli APK (tiles/249.png)
    const pilImg = getImg("assets/tiles/249.png");
    for (const [pgx, pgy] of m.pillars) {
      const sx = Math.floor(pgx * TILE - camX), sy = Math.floor(pgy * TILE - camY);
      if (pilImg && pilImg.complete && pilImg.naturalWidth > 0) {
        const pw = pilImg.naturalWidth * (TILE / 24), ph = pilImg.naturalHeight * (TILE / 24);
        ctx.drawImage(pilImg, sx - (pw - TILE) / 2, sy - (ph - TILE), pw, ph);
      }
    }

    const ents = mapNpcs().map(n => ({ y: n.gy * TILE, kind: "npc", data: n }));
    ents.push({ y: state.pet.py, kind: "pet" }, { y: state.py, kind: "hero" });
    ents.sort((a, b) => a.y - b.y);
    const t = performance.now();
    const bob = Math.sin(t / 210) * 2.2;
    const markImg = getImg("assets/common/11.png");
    const faceImg = getImg("assets/common/115.png");
    const wingObj = WINGS.find(w => w.id === state.wingId);
    const wingImg = wingObj && wingObj.file ? getImg(wingObj.file) : null;
    const petObj = PET_SKINS.find(p => p.id === state.petSkinId) || PET_SKINS[0];
    const petImg = getImg(petObj.file);

    for (const e of ents) {
      if (e.kind === "npc") {
        const n = e.data, sx = n.gx * TILE - camX + TILE / 2, sy = n.gy * TILE - camY + TILE / 2;
        ctx.fillStyle = "rgba(0,0,0,.42)"; ctx.beginPath(); ctx.ellipse(sx, sy + 13, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
        // Tubuh RPG ber-armor + kepala potret dari common/115.png
        ctx.fillStyle = n.type === 3 ? "#1e78d6" : (n.type === 2 ? "#1e8f5f" : "#96344b");
        ctx.beginPath(); ctx.roundRect(sx - 10, sy - 4, 20, 17, 5); ctx.fill();
        ctx.strokeStyle = "#ffd25a"; ctx.lineWidth = 1.2; ctx.stroke();
        if (faceImg && faceImg.complete && faceImg.naturalWidth >= 162) {
          const idx = (n.id + 2) % 9;
          ctx.save(); ctx.beginPath(); ctx.arc(sx, sy - 12, 11, 0, Math.PI * 2); ctx.clip();
          ctx.drawImage(faceImg, (idx % 3) * 54, Math.floor(idx / 3) * 54, 54, 54, sx - 11, sy - 23, 22, 22);
          ctx.restore();
        }
        if (markImg && markImg.complete && markImg.naturalWidth >= 74) {
          const mx = n.type === 9 ? 38 : 0;
          ctx.drawImage(markImg, mx, 0, 18, 29, sx - 8, sy - 50 + bob, 16, 24);
        }
        ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "#000";
        ctx.strokeText(n.name, sx, sy - 26); ctx.fillStyle = "#4affff"; ctx.fillText(n.name, sx, sy - 26);
      } else if (e.kind === "pet") {
        const sx = state.pet.px - camX + TILE / 2, sy = state.pet.py - camY + TILE / 2;
        ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(sx, sy + 11, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        if (petImg && petImg.complete && petImg.naturalWidth > 0) {
          const fw = Math.min(petImg.naturalWidth, 44), fh = Math.min(petImg.naturalHeight, 44);
          ctx.drawImage(petImg, 0, 0, fw, fh, sx - 18, sy - 20 + bob * 0.7, 36, 36);
        }
      } else {
        const sx = state.px - camX + TILE / 2, sy = state.py - camY + TILE / 2;
        const stepY = Math.abs(Math.sin(walkStep)) * 3;
        ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.ellipse(sx, sy + 14, 14, 5.5, 0, 0, Math.PI * 2); ctx.fill();

        // Sayap asli APK di belakang karakter
        if (wingImg && wingImg.complete && wingImg.naturalWidth > 0) {
          const flap = Math.sin(t / 160) * 4;
          const sw = Math.floor(wingImg.naturalWidth / 2), sh = Math.floor(wingImg.naturalHeight / 2);
          ctx.save();
          ctx.translate(sx, sy - 6 + flap * 0.5);
          ctx.drawImage(wingImg, 0, 0, sw, sh, -40, -24, 38, 38);
          ctx.scale(-1, 1);
          ctx.drawImage(wingImg, 0, 0, sw, sh, -40, -24, 38, 38);
          ctx.restore();
        }

        // Armor hero + kepala potret asli common/115.png + indikator berlian kuning di atas kepala seperti APK
        ctx.fillStyle = "#2b4d96";
        ctx.beginPath(); ctx.roundRect(sx - 11, sy - 6 - stepY, 22, 20, 5); ctx.fill();
        ctx.strokeStyle = "#ffd25a"; ctx.lineWidth = 1.5; ctx.stroke();
        if (faceImg && faceImg.complete && faceImg.naturalWidth >= 162) {
          const fi = state.faceIdx % 9;
          ctx.save(); ctx.beginPath(); ctx.arc(sx, sy - 15 - stepY, 12, 0, Math.PI * 2); ctx.clip();
          ctx.drawImage(faceImg, (fi % 3) * 54, Math.floor(fi / 3) * 54, 54, 54, sx - 12, sy - 27 - stepY, 24, 24);
          ctx.restore();
        }
        // Penanda berlian emas melayang di atas hero (ciri khas PVTK)
        ctx.fillStyle = "#ffca28"; ctx.strokeStyle = "#5c2d00"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx, sy - 50 + bob); ctx.lineTo(sx + 6, sy - 42 + bob); ctx.lineTo(sx, sy - 34 + bob); ctx.lineTo(sx - 6, sy - 42 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "#000";
        ctx.strokeText(state.name, sx, sy - 29 - stepY); ctx.fillStyle = "#ffe878"; ctx.fillText(state.name, sx, sy - 29 - stepY);
      }
    }

    // Minimap gaya APK
    mmCtx.fillStyle = "#8a7d65"; mmCtx.fillRect(0, 0, 88, 84);
    mmCtx.fillStyle = "#a89b80"; mmCtx.fillRect(8, 8, 72, 68);
    const sxm = 88 / m.cols, sym = 84 / m.rows;
    mmCtx.fillStyle = "#4d4536"; m.pillars.forEach(([x, y]) => mmCtx.fillRect(x * sxm, y * sym, 3, 3));
    mmCtx.fillStyle = "#ff9900"; mapNpcs().forEach(n => mmCtx.fillRect(n.gx * sxm - 1, n.gy * sym - 1, 3, 3));
    mmCtx.fillStyle = "#29d8ff"; mmCtx.fillRect(state.gx * sxm - 2, state.gy * sym - 2, 5, 5);
  }

  let lastT = performance.now();
  function loop(now) { update(Math.min(0.05, (now - lastT) / 1000)); lastT = now; draw(); requestAnimationFrame(loop); }

  function openCustom(title, html) {
    audio.playSfx("sfx_ui_click");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = html;
    document.getElementById("modal-bg").classList.add("open");
  }
  function closeModal() { audio.playSfx("sfx_ui_back"); document.getElementById("modal-bg").classList.remove("open"); }
  function addChat(from, text) {
    state.chat.push({ from, text });
    if (state.chat.length > 40) state.chat.shift();
    document.getElementById("chat-ticker").innerHTML = state.chat.slice(-2)
      .map(c => `<div class="chat-line"><b style="color:#ffd25a">${c.from}:</b> ${c.text}</div>`).join("");
  }
  let toastT = null;
  function showToast(msg) {
    const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2000);
  }
  function refreshHud() {
    document.getElementById("hud-lv").textContent = state.level;
    document.getElementById("hud-vip").textContent = `V${state.vip}`;
    document.getElementById("hud-cp").textContent = state.cp;
    document.getElementById("hud-map").textContent = curMap().name;
    document.getElementById("hud-pet-lv").textContent = state.pet.lv;
    document.getElementById("bar-hp").style.width = `${Math.round((state.hp / state.maxHp) * 100)}%`;
    document.getElementById("bar-mp").style.width = `${Math.round((state.mp / state.maxMp) * 100)}%`;
    document.getElementById("bar-exp").style.width = `${Math.min(100, Math.round((state.exp / state.maxExp) * 100))}%`;
    const fi = state.faceIdx % 9;
    document.getElementById("hud-face").style.backgroundPosition = `${(fi % 3) * 50}% ${Math.floor(fi / 3) * 50}%`;
    document.getElementById("hud-ring").style.backgroundPosition = `${(state.ringIdx % 3) * 50}% 0%`;
    const petObj = PET_SKINS.find(p => p.id === state.petSkinId) || PET_SKINS[0];
    document.getElementById("hud-pet-img").src = `${BASE}${petObj.file}`;
    document.getElementById("hud-row-top").classList.toggle("collapsed", state.menuHidden);
    document.getElementById("chat-ticker").classList.toggle("low", state.menuHidden);
    document.getElementById("hide-tx").textContent = state.menuHidden ? "Show" : "Hide";
  }

  function teleportTo(mid, gx, gy) {
    const m = MAPS[mid]; if (!m) return;
    state.mapId = mid; state.gx = gx ?? m.spawn[0]; state.gy = gy ?? m.spawn[1];
    state.px = state.gx * TILE; state.py = state.gy * TILE; targetPx = state.px; targetPy = state.py;
    state.pet.px = (state.gx - 1) * TILE; state.pet.py = state.gy * TILE;
    closeModal(); refreshHud(); saveState();
    audio.playBgm(m.bgm || "bgm_town");
    showToast(`Tiba di ${m.name}`);
  }

  function interactNpc(npc) {
    audio.playSfx("npc_merchant_1");
    if (npc.type === 3 && npc.jump) {
      openCustom(npc.name, `<p>${npc.welcome}</p><div class="card"><div class="card-info"><b>${MAPS[npc.jump[0]]?.name || "Map " + npc.jump[0]}</b><small>(${npc.jump[1]}, ${npc.jump[2]})</small></div><button class="btn" onclick="PVTK.tp(${npc.jump[0]},${npc.jump[1]},${npc.jump[2]})">Teleport</button></div>`);
    } else if (npc.type === 2) PVTK.openModal("shop", npc.shopId || 1, npc.name);
    else if (npc.type === 7) PVTK.openModal("skills", 0, npc.name);
    else openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><div class="card"><div class="card-info"><b>Misi & Hadiah</b><small>Lihat quest dari database.</small></div><button class="btn" onclick="PVTK.openModal('quest')">Quest</button></div><div class="card"><div class="card-info"><b>Pulihkan HP & MP</b><small>Gratis di kota.</small></div><button class="btn sec" onclick="PVTK.heal()">Pulihkan</button></div>`);
  }

  let battle = null;
  function renderBattle() {
    const en = battle.enemy, ep = Math.max(0, Math.round(en.hp / en.maxHp * 100)), pp = Math.max(0, Math.round(state.hp / state.maxHp * 100));
    openCustom(`Battle — ${curMap().name}`, `
      <div class="battle-arena">
        <div class="fighters">
          <div class="fighter"><div class="f-sprite"><img src="${BASE}assets/ani/14169.png"></div><b>${state.name}</b><div class="apk-bar"><div class="apk-fill hp" style="width:${pp}%"></div></div><small>${state.hp}/${state.maxHp}</small></div>
          <img class="vs-img" src="${BASE}assets/common/213.png" alt="VS">
          <div class="fighter"><div class="f-sprite"><img src="${BASE}assets/ani/18098.png"></div><b>${en.name}</b><div class="apk-bar"><div class="apk-fill hp" style="width:${ep}%"></div></div><small>${en.hp}/${en.maxHp}</small></div>
        </div>
        <div class="battle-log">${battle.logs.map(l => `<div>${l}</div>`).join("")}</div>
        ${battle.over ? `<button class="btn" style="width:100%" onclick="PVTK.closeModal()">Selesai</button>`
          : `<div class="battle-acts"><button class="btn" onclick="PVTK.bAct('atk')">🗡️ Serang</button><button class="btn red" onclick="PVTK.bAct('sk',1)">🔥 Api Naga</button><button class="btn sec" onclick="PVTK.bAct('sk',2)">⚡ Petir</button><button class="btn sec" onclick="PVTK.bAct('heal')">💚 Heal</button></div>`}
      </div>`);
  }

  window.PVTK = {
    closeModal, tp: teleportTo,
    toggleMenu: () => { state.menuHidden = !state.menuHidden; refreshHud(); saveState(); audio.playSfx("sfx_ui_tab"); },
    toggleAudio: () => {
      audio.enabled = !audio.enabled;
      if (!audio.enabled && audio.bgm) audio.bgm.pause();
      else audio.playBgm(curMap().bgm || "bgm_town");
      document.getElementById("btn-audio").textContent = audio.enabled ? "🔊" : "🔇";
      showToast(audio.enabled ? "Audio APK Aktif" : "Audio Dimatikan");
    },
    quickPotion: () => {
      state.hp = Math.min(state.maxHp, state.hp + 8000); state.mp = Math.min(state.maxMp, state.mp + 4000);
      audio.playSfx("sfx_potion_hp"); refreshHud(); saveState(); showToast("Potion digunakan! HP & MP pulih.");
    },
    heal: () => { state.hp = state.maxHp; state.mp = state.maxMp; audio.playSfx("skill_holy_heal_1"); refreshHud(); saveState(); showToast("HP & MP Penuh!"); },
    setFace: (i) => { state.faceIdx = i; refreshHud(); saveState(); PVTK.openModal("char"); },
    setRing: (i) => { state.ringIdx = i; refreshHud(); saveState(); PVTK.openModal("char"); },
    setWing: (id) => { state.wingId = id; refreshHud(); saveState(); PVTK.openModal("char"); },
    setPetSkin: (id) => { state.petSkinId = id; refreshHud(); saveState(); PVTK.openModal("pet"); },
    claimGear: (idx) => {
      const g = dbData.adminGear[idx]; if (!g) return;
      state.bag.push({ id: g.item_id, name: `${g.name} +${g.enhance_lv || 15}`, type: "gear", qty: 1, equipped: true });
      audio.playSfx("sfx_equip"); saveState(); showToast(`Dipakai: ${g.name}`);
    },
    startBattle: () => {
      const mList = dbData.monsters.filter(m => +m.map_id === state.mapId);
      const pick = mList[0] || dbData.monsters[0] || { name: "Penjaga Sun City", hp_max: 2500, atk_max: 120, copper_reward: 1500 };
      battle = { enemy: { name: pick.name, hp: +pick.hp_max || 2500, maxHp: +pick.hp_max || 2500, atk: +pick.atk_max || 120, copper: +pick.copper_reward || 1500 }, logs: [`⚔️ Bertemu ${pick.name}!`], over: false };
      audio.playBgm("bgm_battle_normal");
      renderBattle();
    },
    bAct: (kind) => {
      if (!battle || battle.over) return;
      const en = battle.enemy;
      if (kind === "heal") {
        state.hp = Math.min(state.maxHp, state.hp + 5500); audio.playSfx("skill_holy_heal_1");
        battle.logs.unshift("💚 Pulihkan +5500 HP");
      } else {
        const mult = kind === "atk" ? 1.15 : 2.8;
        const dmg = state.gmOneHit ? en.hp : Math.floor(state.atk * mult);
        en.hp = Math.max(0, en.hp - dmg);
        audio.playSfx(kind === "atk" ? "cmb_hit_normal_1" : "skill_fire_1");
        battle.logs.unshift(`💥 Damage -${dmg} HP ke ${en.name}`);
      }
      if (en.hp <= 0) {
        battle.over = true; state.copper += en.copper; audio.playSfx("cmb_victory"); audio.playBgm(curMap().bgm || "bgm_town");
        battle.logs.unshift(`🏆 MENANG! +${en.copper} Copper`);
        saveState(); refreshHud(); guard.report("battle_win"); return renderBattle();
      }
      const ed = state.gmGod ? 1 : Math.max(10, en.atk);
      state.hp = Math.max(1, state.hp - ed);
      battle.logs.unshift(`👹 ${en.name} membalas -${ed} HP`);
      refreshHud(); renderBattle();
    },
    sendChat: (e) => {
      e.preventDefault();
      const inp = document.getElementById("chat-in"), txt = (inp.value || "").trim();
      if (!txt) return;
      inp.value = "";
      if (txt.startsWith("/tp ")) { const mid = parseInt(txt.split(" ")[1], 10); if (MAPS[mid]) return teleportTo(mid); }
      else if (txt === "/heal") PVTK.heal();
      else addChat(state.name, txt);
      PVTK.openModal("chat");
    },
    openModal: (type, arg, title) => {
      if (type === "char") {
        const faces = Array.from({ length: 9 }, (_, i) => `<div class="skin-cell ${state.faceIdx === i ? "active" : ""}" onclick="PVTK.setFace(${i})"><div style="width:44px;height:44px;margin:0 auto;border-radius:50%;background:url('${BASE}assets/common/115.png');background-size:300% 300%;background-position:${(i%3)*50}% ${Math.floor(i/3)*50}%;image-rendering:pixelated"></div><small>Skin ${i+1}</small></div>`).join("");
        const wings = WINGS.map(w => `<button class="btn ${state.wingId === w.id ? "" : "sec"}" onclick="PVTK.setWing('${w.id}')">${w.name}</button>`).join(" ");
        const gear = dbData.adminGear.slice(0, 12).map((g, i) => `<div class="card"><div class="card-info"><b>${g.name} (+${g.enhance_lv || 15})</b><small>${g.power_summary || "GM Gear"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Pakai</button></div>`).join("");
        openCustom("Karakter, Skin, Sayap & Gear", `<div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>👑 VIP ${state.vip}</span></div><div class="skin-grid">${faces}</div><div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px">${wings}</div>${gear}`);
      } else if (type === "pet") {
        const skins = PET_SKINS.map(p => `<div class="skin-cell ${state.petSkinId === p.id ? "active" : ""}" onclick="PVTK.setPetSkin('${p.id}')"><img src="${BASE}${p.file}"><br><small>${p.name}</small></div>`).join("");
        const psk = dbData.petSkills.map(s => `<div class="card"><div class="card-info"><b>${s.name}</b><small>${s.description || s.category}</small></div></div>`).join("");
        openCustom("Pet & Tunggangan", `<div class="skin-grid">${skins}</div>${psk}`);
      } else if (type === "worldmap") {
        openCustom("Peta Dunia", Object.values(MAPS).map(m => `<div class="card"><div class="card-info"><b>${m.name}</b><small>ID ${m.id} • ${m.cols}×${m.rows}</small></div><button class="btn" onclick="PVTK.tp(${m.id})">Teleport</button></div>`).join(""));
      } else if (type === "near") {
        openCustom("NPC di Sekitar", mapNpcs().map(n => `<div class="card"><div class="card-info"><b>${n.name}</b><small>Koordinat (${n.gx}, ${n.gy})</small></div><button class="btn sec" onclick="PVTK.closeModal()">OK</button></div>`).join("") || "<p>Tidak ada NPC di map ini.</p>");
      } else if (type === "quest") {
        openCustom("Misi (Quest)", (dbData.quests.length ? dbData.quests : [{ title: "Penjaga Sun City", description: "Kalahkan monster sekitar kota", reward_copper: 25000 }]).map(q => `<div class="card"><div class="card-info"><b>${q.title}</b><small>${q.description || ""}</small></div><b>+${q.reward_copper || 0}🪙</b></div>`).join(""));
      } else if (type === "event") {
        const ev = dbData.events.map(e => `<div class="card"><div class="card-info"><b>${e.title}</b><small>Boss: ${e.boss_name} Lv.${e.boss_level} • Map ${e.map_id}</small></div><button class="btn" onclick="PVTK.tp(${e.map_id},${e.npc_gx||14},${e.npc_gy||14})">Masuk</button></div>`).join("");
        const dl = dbData.daily.map(d => `<div class="card"><div class="card-info"><b>Hari ${d.day_num}: ${d.title}</b><small>${d.bonus_desc || ""}</small></div><b>+${d.copper}🪙</b></div>`).join("");
        openCustom("Realm Events & Daily", ev + dl);
      } else if (type === "bag") {
        openCustom("Tas & Equipment", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>` + state.bag.map(it => `<div class="card"><div class="card-info"><b>${it.name} ${it.equipped ? "[DIPAKAI]" : ""}</b><small>Qty: ${it.qty}</small></div></div>`).join(""));
      } else if (type === "shop") {
        openCustom(title || "Toko Item", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>` + (dbData.adminGear.length ? dbData.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name}</b><small>${g.power_summary || "Item PVTK"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Ambil</button></div>`).join("") : "<p>Katalog kosong.</p>"));
      } else if (type === "skills") {
        openCustom(title || "Skill Master", dbData.skills.map(s => `<div class="card"><div class="card-info"><b>${s.name} (MP ${s.use_mp})</b><small>${s.description || s.category}</small></div></div>`).join(""));
      } else if (type === "mail") {
        openCustom("Mail Inbox", state.mails.map(m => `<div class="card"><div class="card-info"><b>${m.title}</b><small>${m.body}</small></div><b>${m.claimed ? "DIKLAIM" : "BARU"}</b></div>`).join(""));
      } else if (type === "social") {
        openCustom("Social & Guild", `<div class="card"><div class="card-info"><b>Guild: GiiNG Empire</b><small>Mode Tahap 2 Multiplayer WebSocket siap diaktifkan.</small></div></div>`);
      } else if (type === "system") {
        const c = dbData.manifest ? dbData.manifest.counts : {};
        openCustom("System & Aset Explorer", `<div class="card"><div class="card-info"><b>Status Aset APK</b><small>Tiles: ${c.tiles_png || 0} | UI: ${c.common_png || 0} | Sprite: ${(c.ani_png||0)+(c.ani_packs_png||0)} | Audio: ${c.audio_ogg || 0}</small></div></div><div class="card"><div class="card-info"><b>Katalog Lengkap</b><small>Buka galeri seluruh aset hasil ekstrak.</small></div><a class="btn" href="${BASE}preview_all.html" target="_blank">Buka</a></div><div class="card"><div class="card-info"><b>Security AI Localhost</b><small>${guard.active ? "✅ Aktif di 127.0.0.1:8787 (HMAC Valid)" : "ℹ️ Jalankan security_ai_guard.py di Termux untuk mode lokal"}</small></div></div>`);
      } else if (type === "chat") {
        openCustom("Chat & GM Command", `<div style="background:rgba(0,0,0,.45);padding:8px;border-radius:8px;height:150px;overflow-y:auto;margin-bottom:8px">${state.chat.slice(-15).map(c => `<div><b style="color:var(--gold)">${c.from}:</b> ${c.text}</div>`).join("")}</div><form class="chat-form" onsubmit="PVTK.sendChat(event)"><input id="chat-in" placeholder="/tp 500, /heal, atau ketik pesan..."><button class="btn" type="submit">Kirim</button></form>`);
      } else {
        openCustom("MOD / GM Panel", `<div class="stat-bar"><span>👑 ${state.name}</span><span>Guard: ${guard.active ? "AI-LOCAL" : "EDGE"}</span></div><div class="card"><div class="card-info"><b>GM One-Hit</b><small>1 serangan kalahkan boss.</small></div><button class="btn" onclick="PVTK.toggleOH()">${state.gmOneHit ? "AKTIF" : "MATI"}</button></div><div class="card"><div class="card-info"><b>Ganti Bingkai Avatar</b><small>Pilih 3 bingkai asli common/216.png.</small></div><button class="btn sec" onclick="PVTK.setRing((${state.ringIdx}+1)%3)">Ganti</button></div>`);
      }
    },
    toggleOH: () => { state.gmOneHit = !state.gmOneHit; saveState(); PVTK.openModal("gm"); },
  };

  loadSave();
  loadAllData();
  guard.init();
  refreshHud();
  addChat("[SYSTEM]", "PVTK Web v2 siap! Klik Char untuk ganti Skin/Sayap, klik 🔊 untuk BGM APK.");
  requestAnimationFrame(loop);
})();
