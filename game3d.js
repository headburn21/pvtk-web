/* PVTK Web 3D Edition v7 — Exact 24 NPC Sync (ID/Pos/APK Art) + Live 3D Field/Boss/Quest Spawner & Turn-Based Battle 3D */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const SAVE_KEY = "pvtk_web_3d_save_v8";
  const OLD_SAVE_KEY = "pvtk_web_3d_save_v7";
  const IS_LOCAL = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  const root = document.getElementById("pvtk-app");
  if (!root || !window.THREE) return;

  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>

    <div class="hud-top overworld-only">
      <div class="hud-left-pack">
        <div class="status-row">
          <div class="avatar-wrap" onclick="PVTK.openModal('char')" title="Karakter 3D, Role & Gear">
            <div class="avatar-ring" id="hud-ring"></div>
            <div class="avatar-face" id="hud-face"></div>
            <span class="vip-pill" id="hud-vip">V10</span>
            <span class="lv-pill" id="hud-lv">99</span>
          </div>
          <div class="bar-stack">
            <div class="apk-bar"><div class="apk-fill hp" id="bar-hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" id="bar-mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" id="bar-exp" style="width:85%"></div></div>
          </div>
          <div class="pet-slot" onclick="PVTK.openModal('pet')" title="Pet 3D Aktif">
            <span id="hud-pet-ic">🐉</span>
            <span class="pet-lv" id="hud-pet-lv">99</span>
          </div>
          <div class="bar-stack pet-bars">
            <div class="apk-bar"><div class="apk-fill hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" style="width:72%"></div></div>
          </div>
        </div>
        <div class="cp-row">
          <canvas id="hud-cp-cv" width="136" height="20"></canvas>
          <span class="ver-badge">v8 3D</span>
          <span class="sec-badge" id="sec-badge">EDGE</span>
        </div>
      </div>

      <div class="minimap-wrap">
        <div class="minimap-box" onclick="PVTK.openModal('worldmap')">
          <canvas id="pvtk-minimap" width="84" height="80"></canvas>
          <div class="coord-tag" id="hud-coord">15 16</div>
        </div>
        <div class="map-title" id="hud-map">Sun City (Home)</div>
        <div class="zone-pill" id="hud-zone">🛡️ ZONA AMAN KOTA</div>
      </div>
    </div>

    <div class="side-left overworld-only">
      <button class="apk-fab" title="Event & Daily" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="11"></canvas></button>
      <button class="apk-fab" id="btn-audio" title="Audio APK (.ogg)" onclick="PVTK.toggleAudio()">🔊</button>
    </div>
    <div class="side-right overworld-only">
      <button class="apk-fab" title="Toko & Gear" onclick="PVTK.openModal('shop',1)"><canvas class="ic-cv" data-atlas="206" data-fid="18"></canvas></button>
      <button class="apk-fab modbtn" title="MOD / GM Panel" onclick="PVTK.openModal('gm')">MOD</button>
      <button class="apk-fab" title="Cari Musuh di Map" onclick="PVTK.quickEngage()"><canvas class="ic-cv" data-atlas="206" data-fid="8"></canvas></button>
    </div>

    <div class="cam-bar overworld-only" title="Kontrol Kamera 3D">
      <button class="cam-btn" onclick="PVTK.rotCam(-0.45)">↺</button>
      <button class="cam-btn" onclick="PVTK.rotCam(0.45)">↻</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(-2.2)">+</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(2.2)">−</button>
    </div>

    <div class="chat-ticker overworld-only" id="chat-ticker"></div>
    <div id="lvlup-banner"></div>
    <div class="toast" id="toast"></div>

    <div class="hud-bottom overworld-only">
      <div class="hud-row" id="hud-row-top">
        <button class="abtn" onclick="PVTK.openModal('worldmap')"><canvas class="ic-cv" data-atlas="206" data-fid="31"></canvas><span class="lbl">Map</span></button>
        <button class="abtn" onclick="PVTK.openModal('social')"><canvas class="ic-cv" data-atlas="206" data-fid="28"></canvas><span class="lbl">Social</span></button>
        <button class="abtn" onclick="PVTK.quickPotion()"><canvas class="ic-cv" data-atlas="206" data-fid="27"></canvas><span class="lbl">Potion</span></button>
        <button class="abtn" onclick="PVTK.openModal('system')"><canvas class="ic-cv" data-atlas="206" data-fid="4"></canvas><span class="lbl">System</span></button>
        <button class="abtn" onclick="PVTK.openModal('pet')"><canvas class="ic-cv" data-atlas="206" data-fid="7"></canvas><span class="lbl">Pet</span></button>
        <button class="abtn" onclick="PVTK.openModal('mail')"><canvas class="ic-cv" data-atlas="206" data-fid="6"></canvas><span class="lbl">Mail</span></button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><canvas class="ic-cv" data-atlas="206" data-fid="15"></canvas><span class="lbl">Hide</span></button>
      </div>
      <div class="hud-row" id="hud-row-bot">
        <button class="abtn" onclick="PVTK.openModal('chat')"><canvas class="ic-cv" data-atlas="206" data-fid="17" data-full="1"></canvas><span class="lbl">Chat</span></button>
        <button class="abtn" onclick="PVTK.openModal('quest')"><canvas class="ic-cv" data-atlas="206" data-fid="0"></canvas><span class="lbl">Quest</span></button>
        <button class="abtn" onclick="PVTK.openModal('bag')"><canvas class="ic-cv" data-atlas="206" data-fid="1"></canvas><span class="lbl">Item</span></button>
        <button class="abtn" onclick="PVTK.openModal('char')"><canvas class="ic-cv" data-atlas="206" data-fid="2"></canvas><span class="lbl">Char</span></button>
        <button class="abtn" onclick="PVTK.openModal('near')"><canvas class="ic-cv" data-atlas="206" data-fid="3"></canvas><span class="lbl">Near</span></button>
        <button class="abtn" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="10"></canvas><span class="lbl">Realm</span></button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><canvas class="ic-cv" data-atlas="206" data-fid="14"></canvas><span class="lbl" id="hide-tx">Hide</span></button>
      </div>
    </div>

    <div id="battle-ui">
      <div class="b-top">
        <div class="b-unit">
          <b id="bu-pname">[GM]giing Lv.99</b>
          <div class="apk-bar"><div class="apk-fill hp" id="bu-php" style="width:100%"></div></div>
          <div class="apk-bar" style="margin-top:2px"><div class="apk-fill mp" id="bu-pmp" style="width:100%"></div></div>
          <small id="bu-ptxt">25000 / 25000</small>
        </div>
        <div class="b-turn-pill player" id="b-turn-pill">GILIRAN<br>KAMU</div>
        <div class="b-unit enemy">
          <b id="bu-ename">Monster 3D</b>
          <div class="apk-bar"><div class="apk-fill hp" id="bu-ehp" style="width:100%"></div></div>
          <small id="bu-etxt">10000 / 10000</small>
        </div>
      </div>

      <div class="b-bottom">
        <div class="b-ticker" id="b-ticker">⚔️ Pertarungan 3D dimulai! Pilih seranganmu.</div>
        <div class="b-cmd-grid" id="b-cmds">
          <button class="b-btn atk" onclick="PVTK.bAction('atk')">⚔️ Tebas<small>Terjang 3D</small></button>
          <button class="b-btn fire" onclick="PVTK.bAction('fire')">🔥 Api Naga<small>MP 40 • 2.6x</small></button>
          <button class="b-btn" onclick="PVTK.bAction('bolt')">⚡ Petir<small>MP 55 • 3.2x</small></button>
          <button class="b-btn ult" onclick="PVTK.bAction('meteor')">☄️ Meteor<small>MP 85 • 4.5x</small></button>
          <button class="b-btn heal" onclick="PVTK.bAction('heal')">💚 Heal<small>+8000 HP</small></button>
          <button class="b-btn" onclick="PVTK.bAction('flee')">🏃 Kabur<small>Ke Map</small></button>
        </div>
        <div id="b-loot-bar"></div>
      </div>
    </div>

    <div class="modal-bg" id="modal-bg" onclick="if(event.target===this)PVTK.closeModal()">
      <div class="modal">
        <div class="modal-hd"><h3 id="modal-title">Menu</h3><button class="btn-x" onclick="PVTK.closeModal()">✕</button></div>
        <div class="modal-bd" id="modal-body"></div>
      </div>
    </div>
  `;

  document.getElementById("hud-ring").style.backgroundImage = `url("${BASE}assets/common/216.png")`;
  document.getElementById("hud-face").style.backgroundImage = `url("${BASE}assets/common/115.png")`;
  document.querySelectorAll(".apk-fill").forEach(el => { el.style.backgroundImage = `url("${BASE}assets/common/505.png")`; });

  const HERO_ROLES = {
    dragon_knight: {
      name: "Pendekar Naga (Default)", desc: "Armor Merah-Emas, Rambut Runcing PVTK & Pedang Naga",
      armor: 0xa8202c, trim: 0xffcf45, legs: 0x261d24, cape: 0x7d101c, hair: 0xc2431d, hairStyle: "spiky",
      weapon: "dragon_blade", weaponColor: 0x5ceeff, weaponGlow: 0x1680c4,
    },
    arcane_mage: {
      name: "Penyihir Astral", desc: "Jubah Ungu-Sian, Topi Sihir & Tongkat Kristal",
      armor: 0x452278, trim: 0x52f2ff, legs: 0x1b1236, cape: 0x29114f, hair: 0x7a9cff, hairStyle: "long",
      hat: "wizard", hatColor: 0x351661, weapon: "staff", weaponColor: 0x52f2ff, weaponGlow: 0x2299cc, robe: true,
    },
    shadow_blade: {
      name: "Pembunuh Bayangan", desc: "Armor Gelap-Zamrud, Tudung & Bilah Ganda",
      armor: 0x1c2536, trim: 0x3be898, legs: 0x10151f, cape: 0x132b24, hair: 0x1c1f26, hairStyle: "spiky",
      hat: "hood", weapon: "twin_blade", weaponColor: 0x4affb8, weaponGlow: 0x0f8a58,
    },
    holy_paladin: {
      name: "Kesatria Suci", desc: "Zirah Perak-Emas, Helm Jambul, Pedang & Perisai Suci",
      armor: 0xd4dbe8, trim: 0xffc83d, legs: 0x3a4663, cape: 0x224c9e, hair: 0xe6c365, hairStyle: "spiky",
      hat: "helm", weapon: "dragon_blade", weaponColor: 0xffe678, weaponGlow: 0xb87400, shield: true,
    },
  };

  // Konfigurasi Zona Map: Kota = Safe Zone (tanpa musuh liar), Desa & Altar = Combat/Boss Zone
  const MAPS = {
    1000: {
      id: 1000, name: "Sun City (Home)", bgm: "bgm_town", cols: 30, rows: 30, spawn: [15, 16],
      safeZone: true, zoneType: "safe", zoneLabel: "🛡️ ZONA AMAN KOTA",
      sky: 0x6ea9e6, fog: 0x8dbce6, sun: 0xfff0cc, amb: 0x8295b5, theme: "city",
      tilesets: [[497, 2, 1], [496, 2, 1], [162, 2, 2], [444, 2, 2]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 3 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 0 : ((r >= 13 && r <= 17) || (c >= 13 && c <= 17)) ? 1 : 2,
      props: [[11,10],[19,10],[11,20],[19,20],[12,6],[18,6],[12,24],[18,24]],
      mobSpawns: [],
    },
    3000: {
      id: 3000, name: "Moon City (Home)", bgm: "bgm_snow", cols: 30, rows: 30, spawn: [15, 16],
      safeZone: true, zoneType: "safe", zoneLabel: "🛡️ ZONA AMAN KOTA",
      sky: 0x13203b, fog: 0x1b2d52, sun: 0xb8d8ff, amb: 0x5c77ab, theme: "moon",
      tilesets: [[691, 2, 2], [928, 2, 1], [709, 2, 1]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 2 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 1 : 0,
      props: [[11,10],[19,10],[11,20],[19,20]],
      mobSpawns: [],
    },
    1: {
      id: 1, name: "East Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [12, 12],
      safeZone: false, zoneType: "field", zoneLabel: "⚔️ ZONA BERBURU TIMUR",
      sky: 0x76b8ea, fog: 0x99cae8, sun: 0xfff4d6, amb: 0x85a38d, theme: "forest",
      tilesets: [[444, 2, 2], [803, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[9,9],[15,9]],
      mobSpawns: [[5, 6], [18, 6], [5, 18], [18, 18], [12, 19]],
      fallbackMobs: [
        { name: "Slime Hutan Timur", level: 5, hp_max: 4800, atk_max: 160, copper_reward: 1200, exp_reward: 650 },
        { name: "Serigala Hutan", level: 9, hp_max: 7200, atk_max: 240, copper_reward: 1850, exp_reward: 950 },
        { name: "Pengintai Bandit", level: 12, hp_max: 9500, atk_max: 310, copper_reward: 2400, exp_reward: 1300 },
      ],
    },
    2: {
      id: 2, name: "West Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [12, 12],
      safeZone: false, zoneType: "field", zoneLabel: "⚔️ ZONA BERBURU BARAT",
      sky: 0xd49d6a, fog: 0xc28f63, sun: 0xffd5a6, amb: 0x947b60, theme: "desert",
      tilesets: [[997, 2, 2], [996, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[9,9],[15,9]],
      mobSpawns: [[5, 6], [18, 6], [5, 18], [18, 18], [12, 19]],
      fallbackMobs: [
        { name: "Prajurit Tengkorak", level: 14, hp_max: 11000, atk_max: 340, copper_reward: 2800, exp_reward: 1500 },
        { name: "Serigala Gurun", level: 16, hp_max: 13500, atk_max: 390, copper_reward: 3300, exp_reward: 1850 },
        { name: "Bandit Pasir", level: 18, hp_max: 15500, atk_max: 440, copper_reward: 3900, exp_reward: 2100 },
      ],
    },
    500: {
      id: 500, name: "Dragon Altar (Boss Raid)", bgm: "bgm_dungeon", cols: 28, rows: 28, spawn: [14, 20],
      safeZone: false, zoneType: "boss", zoneLabel: "🔥 ZONA WORLD BOSS",
      sky: 0x2b0a0a, fog: 0x45120d, sun: 0xff7742, amb: 0x853b2e, theme: "lava",
      tilesets: [[106, 3, 3], [1146, 3, 3]],
      gridFn: (r, c, cols, rows) => (r >= 6 && r <= rows - 7 && c >= 6 && c <= cols - 7) ? 0 : 1,
      props: [[8,8],[20,8],[8,20],[20,20]],
      mobSpawns: [[14, 14, true], [10, 14, false], [18, 14, false], [14, 11, false]],
      fallbackMobs: [
        { name: "[WORLD BOSS] Naga Api Kuno", level: 80, hp_max: 55000, atk_max: 680, copper_reward: 35000, exp_reward: 12000, boss: true },
        { name: "Penjaga Altar Naga", level: 45, hp_max: 24000, atk_max: 480, copper_reward: 7500, exp_reward: 3500 },
      ],
    },
  };

  // Daftar Quest Berjalan (termasuk Quest Kota yang memunculkan Musuh Quest khusus di Safe Zone!)
  const DEFAULT_QUESTS = [
    { id: "q_east", mapId: 1, title: "Pemburu Desa Timur", desc: "Kalahkan 2 monster liar yang berkeliaran di East Starter Village.", need: 2, prog: 0, active: true, claimed: false, rewardCopper: 25000, rewardExp: 2000, cityQuest: false },
    { id: "q_west", mapId: 2, title: "Penjaga Gurun Barat", desc: "Kalahkan 2 monster liar di West Starter Village.", need: 2, prog: 0, active: true, claimed: false, rewardCopper: 35000, rewardExp: 3000, cityQuest: false },
    { id: "q_boss", mapId: 500, title: "Tantangan Naga Kuno", desc: "Kalahkan World Boss Naga Api Kuno di Dragon Altar.", need: 1, prog: 0, active: true, claimed: false, rewardCopper: 150000, rewardExp: 15000, cityQuest: false },
    {
      id: "q_city_sun", mapId: 1000, title: "[Quest Kota] Penyusup Sun City",
      desc: "Aktifkan quest ini untuk memunculkan 2 Pengintai Gelap [QUEST] di pinggir selatan Sun City!",
      need: 2, prog: 0, active: false, claimed: false, rewardCopper: 45000, rewardExp: 4000, cityQuest: true,
      questMob: { name: "[QUEST] Pengintai Gelap", level: 25, hp_max: 14000, atk_max: 320, copper_reward: 4200, exp_reward: 2200 },
      spawnPoints: [[11, 23], [19, 23]],
    },
    {
      id: "q_city_moon", mapId: 3000, title: "[Quest Kota] Bayangan Moon City",
      desc: "Aktifkan quest ini untuk memunculkan 2 Serigala Bayangan [QUEST] di pinggir Moon City!",
      need: 2, prog: 0, active: false, claimed: false, rewardCopper: 55000, rewardExp: 4500, cityQuest: true,
      questMob: { name: "[QUEST] Serigala Bayangan", level: 30, hp_max: 16500, atk_max: 360, copper_reward: 4800, exp_reward: 2500 },
      spawnPoints: [[11, 22], [19, 22]],
    },
  ];

  const WINGS = [
    { id: "red", name: "Sayap Naga Merah", file: "assets/ani/14169.png" },
    { id: "ice", name: "Sayap Es Astral", file: "assets/ani/18117.png" },
    { id: "gold", name: "Sayap Emas VIP", file: "assets/ani/18123.png" },
    { id: "none", name: "Tanpa Sayap", file: "" },
  ];

  const PET_3D_LIST = [
    { id: "dragon", name: "Celestial Dragon 3D", ic: "🐉", desc: "Naga Emas 3D mulus bersayap" },
    { id: "fox", name: "Golden Fox 3D", ic: "🦊", desc: "Rubah Ekor Api 3D halus" },
    { id: "wolf", name: "Frost Wolf 3D", ic: "🐺", desc: "Serigala Es 3D berzirah" },
    { id: "cloud", name: "Nimbus Cloud 3D", ic: "☁️", desc: "Awan Terbang 3D bercahaya" },
  ];

  const audio = {
    enabled: true, bgm: null, curBgm: "",
    playSfx(n) { if (!this.enabled) return; try { const a = new Audio(`${BASE}assets/audio/${n}.ogg`); a.volume = 0.55; a.play().catch(() => {}); } catch {} },
    playBgm(n) {
      if (!this.enabled || this.curBgm === n) return;
      try {
        if (this.bgm) this.bgm.pause();
        this.bgm = new Audio(`${BASE}assets/audio/${n}.ogg`);
        this.bgm.loop = true; this.bgm.volume = 0.25;
        this.bgm.play().then(() => { this.curBgm = n; }).catch(() => {});
      } catch {}
    },
  };

  const guard = {
    token: "", active: false,
    async init() {
      const badge = document.getElementById("sec-badge");
      if (!IS_LOCAL) { try { const r = await fetch(`${BASE}api/session`); if (r.ok) badge.textContent = "CF-SEC"; } catch {} return; }
      try {
        const r = await fetch("/api/guard/handshake");
        if (r.ok) { const d = await r.json(); this.token = d.token || ""; this.active = !!this.token; badge.textContent = "AI-GUARD"; badge.style.borderColor = "#1cfffc"; badge.style.color = "#1cfffc"; }
      } catch {}
    },
    report(type) {
      if (!this.active || !this.token) return;
      fetch("/api/guard/event", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Guard-Token": this.token },
        body: JSON.stringify({ type, player: state.name, gx: Math.round(state.gx), gy: Math.round(state.gy), hp: state.hp, atk: state.atk, level: state.level, vip: state.vip, copper: state.copper, gm_verified: state.name.includes("[GM]") }),
      }).catch(() => {});
    },
  };

  let db = { npcs: [], monsters: [], skills: [], petSkills: [], adminGear: [], events: [], daily: [], dropTable: [], expCurve: [], props: null, registry: null };

  let state = {
    name: "[GM]giing", level: 99, vip: 10, faceIdx: 0, ringIdx: 0,
    heroRole: "dragon_knight", wingId: "red", pet3dId: "dragon", spreadNpc: true, menuHidden: false,
    hp: 25000, maxHp: 25000, mp: 12000, maxMp: 12000,
    exp: 8500, maxExp: 10000, atk: 2450, def: 1650, cp: 999999,
    str: 500, con: 500, agi: 500, ilt: 300, wis: 300, attrPts: 50, skillPts: 10, savedChests: [],
    copper: 9999999, gold: 99999,
    mapId: 1000, gx: 15, gy: 16,
    gmGod: false, gmOneHit: false,
    pet: { name: "[GM] Celestial Dragon", lv: 99, bonusAtk: 950, x: 13.8, z: 16.5 },
    bag: [
      { id: 10001, name: "Super HP Potion (+8000)", type: "potion", qty: 30, healHp: 8000 },
      { id: 20001, name: "[GM] Pedang Naga +15", type: "weapon", qty: 1, equipped: true },
    ],
    quests: JSON.parse(JSON.stringify(DEFAULT_QUESTS)),
    mails: [{ id: 1, title: "Hadiah Pendiri GiiNG", body: "500.000 Copper + 10.000 Daun Emas.", copper: 500000, gold: 10000, claimed: false }],
    chat: [{ from: "[SYSTEM]", text: "PVTK 3D v7 aktif! Kota = Zona Aman (kecuali Quest berjalan), Desa & Altar = Musuh 3D spawn di map." }],
  };

  const imgCache = {};
  function getImg(rel) {
    if (!rel) return null;
    if (!imgCache[rel]) { const im = new Image(); im.crossOrigin = "anonymous"; im.src = `${BASE}${rel}`; imgCache[rel] = im; }
    return imgCache[rel];
  }
  async function fetchJson(rel) {
    try { const r = await fetch(`${BASE}${rel}`); return r.ok ? await r.json() : null; } catch { return null; }
  }

  // ==================== THREE.JS ANTI-ALIASED PBR RENDERER ====================
  const canvas = document.getElementById("pvtk-game");
  const mmCtx = document.getElementById("pvtk-minimap").getContext("2d");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.4, 340);

  const hemiLight = new THREE.HemisphereLight(0xcbe4ff, 0x453b32, 0.72);
  scene.add(hemiLight);
  const sunLight = new THREE.DirectionalLight(0xfff2d6, 1.15);
  sunLight.position.set(24, 36, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.left = -26; sunLight.shadow.camera.right = 26;
  sunLight.shadow.camera.top = 26; sunLight.shadow.camera.bottom = -26;
  scene.add(sunLight);
  const rimLight = new THREE.DirectionalLight(0x8cc8ff, 0.42);
  rimLight.position.set(-18, 16, -22);
  scene.add(rimLight);
  const battleFlashLight = new THREE.PointLight(0xffaa44, 0, 22);
  battleFlashLight.position.set(200, 5, 200);
  scene.add(battleFlashLight);

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);
  const mobGroup = new THREE.Group();
  scene.add(mobGroup);
  const lootGroup = new THREE.Group();
  scene.add(lootGroup);
  const battleGroup = new THREE.Group();
  battleGroup.position.set(200, 0, 200);
  scene.add(battleGroup);
  const vfxGroup = new THREE.Group();
  scene.add(vfxGroup);

  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin("anonymous");
  const maxAniso = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4;
  function loadTex(rel, smooth = true) {
    const t = texLoader.load(`${BASE}${rel}`);
    t.encoding = THREE.sRGBEncoding;
    if (smooth) { t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = Math.min(8, maxAniso); }
    else { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; }
    return t;
  }

  function makeLabelSprite(text, color = "#4affff", bg = false) {
    const cv = document.createElement("canvas"); cv.width = 340; cv.height = 56;
    const c = cv.getContext("2d");
    if (bg) {
      c.fillStyle = "rgba(8,12,22,.74)";
      c.beginPath(); c.roundRect(12, 8, 316, 38, 10); c.fill();
      c.strokeStyle = "rgba(212,167,74,.55)"; c.lineWidth = 2; c.stroke();
    }
    c.font = "bold 21px system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.lineWidth = 6; c.strokeStyle = "#000"; c.strokeText(text, 170, 27);
    c.fillStyle = color; c.fillText(text, 170, 27);
    const tex = new THREE.CanvasTexture(cv); tex.minFilter = THREE.LinearFilter;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(3.4, 0.56, 1);
    return sp;
  }

  // Dual-Color SpriteCook Sampler: ambil warna baju & warna aksen langsung dari gambar APK
  function spriteCookDualTint(artPath, armorMat, trimMat) {
    if (!artPath) return;
    const im = getImg(artPath);
    const apply = () => {
      try {
        const cv = document.createElement("canvas"); cv.width = 40; cv.height = 40;
        const c = cv.getContext("2d"); c.drawImage(im, 0, 0, 40, 40);
        const d = c.getImageData(0, 0, 40, 40).data;
        const bins = {};
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 180) continue;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          if (mx - mn < 25 || mx < 45 || mx > 245) continue;
          const key = `${r >> 5},${g >> 5},${b >> 5}`;
          if (!bins[key]) bins[key] = { r: 0, g: 0, b: 0, n: 0 };
          bins[key].r += r; bins[key].g += g; bins[key].b += b; bins[key].n++;
        }
        const sorted = Object.values(bins).sort((a, b) => b.n - a.n);
        if (sorted[0]) {
          const p1 = sorted[0];
          armorMat.color.lerp(new THREE.Color(p1.r / p1.n / 255, p1.g / p1.n / 255, p1.b / p1.n / 255), 0.52);
        }
        if (sorted[1]) {
          const p2 = sorted[1];
          trimMat.color.lerp(new THREE.Color(p2.r / p2.n / 255, p2.g / p2.n / 255, p2.b / p2.n / 255), 0.42);
        }
      } catch {}
    };
    if (im.complete && im.naturalWidth > 0) apply();
    else im.addEventListener("load", apply);
  }

  // ==================== SMOOTH 3D CHARACTER, PET & MONSTER BUILDERS ====================
  function buildSmoothCharacter3D(opts = {}) {
    const rootG = new THREE.Group();
    const bodyPivot = new THREE.Group(); rootG.add(bodyPivot);
    const scale = opts.scale || 1.0;
    const armorMat = new THREE.MeshStandardMaterial({ color: opts.armor || 0xa8202c, metalness: 0.35, roughness: 0.38 });
    const trimMat = new THREE.MeshStandardMaterial({ color: opts.trim || 0xffcf45, metalness: 0.72, roughness: 0.24 });
    const legMat = new THREE.MeshStandardMaterial({ color: opts.legs || 0x222638, roughness: 0.55 });
    const skinMat = new THREE.MeshStandardMaterial({ color: opts.skin || 0xffd7b3, roughness: 0.52 });
    const hairMat = new THREE.MeshStandardMaterial({ color: opts.hair || 0xc2431d, roughness: 0.62 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x3b281c, roughness: 0.55 });

    const leftLeg = new THREE.Group(); leftLeg.position.set(-0.14, 0.54, 0);
    const lLegM = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.28, 8, 14), legMat); lLegM.position.y = -0.22; lLegM.castShadow = true;
    const lBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.12, 0.2, 14), bootMat); lBoot.position.set(0, -0.44, 0.03); lBoot.castShadow = true;
    leftLeg.add(lLegM, lBoot);

    const rightLeg = new THREE.Group(); rightLeg.position.set(0.14, 0.54, 0);
    const rLegM = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.28, 8, 14), legMat); rLegM.position.y = -0.22; rLegM.castShadow = true;
    rightLeg.add(rLegM, lBoot.clone());
    bodyPivot.add(leftLeg, rightLeg);

    const upperBody = new THREE.Group(); upperBody.position.set(0, 0.54, 0); bodyPivot.add(upperBody);

    if (opts.robe) {
      const pts = [new THREE.Vector2(0.38, -0.45), new THREE.Vector2(0.31, -0.1), new THREE.Vector2(0.24, 0.16), new THREE.Vector2(0.3, 0.52), new THREE.Vector2(0.16, 0.62)];
      const robe = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), armorMat); robe.castShadow = true; upperBody.add(robe);
    } else {
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.21, 0.62, 18), armorMat);
      torso.scale.set(1.08, 1, 0.78); torso.position.y = 0.34; torso.castShadow = true;
      const chestGuard = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), trimMat);
      chestGuard.scale.set(1.12, 0.75, 0.85); chestGuard.position.set(0, 0.43, 0.02);
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.32, 0.24, 16), armorMat); skirt.position.y = 0.02;
      upperBody.add(torso, chestGuard, skirt);
    }
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.045, 10, 22), trimMat); belt.rotation.x = Math.PI / 2; belt.position.y = 0.11;
    const buckle = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), trimMat); buckle.position.set(0, 0.11, 0.22);
    const pL = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), trimMat); pL.position.set(-0.34, 0.58, 0); pL.scale.set(1.05, 0.75, 1.05); pL.castShadow = true;
    const pR = pL.clone(); pR.position.x = 0.34;
    upperBody.add(belt, buckle, pL, pR);

    const headGrp = new THREE.Group(); headGrp.position.set(0, 0.88, 0); upperBody.add(headGrp);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.16, 12), skinMat); neck.position.y = -0.18;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.255, 20, 18), skinMat); head.scale.set(0.96, 1.02, 0.96); head.castShadow = true;
    const eyeW = new THREE.MeshBasicMaterial({ color: 0xffffff }), eyeP = new THREE.MeshBasicMaterial({ color: 0x161a26 });
    const eyeWL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), eyeW); eyeWL.position.set(-0.085, 0.01, 0.215); eyeWL.scale.set(1, 1.15, 0.5);
    const eyeWR = eyeWL.clone(); eyeWR.position.x = 0.085;
    const pupilL = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), eyeP); pupilL.position.set(-0.082, 0.01, 0.236);
    const pupilR = pupilL.clone(); pupilR.position.x = 0.082;
    headGrp.add(neck, head, eyeWL, eyeWR, pupilL, pupilR);

    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.272, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
    hairCap.position.set(0, 0.02, -0.02); hairCap.castShadow = true; headGrp.add(hairCap);
    const spikes = opts.hairStyle === "spiky"
      ? [[-0.14, 0.22, 0.12, 0.35, 0.3], [0, 0.26, 0.15, 0.45, 0], [0.14, 0.22, 0.12, 0.35, -0.3], [-0.2, 0.12, -0.1, -0.4, 0.5], [0.2, 0.12, -0.1, -0.4, -0.5], [0, 0.2, -0.18, -0.65, 0]]
      : [[-0.1, 0.18, 0.14, 0.3, 0.2], [0.1, 0.18, 0.14, 0.3, -0.2]];
    spikes.forEach(([sx, sy, sz, rx, rz]) => {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.26, 10), hairMat); sp.position.set(sx, sy, sz); sp.rotation.set(rx, 0, rz); headGrp.add(sp);
    });

    if (opts.hat === "crown") {
      const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.16, 12), trimMat); cr.position.set(0, 0.31, 0);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: 0xff3b52 })); gem.position.set(0, 0.32, 0.16);
      headGrp.add(cr, gem);
    } else if (opts.hat === "straw") {
      const st = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.24, 22), new THREE.MeshStandardMaterial({ color: 0xdcb86a, roughness: 0.72 })); st.position.set(0, 0.28, 0); headGrp.add(st);
    } else if (opts.hat === "helm") {
      const hm = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), trimMat); hm.position.y = 0.04;
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.36, 10), new THREE.MeshStandardMaterial({ color: 0xd92638 })); plume.position.set(0, 0.34, -0.05); plume.rotation.x = -0.35;
      headGrp.add(hm, plume);
    } else if (opts.hat === "wizard") {
      const wMat = new THREE.MeshStandardMaterial({ color: opts.hatColor || 0x451b6b, roughness: 0.5 });
      const brim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.075, 10, 24), wMat); brim.rotation.x = Math.PI / 2; brim.position.y = 0.22;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 16), wMat); cone.position.set(0, 0.5, -0.04); cone.rotation.x = -0.18;
      headGrp.add(brim, cone);
    } else if (opts.hat === "hood") {
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.295, 18, 14), armorMat); hd.position.set(0, 0.03, -0.04); headGrp.add(hd);
    }
    if (opts.beard) {
      const bd = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 12), new THREE.MeshStandardMaterial({ color: 0xf2f5fa, roughness: 0.7 }));
      bd.rotation.x = Math.PI; bd.position.set(0, -0.22, 0.16); headGrp.add(bd);
    }

    let capeMesh = null;
    if (opts.cape) {
      const capePivot = new THREE.Group(); capePivot.position.set(0, 0.58, -0.19);
      const cp = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.92, 14, 1, true, Math.PI * 0.68, Math.PI * 0.64), new THREE.MeshStandardMaterial({ color: opts.cape, side: THREE.DoubleSide, roughness: 0.65 }));
      cp.position.y = -0.46; capePivot.add(cp); upperBody.add(capePivot); capeMesh = capePivot;
    }
    if (opts.backpack) {
      const bp = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.22, 8, 12), new THREE.MeshStandardMaterial({ color: 0x7d4f25, roughness: 0.7 }));
      bp.position.set(0, 0.38, -0.26); bp.castShadow = true; upperBody.add(bp);
    }

    const leftArm = new THREE.Group(); leftArm.position.set(-0.34, 0.56, 0);
    const lArmM = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.32, 8, 12), armorMat); lArmM.position.y = -0.2; lArmM.castShadow = true;
    const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), skinMat); lHand.position.y = -0.42;
    leftArm.add(lArmM, lHand);

    const rightArm = new THREE.Group(); rightArm.position.set(0.34, 0.56, 0);
    const rArmM = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.32, 8, 12), armorMat); rArmM.position.y = -0.2; rArmM.castShadow = true;
    const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), skinMat); rHand.position.y = -0.42;
    rightArm.add(rArmM, rHand);
    upperBody.add(leftArm, rightArm);

    function makeSword(len, col, glow) {
      const wg = new THREE.Group();
      const bl = new THREE.Mesh(new THREE.ConeGeometry(0.11, len, 4), new THREE.MeshStandardMaterial({ color: col, emissive: glow, metalness: 0.82, roughness: 0.14 }));
      bl.scale.set(0.42, 1, 1.35); bl.position.y = len * 0.56;
      const gd = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 8, 14), trimMat); gd.scale.set(1.3, 0.5, 0.8); gd.position.y = 0.08;
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.24, 8), bootMat); grip.position.y = -0.06;
      wg.add(bl, gd, grip); return wg;
    }

    if (opts.weapon === "dragon_blade" || opts.weapon === "greatsword" || opts.weapon === "sword") {
      const sw = makeSword(opts.weapon === "greatsword" ? 1.42 : 1.12, opts.weaponColor || 0x5ceeff, opts.weaponGlow || 0x1680c4);
      sw.position.set(0, -0.44, 0.14); sw.rotation.x = Math.PI / 2.4; rightArm.add(sw);
    } else if (opts.weapon === "twin_blade") {
      const swR = makeSword(0.85, opts.weaponColor || 0x4affb8, opts.weaponGlow || 0x0f8a58); swR.position.set(0, -0.44, 0.12); swR.rotation.x = Math.PI / 2.2; rightArm.add(swR);
      const swL = makeSword(0.85, opts.weaponColor || 0x4affb8, opts.weaponGlow || 0x0f8a58); swL.position.set(0, -0.44, 0.12); swL.rotation.x = Math.PI / 2.2; leftArm.add(swL);
    } else if (opts.weapon === "staff" || opts.weapon === "spear") {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.045, 1.85, 10), new THREE.MeshStandardMaterial({ color: 0x6e4726, roughness: 0.7 })); pole.position.set(0, 0.06, 0.18);
      const tip = new THREE.Mesh(
        opts.weapon === "staff" ? new THREE.OctahedronGeometry(0.16, 1) : new THREE.ConeGeometry(0.095, 0.38, 8),
        new THREE.MeshStandardMaterial({ color: opts.weapon === "staff" ? 0x5ef2ff : 0xdce4f0, emissive: opts.weapon === "staff" ? 0x1888b8 : 0x000000, metalness: 0.7, roughness: 0.2 })
      );
      tip.position.set(0, 1.05, 0.18); rightArm.add(pole, tip);
    } else if (opts.weapon === "hammer") {
      const hdl = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.85, 10), bootMat); hdl.position.set(0, -0.36, 0.22); hdl.rotation.x = Math.PI / 2.7;
      const hHead = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.36, 12), new THREE.MeshStandardMaterial({ color: 0x69707d, metalness: 0.8, roughness: 0.25 }));
      hHead.rotation.z = Math.PI / 2; hHead.position.set(0, -0.16, 0.56); rightArm.add(hdl, hHead);
    }
    if (opts.shield) {
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.08, 16), trimMat);
      sh.rotation.z = Math.PI / 2; sh.position.set(-0.14, -0.26, 0.15); leftArm.add(sh);
    }

    let wingPivotL = null, wingPivotR = null;
    if (opts.withWings) {
      const wg = new THREE.PlaneGeometry(1.28, 1.28);
      const wmL = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, alphaTest: 0.12 });
      const wmR = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, alphaTest: 0.12 });
      const wL = new THREE.Mesh(wg, wmL), wR = new THREE.Mesh(wg, wmR);
      wingPivotL = new THREE.Group(); wingPivotL.position.set(-0.16, 0.54, -0.2); wL.position.set(-0.56, 0.12, 0); wingPivotL.add(wL);
      wingPivotR = new THREE.Group(); wingPivotR.position.set(0.16, 0.54, -0.2); wR.position.set(0.56, 0.12, 0); wR.scale.x = -1; wingPivotR.add(wR);
      upperBody.add(wingPivotL, wingPivotR); rootG.userData.wingMats = [wmL, wmR];
    }

    if (opts.artPath) spriteCookDualTint(opts.artPath, armorMat, trimMat);
    rootG.scale.setScalar(scale);
    return { group: rootG, bodyPivot, upperBody, headGrp, leftLeg, rightLeg, leftArm, rightArm, capeMesh, wingPivotL, wingPivotR };
  }

  function buildPet3D(kind = "dragon") {
    const g = new THREE.Group();
    let wingL = null, wingR = null;
    if (kind === "dragon") {
      const bM = new THREE.MeshStandardMaterial({ color: 0x1eb0a0, emissive: 0x073832, roughness: 0.32, metalness: 0.25 });
      const gM = new THREE.MeshStandardMaterial({ color: 0xffd245, metalness: 0.72, roughness: 0.22 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.36, 10, 16), bM); body.rotation.x = Math.PI / 2; body.position.y = 0.78; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), bM); head.position.set(0, 0.98, 0.38);
      const snout = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.12, 8, 12), bM); snout.rotation.x = Math.PI / 2; snout.position.set(0, 0.94, 0.56);
      const hL = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.22, 8), gM); hL.position.set(-0.1, 1.18, 0.32); hL.rotation.z = 0.2;
      const hR = hL.clone(); hR.position.x = 0.1; hR.rotation.z = -0.2;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.65, 10), gM); tail.rotation.x = -Math.PI / 2.2; tail.position.set(0, 0.75, -0.58);
      wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.45), new THREE.MeshStandardMaterial({ color: 0xffcf45, side: THREE.DoubleSide, metalness: 0.4, roughness: 0.3 })); wingL.position.set(-0.46, 0.94, 0); wingL.rotation.x = -Math.PI / 2.2;
      wingR = wingL.clone(); wingR.position.x = 0.46;
      g.add(body, head, snout, hL, hR, tail, wingL, wingR);
    } else if (kind === "fox" || kind === "wolf") {
      const col = kind === "fox" ? 0xeb8428 : 0xd8e8ff;
      const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.48 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.34, 10, 14), m); body.rotation.x = Math.PI / 2; body.position.y = 0.44; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), m); head.position.set(0, 0.66, 0.34);
      const eL = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 10), m); eL.position.set(-0.11, 0.86, 0.32);
      const eR = eL.clone(); eR.position.x = 0.11;
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), new THREE.MeshStandardMaterial({ color: kind === "fox" ? 0xffd25a : 0x70b8ff, roughness: 0.4 }));
      tail.scale.set(0.85, 0.85, 1.35); tail.position.set(0, 0.56, -0.45);
      [[-0.13, 0.2], [0.13, 0.2], [-0.13, -0.2], [0.13, -0.2]].forEach(([lx, lz]) => { const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.16, 6, 10), m); leg.position.set(lx, 0.16, lz); g.add(leg); });
      g.add(body, head, eL, eR, tail);
    } else {
      const cMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, emissive: 0x2b4b80, roughness: 0.45 });
      [[0, 0.68, 0, 0.36], [-0.3, 0.6, 0, 0.27], [0.3, 0.6, 0, 0.27], [0, 0.62, 0.25, 0.24]].forEach(([x, y, z, r]) => { const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 14), cMat); sp.position.set(x, y, z); sp.castShadow = true; g.add(sp); });
    }
    const aura = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.48, 28), new THREE.MeshBasicMaterial({ color: 0x4affff, side: THREE.DoubleSide, transparent: true, opacity: 0.65 }));
    aura.rotation.x = -Math.PI / 2; aura.position.y = 0.03; g.add(aura);
    return { group: g, wingL, wingR };
  }

  function buildMonster3D(mob, isWorldBoss = false) {
    const nm = (mob.name || "").toLowerCase();
    if (isWorldBoss || nm.includes("dragon") || nm.includes("long") || nm.includes("naga")) {
      const g = new THREE.Group();
      const bodyM = new THREE.MeshStandardMaterial({ color: 0xa61919, emissive: 0x3b0505, roughness: 0.35, metalness: 0.25 });
      const hornM = new THREE.MeshStandardMaterial({ color: 0xffb32b, emissive: 0x5c2400, metalness: 0.68, roughness: 0.22 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 1.0, 12, 18), bodyM); body.rotation.x = Math.PI / 2.2; body.position.y = 1.45; body.castShadow = true;
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), new THREE.MeshBasicMaterial({ color: 0xff701a })); core.position.set(0, 1.5, 0.78);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 16), bodyM); head.scale.set(0.95, 0.85, 1.2); head.position.set(0, 2.35, 0.95);
      const hL = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.62, 10), hornM); hL.position.set(-0.3, 2.85, 0.85);
      const hR = hL.clone(); hR.position.x = 0.3;
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.1), new THREE.MeshStandardMaterial({ color: 0xd9381e, side: THREE.DoubleSide, roughness: 0.4 })); wL.position.set(-1.35, 1.95, -0.05);
      const wR = wL.clone(); wR.position.x = 1.35;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.65, 12), bodyM); tail.rotation.x = -Math.PI / 2.2; tail.position.set(0, 1.15, -1.4);
      g.add(body, core, head, hL, hR, wL, wR, tail);
      return { group: g, wingL: wL, wingR: wR };
    }
    if (nm.includes("boss") || nm.includes("golden") || +mob.hp_max >= 30000) {
      return buildSmoothCharacter3D({
        scale: 1.35, armor: 0xc48414, trim: 0xffe66b, legs: 0x4f2e08, hair: 0x260808, hairStyle: "spiky",
        hat: "crown", cape: 0xa8161e, weapon: "greatsword", weaponColor: 0xffb833, weaponGlow: 0x993d00, shield: true,
      });
    }
    if (nm.includes("slime")) {
      const g = new THREE.Group();
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.74, 22, 18), new THREE.MeshStandardMaterial({ color: 0x3be86c, emissive: 0x0d5c24, transparent: true, opacity: 0.88, roughness: 0.15 }));
      s.scale.set(1.15, 0.85, 1.15); s.position.y = 0.62; s.castShadow = true;
      const eyeM = new THREE.MeshBasicMaterial({ color: 0x111111 });
      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), eyeM); e1.position.set(-0.24, 0.74, 0.7);
      const e2 = e1.clone(); e2.position.x = 0.24;
      g.add(s, e1, e2); return { group: g };
    }
    if (nm.includes("wolf") || nm.includes("serigala") || nm.includes("beast")) {
      const w = buildPet3D("wolf"); w.group.scale.setScalar(1.45); return w;
    }
    if (nm.includes("gelap") || nm.includes("bayangan") || nm.includes("quest")) {
      return buildSmoothCharacter3D({
        scale: 1.08, armor: 0x2d1847, trim: 0xd966ff, legs: 0x170c26, hair: 0x181024,
        hat: "hood", cape: 0x1f0d36, weapon: "twin_blade", weaponColor: 0xd966ff, weaponGlow: 0x6a14a8,
      });
    }
    return buildSmoothCharacter3D({
      scale: 1.12, armor: 0x454e5e, trim: 0xd94638, legs: 0x22262e,
      hat: "helm", weapon: "greatsword", weaponColor: 0xff5a4a, weaponGlow: 0x6b140e, shield: true,
    });
  }

  // ==================== ARSITEKTUR 3D ====================
  function addPagodaPalace3D(x, z, roofColor = 0xb52420) {
    const g = new THREE.Group();
    const stoneM = new THREE.MeshStandardMaterial({ color: 0xa69d8b, roughness: 0.85 });
    const wallM = new THREE.MeshStandardMaterial({ color: 0xebe0c7, roughness: 0.75 });
    const redM = new THREE.MeshStandardMaterial({ color: 0x941f1c, roughness: 0.55 });
    const roofM = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.45 });
    const goldM = new THREE.MeshStandardMaterial({ color: 0xffc845, metalness: 0.7, roughness: 0.25 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.6, 5.2), stoneM); base.position.y = 0.3; base.castShadow = true; base.receiveShadow = true;
    const stair = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 1.4), stoneM); stair.position.set(0, 0.15, 3.1);
    const hall1 = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.7, 3.8), wallM); hall1.position.y = 1.95; hall1.castShadow = true;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.1, 0.14), redM); door.position.set(0, 1.65, 1.92);
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 0.16), goldM); plaque.position.set(0, 3.1, 1.98);
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(6.6, 1.65, 4), roofM); roof1.position.y = 4.1; roof1.rotation.y = Math.PI / 4; roof1.castShadow = true;
    const hall2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.9, 2.8), wallM); hall2.position.y = 5.1; hall2.castShadow = true;
    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(4.2, 1.5, 4), roofM); roof2.position.y = 6.75; roof2.rotation.y = Math.PI / 4; roof2.castShadow = true;
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), goldM); spire.position.y = 7.75;
    g.add(base, stair, hall1, door, plaque, roof1, hall2, roof2, spire);
    [-3.4, -1.6, 1.6, 3.4].forEach(px => { const col = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.7, 12), redM); col.position.set(px, 1.95, 2.2); col.castShadow = true; g.add(col); });
    g.position.set(x, 0, z); worldGroup.add(g);
  }
  function addShopBuilding3D(x, z, type = "armor", rotY = 0) {
    const g = new THREE.Group();
    const woodM = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.8 });
    const wallM = new THREE.MeshStandardMaterial({ color: type === "forge" ? 0x6b6f78 : 0xe3d5b8, roughness: 0.8 });
    const roofCol = type === "forge" ? 0x4d342d : (type === "dojo" ? 0x1e6b5e : (type === "warehouse" ? 0x7a5628 : 0x295ca8));
    const roofM = new THREE.MeshStandardMaterial({ color: roofCol, roughness: 0.5 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.3, 3.8), new THREE.MeshStandardMaterial({ color: 0x8f8878 })); base.position.y = 0.15; base.receiveShadow = true;
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.3, 2.8), wallM); body.position.set(0, 1.45, -0.2); body.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.7, 1.45, 4), roofM); roof.position.set(0, 3.3, -0.1); roof.rotation.y = Math.PI / 4; roof.castShadow = true;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.72, 0.6), woodM); counter.position.set(0, 0.66, 1.45);
    g.add(base, body, roof, counter);
    if (type === "forge") {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.6, 0.75), wallM); ch.position.set(1.4, 3.2, -0.9);
      const fire = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff621a })); fire.position.set(1.5, 0.75, 1.1);
      g.add(ch, fire);
    } else if (type === "warehouse") {
      [[-1.4, 1.3], [-1.4, 0.65], [1.4, 1.25]].forEach(([cx, cz]) => { const cr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), woodM); cr.position.set(cx, 0.61, cz); cr.castShadow = true; g.add(cr); });
    } else if (type === "dojo") {
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0x38f0ff })); orb.position.set(0, 4.35, -0.1); g.add(orb);
    }
    g.position.set(x, 0, z); g.rotation.y = rotY; worldGroup.add(g);
  }
  function addCityGate3D(x, z, rotY = 0, roofColor = 0xa82420) {
    const g = new THREE.Group();
    const stoneM = new THREE.MeshStandardMaterial({ color: 0x7d7970, roughness: 0.9 });
    const roofM = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.5 });
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.4, 1.1), stoneM); p1.position.set(-1.9, 1.7, 0); p1.castShadow = true;
    const p2 = p1.clone(); p2.position.x = 1.9;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.75, 1.3), stoneM); beam.position.y = 3.6; beam.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.3, 4), roofM); roof.position.y = 4.55; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
    g.add(p1, p2, beam, roof); g.position.set(x, 0, z); g.rotation.y = rotY; worldGroup.add(g);
  }
  function addTree3D(x, z, desert = false) {
    const g = new THREE.Group();
    if (desert) { const c1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.2, 8, 12), new THREE.MeshStandardMaterial({ color: 0x3b8c3b })); c1.position.y = 0.75; c1.castShadow = true; g.add(c1); }
    else {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.1, 10), new THREE.MeshStandardMaterial({ color: 0x6b4423 })); trunk.position.y = 0.55; trunk.castShadow = true;
      const l1 = new THREE.Mesh(new THREE.ConeGeometry(0.92, 1.45, 12), new THREE.MeshStandardMaterial({ color: 0x2c7d34 })); l1.position.y = 1.65; l1.castShadow = true;
      const l2 = new THREE.Mesh(new THREE.ConeGeometry(0.66, 1.15, 12), new THREE.MeshStandardMaterial({ color: 0x3ba144 })); l2.position.y = 2.38; l2.castShadow = true;
      g.add(trunk, l1, l2);
    }
    g.position.set(x, 0, z); worldGroup.add(g);
  }
  function addLantern3D(x, z, color = 0xff9933) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0x423830 })); pole.position.y = 1.1;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), new THREE.MeshBasicMaterial({ color })); lamp.position.y = 2.25;
    g.add(pole, lamp); g.position.set(x, 0, z); worldGroup.add(g);
  }

  // ==================== OVERWORLD HERO & PET ====================
  const heroRoot = new THREE.Group(); scene.add(heroRoot);
  let heroRig = null;
  const heroDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 0), new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0x8a5400, metalness: 0.72, roughness: 0.2 }));
  heroDiamond.position.y = 2.48; heroRoot.add(heroDiamond);
  const heroLabel = makeLabelSprite(state.name, "#ffe878"); heroLabel.position.y = 2.12; heroRoot.add(heroLabel);

  function rebuildOverworldHero() {
    if (heroRig) heroRoot.remove(heroRig.group);
    heroRig = buildSmoothCharacter3D({ ...(HERO_ROLES[state.heroRole] || HERO_ROLES.dragon_knight), withWings: true });
    heroRoot.add(heroRig.group); updateHeroWings(heroRig);
  }
  function updateHeroWings(rig) {
    if (!rig || !rig.wingPivotL) return;
    const w = WINGS.find(x => x.id === state.wingId) || WINGS[0];
    const vis = !!w.file; rig.wingPivotL.visible = vis; rig.wingPivotR.visible = vis;
    if (vis) {
      const t = loadTex(w.file, true); t.repeat.set(0.5, 0.5); t.offset.set(0, 0.5);
      rig.group.userData.wingMats.forEach(m => { m.map = t; m.needsUpdate = true; });
    }
  }

  const petRoot = new THREE.Group(); scene.add(petRoot);
  let petRig = null;
  function rebuildOverworldPet() {
    while (petRoot.children.length) petRoot.remove(petRoot.children[0]);
    petRig = buildPet3D(state.pet3dId); petRoot.add(petRig.group);
    document.getElementById("hud-pet-ic").textContent = (PET_3D_LIST.find(p => p.id === state.pet3dId) || PET_3D_LIST[0]).ic;
  }

  const targetRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.42, 28), new THREE.MeshBasicMaterial({ color: 0xffd25a, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
  targetRing.rotation.x = -Math.PI / 2; targetRing.position.y = 0.05; targetRing.visible = false; scene.add(targetRing);

  // ==================== BUILD MAP 3D + 24 NPC SYNC + LIVE FIELD/BOSS/QUEST MONSTERS ====================
  let groundMesh = null, groundTexCanvas = null, groundTexture = null;
  let npcItems = [], portalRings = [], fieldMobs = [];
  let safeGraceUntil = 0;

  function getNpcRegistry(n) {
    const k = `${n.map_id}:${n.id}`;
    return db.registry && db.registry.npcs ? db.registry.npcs[k] : null;
  }
  function npcPos(n) {
    const reg = getNpcRegistry(n);
    if (state.spreadNpc && reg) return [reg.pos_3d_x, reg.pos_3d_z];
    return [n.gx, n.gy];
  }

  function paintGroundTexture(m) {
    if (!groundTexCanvas) return;
    const c = groundTexCanvas.getContext("2d"); c.imageSmoothingEnabled = true;
    for (let r = 0; r < m.rows; r++) {
      for (let col = 0; col < m.cols; col++) {
        const tsIdx = m.gridFn(r, col, m.cols, m.rows);
        const [iid, tc, tr] = m.tilesets[tsIdx] || m.tilesets[0];
        const im = getImg(`assets/tiles/${iid}.png`);
        if (im && im.complete && im.naturalWidth >= 24) c.drawImage(im, (col % tc) * 24, (r % tr) * 24, 24, 24, col * 24, r * 24, 24, 24);
        else { c.fillStyle = (r + col) % 2 ? "#c2ba9c" : "#ada588"; c.fillRect(col * 24, r * 24, 24, 24); }
      }
    }
    if (groundTexture) groundTexture.needsUpdate = true;
  }

  function createIdleAuraFX(fxType) {
    const g = new THREE.Group();
    const colMap = {
      gold_halo: 0xffd24a, moon_halo: 0x80d4ff, embers: 0xff6b26, qi_ring: 0x38f2ff,
      arcane_orb: 0xc96bff, fire_orb: 0xff5a26, leaf_aura: 0x52eb7d, sparkle: 0xffe885, shield_glint: 0x99ccff, gold_spark: 0xffd24a,
    };
    const col = colMap[fxType] || 0xffd25a;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 8, 28), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.72 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.08; g.add(ring);
    const orbs = [];
    for (let i = 0; i < 3; i++) { const o = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), new THREE.MeshBasicMaterial({ color: col })); g.add(o); orbs.push(o); }
    return { group: g, ring, orbs };
  }

  function buildNpcSpriteCook3D(n) {
    const reg = getNpcRegistry(n);
    if (n.type === 3) {
      const grp = new THREE.Group();
      const col = reg && reg.armor ? new THREE.Color(reg.armor) : new THREE.Color(0x38e0ff);
      const stoneM = new THREE.MeshStandardMaterial({ color: 0x636c7d, roughness: 0.7 });
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 2.3, 12), stoneM); pL.position.set(-0.78, 1.15, 0); pL.castShadow = true;
      const pR = pL.clone(); pR.position.x = 0.78;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.16, 10, 20, Math.PI), stoneM); arch.position.y = 2.25; arch.castShadow = true;
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.07, 10, 28), new THREE.MeshBasicMaterial({ color: col })); ring1.position.y = 1.28;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffd25a })); ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.09;
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.6, 24), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, side: THREE.DoubleSide })); core.position.y = 1.28;
      grp.add(pL, pR, arch, ring1, ring2, core); portalRings.push(ring1, ring2);
      return { group: grp, rig: null, fx: null, reg };
    }

    const role = (reg && reg.role) || "merchant_armor";
    const cfg = {
      armor: reg ? reg.armor : "#33588f", trim: reg ? reg.trim : "#ffd25a",
      cape: reg ? reg.cape : null, hair: reg ? reg.hair : "#3b2418",
      artPath: reg ? reg.art : null,
    };
    if (role === "emperor" || role === "moon_lord") Object.assign(cfg, { hat: "crown", robe: true, weapon: "staff" });
    else if (role === "blacksmith") Object.assign(cfg, { weapon: "hammer", backpack: true, hairStyle: "spiky" });
    else if (role === "mystic_trader" || role === "archmage") Object.assign(cfg, { hat: "wizard", hatColor: cfg.armor, robe: true, weapon: "staff", beard: role === "archmage" });
    else if (role === "master") Object.assign(cfg, { hat: "straw", robe: true, weapon: "sword", beard: true });
    else if (role === "guard") Object.assign(cfg, { hat: "helm", weapon: "spear", shield: true });
    else if (role === "elder") Object.assign(cfg, { robe: true, beard: true, weapon: "staff" });
    else if (role === "ranger") Object.assign(cfg, { hat: "hood", weapon: "spear" });
    else if (role === "keeper") Object.assign(cfg, { robe: true, backpack: true });
    else Object.assign(cfg, { hat: "straw", backpack: true });

    const rig = buildSmoothCharacter3D(cfg);
    const fx = createIdleAuraFX(reg ? reg.fx : "sparkle");
    rig.group.add(fx.group);
    return { group: rig.group, rig, fx, reg };
  }

  // SPAWN MUSUH 3D DI MAP (Zona Berburu & Boss Raid, + Pengecualian Quest Kota!)
  function spawnFieldMonsters3D() {
    while (mobGroup.children.length) mobGroup.remove(mobGroup.children[0]);
    fieldMobs = [];
    const m = curMap();

    const addMob = (tpl, sx, sz, opts = {}) => {
      const isBoss = !!opts.isBoss || !!tpl.boss;
      const isQuest = !!opts.isQuest;
      const grp = new THREE.Group();
      grp.position.set(sx + 0.5, 0, sz + 0.5);
      const rig = buildMonster3D(tpl, isBoss);
      grp.add(rig.group);

      const ringCol = isQuest ? 0xffd24a : (isBoss ? 0xd938ff : 0xff3b47);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(isBoss ? 1.15 : 0.58, isBoss ? 1.45 : 0.78, 28),
        new THREE.MeshBasicMaterial({ color: ringCol, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
      );
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05;
      grp.add(ring);

      const lblCol = isQuest ? "#ffe878" : (isBoss ? "#ff8cff" : "#ff858d");
      const lbl = makeLabelSprite(`${tpl.name} Lv.${tpl.level || 10}`, lblCol, true);
      lbl.position.y = isBoss ? 3.5 : 2.35;
      grp.add(lbl);

      const hitBox = new THREE.Mesh(new THREE.BoxGeometry(isBoss ? 2.4 : 1.45, isBoss ? 3.4 : 2.4, isBoss ? 2.4 : 1.45), new THREE.MeshBasicMaterial({ visible: false }));
      hitBox.position.y = isBoss ? 1.7 : 1.2;
      grp.add(hitBox);

      const mobObj = {
        id: `${m.id}_${fieldMobs.length}`,
        tpl: {
          name: tpl.name, level: +tpl.level || 10,
          hp_max: Math.min(60000, Math.max(4000, +tpl.hp_max || 10000)),
          atk_max: Math.max(150, +tpl.atk_max || 280),
          copper_reward: +tpl.copper_reward || 2200,
          exp_reward: +tpl.exp_reward || 1100,
          boss: isBoss,
        },
        homeX: sx + 0.5, homeZ: sz + 0.5,
        targetX: sx + 0.5, targetZ: sz + 0.5,
        nextPatrol: performance.now() + 1500 + Math.random() * 2500,
        alive: true, respawnAt: 0, respawnSec: isBoss ? 25 : 12,
        isBoss, isQuest, questId: opts.questId || "",
        group: grp, rig, ring, hitBox, seed: fieldMobs.length * 1.7,
      };
      hitBox.userData = { mob: mobObj };
      mobGroup.add(grp);
      fieldMobs.push(mobObj);
    };

    // 1. Jika BUKAN Kota Aman -> Spawn seluruh musuh liar / World Boss di map!
    if (!m.safeZone && Array.isArray(m.mobSpawns)) {
      const dbPool = db.monsters.filter(x => +x.map_id === m.id);
      const pool = dbPool.length ? dbPool : (m.fallbackMobs || []);
      m.mobSpawns.forEach((sp, i) => {
        const [sx, sz, forceBoss] = sp;
        const tpl = forceBoss
          ? (pool.find(x => (x.name || "").toLowerCase().includes("boss") || (x.name || "").toLowerCase().includes("dragon") || (x.name || "").toLowerCase().includes("long")) || pool[0])
          : pool[i % pool.length];
        if (tpl) addMob(tpl, sx, sz, { isBoss: !!forceBoss });
      });
    }

    // 2. Pengecualian Quest Berjalan di Kota: jika ada Quest Kota yang sedang AKTIF & belum selesai, spawn Musuh [QUEST] khusus!
    state.quests.forEach(q => {
      if (q.cityQuest && q.active && !q.claimed && q.mapId === m.id && q.prog < q.need) {
        const rem = q.need - q.prog;
        (q.spawnPoints || []).slice(0, rem).forEach(([qx, qz]) => {
          addMob(q.questMob, qx, qz, { isQuest: true, questId: q.id });
        });
      }
    });
  }

  function buildMap3D() {
    while (worldGroup.children.length) worldGroup.remove(worldGroup.children[0]);
    npcItems = []; portalRings = [];

    const m = curMap();
    scene.background = new THREE.Color(m.sky);
    scene.fog = new THREE.FogExp2(m.fog, 0.013);
    sunLight.color.setHex(m.sun); hemiLight.color.setHex(m.sky);

    groundTexCanvas = document.createElement("canvas");
    groundTexCanvas.width = m.cols * 24; groundTexCanvas.height = m.rows * 24;
    groundTexture = new THREE.CanvasTexture(groundTexCanvas);
    groundTexture.encoding = THREE.sRGBEncoding;
    groundTexture.magFilter = THREE.LinearFilter;
    groundTexture.minFilter = THREE.LinearMipmapLinearFilter;
    groundTexture.anisotropy = Math.min(8, maxAniso);
    paintGroundTexture(m);
    m.tilesets.forEach(([iid]) => { const im = getImg(`assets/tiles/${iid}.png`); if (im && !im.complete) im.addEventListener("load", () => paintGroundTexture(m)); });

    groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(m.cols, m.rows), new THREE.MeshStandardMaterial({ map: groundTexture, roughness: 0.9, metalness: 0.04 }));
    groundMesh.rotation.x = -Math.PI / 2; groundMesh.position.set(m.cols / 2, 0, m.rows / 2); groundMesh.receiveShadow = true;
    worldGroup.add(groundMesh);

    const skirt = new THREE.Mesh(new THREE.BoxGeometry(m.cols + 1.6, 1.4, m.rows + 1.6), new THREE.MeshStandardMaterial({ color: m.theme === "lava" ? 0x3b120c : 0x3b4048 }));
    skirt.position.set(m.cols / 2, -0.72, m.rows / 2); worldGroup.add(skirt);

    const pilTex = loadTex("assets/tiles/249.png", true);
    const pilMat = new THREE.MeshStandardMaterial({ map: pilTex, roughness: 0.85 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xbcb6a4, roughness: 0.7 });
    for (const [pgx, pgy] of m.props) {
      const pGrp = new THREE.Group();
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.34, 1.08), capMat); b.position.y = 0.17; b.castShadow = true;
      const mid = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.25, 0.8), pilMat); mid.position.y = 1.42; mid.castShadow = true;
      const tp = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.26, 1.06), capMat); tp.position.y = 2.66; tp.castShadow = true;
      pGrp.add(b, mid, tp); pGrp.position.set(pgx + 0.5, 0, pgy + 0.5); worldGroup.add(pGrp);
    }

    if (m.theme === "city" || m.theme === "moon") {
      const roofCol = m.theme === "moon" ? 0x264b96 : 0xb52420;
      const wallM = new THREE.MeshStandardMaterial({ color: m.theme === "moon" ? 0x4b5875 : 0x878073, roughness: 0.9 });
      const wN1 = new THREE.Mesh(new THREE.BoxGeometry(11, 2.2, 0.8), wallM); wN1.position.set(6.5, 1.1, 1.2);
      const wN2 = wN1.clone(); wN2.position.x = 23.5;
      const wS1 = wN1.clone(); wS1.position.set(6.5, 1.1, 28.8);
      const wS2 = wN1.clone(); wS2.position.set(23.5, 1.1, 28.8);
      const wW1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.2, 11), wallM); wW1.position.set(1.2, 1.1, 6.5);
      const wW2 = wW1.clone(); wW2.position.z = 23.5;
      const wE1 = wW1.clone(); wE1.position.set(28.8, 1.1, 6.5);
      const wE2 = wW1.clone(); wE2.position.set(28.8, 1.1, 23.5);
      worldGroup.add(wN1, wN2, wS1, wS2, wW1, wW2, wE1, wE2);
      addCityGate3D(15, 28.8, 0, roofCol); addCityGate3D(1.5, 15, Math.PI / 2, roofCol); addCityGate3D(28.5, 15, Math.PI / 2, roofCol);
      addPagodaPalace3D(15, 4.2, roofCol);
      addShopBuilding3D(5.2, 10, "armor", Math.PI / 2); addShopBuilding3D(24.8, 10, "forge", -Math.PI / 2);
      addShopBuilding3D(5.2, 20, "warehouse", Math.PI / 2); addShopBuilding3D(24.8, 20, "dojo", -Math.PI / 2);
      const lCol = m.theme === "moon" ? 0x64d2ff : 0xff9a33;
      [[11.5, 8.5], [18.5, 8.5], [11.5, 21.5], [18.5, 21.5], [9, 14], [21, 14]].forEach(([lx, lz]) => addLantern3D(lx, lz, lCol));
      [[3.5, 4], [26.5, 4], [3.5, 26], [26.5, 26], [9, 4], [21, 4]].forEach(([tx, tz]) => addTree3D(tx, tz, false));
    } else if (m.theme === "forest" || m.theme === "desert") {
      const isDes = m.theme === "desert";
      addPagodaPalace3D(12, 4.2, isDes ? 0x9e632b : 0x3b7d3b);
      addShopBuilding3D(4.4, 13, isDes ? "warehouse" : "armor", Math.PI / 2);
      addCityGate3D(21.4, 12, Math.PI / 2, isDes ? 0x8f5626 : 0x6b4423);
      for (let i = 3; i <= 21; i += 4) { addTree3D(i, 2.2, isDes); addTree3D(i, 21.5, isDes); }
      addLantern3D(9.5, 8, 0xffaa33); addLantern3D(14.5, 8, 0xffaa33);
    } else if (m.theme === "lava") {
      const altar = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 0.5, 16), new THREE.MeshStandardMaterial({ color: 0x3a2a30, emissive: 0x2b0804 }));
      altar.position.set(14.5, 0.25, 14.5); altar.receiveShadow = true;
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.05, 36), new THREE.MeshBasicMaterial({ color: 0xff521a, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(14.5, 0.52, 14.5);
      worldGroup.add(altar, ring);
      addShopBuilding3D(5.5, 15, "forge", Math.PI / 2);
      [[9, 9], [20, 9], [9, 20], [20, 20], [14.5, 5]].forEach(([lx, lz]) => addLantern3D(lx, lz, 0xff451a));
    }

    mapNpcs().forEach((n, idx) => {
      const [nx, ny] = npcPos(n);
      const grp = new THREE.Group(); grp.position.set(nx + 0.5, 0, ny + 0.5);
      const built = buildNpcSpriteCook3D(n);
      built.group.rotation.y = Math.atan2(15 - nx, 15 - ny);
      grp.add(built.group);

      const lbl = makeLabelSprite(n.name, n.type === 3 ? "#7aff9e" : "#4affff", true);
      lbl.position.y = n.type === 3 ? 2.95 : 2.38;
      grp.add(lbl);

      const hitBox = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.6, 1.4), new THREE.MeshBasicMaterial({ visible: false }));
      hitBox.position.y = 1.3; hitBox.userData = { npc: n, gx: nx, gy: ny, reg: built.reg };
      grp.add(hitBox);

      worldGroup.add(grp);
      npcItems.push({ npc: n, gx: nx, gy: ny, group: grp, hitBox, rig: built.rig, fx: built.fx, reg: built.reg, seed: idx * 1.37 });
    });

    spawnFieldMonsters3D();
    refreshWorldChestsVisibility();
  }


  // ==================== v8: SISTEM PETI HARTA 3D & LEVEL-UP OTOMATIS ====================
  const RARITY_CFG = {
    1: { label: "Biasa", wood: 0x7a4a24, trim: 0xd4ad52, beam: 0x4ae68a, ring: 0x3ce078, gem: 0x78ffb4 },
    2: { label: "Langka", wood: 0x264c7d, trim: 0x8cd9ff, beam: 0x40c8ff, ring: 0x1c9aff, gem: 0x8ce8ff },
    3: { label: "Epik", wood: 0x4b2170, trim: 0xe3a8ff, beam: 0xc85cff, ring: 0xa638ff, gem: 0xeabfff },
    4: { label: "Legendaris", wood: 0x80181f, trim: 0xffd84d, beam: 0xffcc33, ring: 0xffa800, gem: 0xfff08a },
  };
  let worldChests = [];
  let heroLvlAnimT = 0;
  let lvlBannerTimer = null;

  function buildTreasureChest3D(tier = 1) {
    const cfg = RARITY_CFG[tier] || RARITY_CFG[1];
    const rootG = new THREE.Group();
    const woodM = new THREE.MeshStandardMaterial({ color: cfg.wood, roughness: 0.52, metalness: 0.18 });
    const trimM = new THREE.MeshStandardMaterial({ color: cfg.trim, roughness: 0.22, metalness: 0.78 });
    const glowM = new THREE.MeshBasicMaterial({ color: cfg.gem });

    const bodyPivot = new THREE.Group();
    rootG.add(bodyPivot);

    // Dasar peti 3D + sabuk logam emas/perak
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.44, 0.68), woodM);
    base.position.y = 0.22; base.castShadow = true; base.receiveShadow = true;
    const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.46, 0.72), trimM); strapL.position.set(-0.28, 0.23, 0);
    const strapR = strapL.clone(); strapR.position.x = 0.28;
    const rimTop = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.72), trimM); rimTop.position.y = 0.43;
    const innerGold = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.52), glowM); innerGold.position.y = 0.42;
    const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.08), trimM); lockPlate.position.set(0, 0.36, 0.36);
    const lockGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), glowM); lockGem.position.set(0, 0.36, 0.41);
    bodyPivot.add(base, strapL, strapR, rimTop, innerGold, lockPlate, lockGem);

    // Tutup peti melengkung dengan engsel di belakang (z = -0.34, y = 0.44)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.44, -0.34);
    const lidDome = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.92, 16, 1, false, 0, Math.PI), woodM);
    lidDome.rotation.z = Math.PI / 2; lidDome.rotation.x = Math.PI / 2;
    lidDome.position.set(0, 0, 0.34); lidDome.castShadow = true;
    const lidBandL = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.11, 16, 1, false, 0, Math.PI), trimM);
    lidBandL.rotation.z = Math.PI / 2; lidBandL.rotation.x = Math.PI / 2; lidBandL.position.set(-0.28, 0, 0.34);
    const lidBandR = lidBandL.clone(); lidBandR.position.x = 0.28;
    lidPivot.add(lidDome, lidBandL, lidBandR);
    bodyPivot.add(lidPivot);

    // Ring & Pilar Cahaya Kelangkaan
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.78, 28),
      new THREE.MeshBasicMaterial({ color: cfg.ring, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.56, 3.6, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: cfg.beam, side: THREE.DoubleSide, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    beam.position.y = 1.82;
    rootG.add(ring, beam);

    return { group: rootG, bodyPivot, lidPivot, ring, beam, tier, cfg };
  }

  function rollLootDrop(mobObj) {
    const isBoss = !!(mobObj && mobObj.isBoss);
    const isQuest = !!(mobObj && mobObj.isQuest);
    const items = [];
    let bonusCopper = 0;
    let bonusGold = isBoss ? 120 + Math.floor(Math.random() * 180) : (isQuest ? 30 + Math.floor(Math.random() * 50) : (Math.random() < 0.25 ? 10 + Math.floor(Math.random() * 25) : 0));
    let topTier = isBoss ? 4 : (isQuest ? 3 : 1);

    const rows = Array.isArray(db.dropTable) && db.dropTable.length ? db.dropTable : [
      { tier: 1, item_code: "POT_HP_BIG", item_name: "Super HP Potion (+8000)", drop_chance_pct: 65, min_qty: 1, max_qty: 3, copper_min: 300, copper_max: 900 },
      { tier: 2, item_code: "GEM_ATK_2", item_name: "Batu Giok ATK Lv.2", drop_chance_pct: 32, min_qty: 1, max_qty: 2, copper_min: 800, copper_max: 1800 },
      { tier: 3, item_code: "SCROLL_ENH", item_name: "Gulungan Tempa +15", drop_chance_pct: 16, min_qty: 1, max_qty: 1, copper_min: 1800, copper_max: 3800 },
      { tier: 4, item_code: "BOX_RELIC", item_name: "Peti Relik Naga Kuno", drop_chance_pct: 8, min_qty: 1, max_qty: 1, copper_min: 4000, copper_max: 9000 },
    ];

    const chanceMult = isBoss ? 2.2 : (isQuest ? 1.55 : 1.0);
    rows.forEach(r => {
      const chance = Math.min(100, (+r.drop_chance_pct || 25) * chanceMult);
      if (Math.random() * 100 <= chance && items.length < 4) {
        const minQ = Math.max(1, +r.min_qty || 1), maxQ = Math.max(minQ, +r.max_qty || minQ);
        const qty = minQ + Math.floor(Math.random() * (maxQ - minQ + 1));
        const t = Math.max(1, Math.min(4, +r.tier || (isBoss ? 4 : 1)));
        const nm = r.item_name || r.item_code || "Harta Kuno";
        const cMin = +r.copper_min || 250, cMax = Math.max(cMin, +r.copper_max || cMin + 500);
        bonusCopper += cMin + Math.floor(Math.random() * (cMax - cMin + 1));
        items.push({ id: r.item_code || `drop_${t}`, name: nm, type: nm.toLowerCase().includes("potion") || nm.toLowerCase().includes("ramuan") ? "potion" : "loot", qty, tier: t, healHp: 8000 });
        if (t > topTier) topTier = t;
      }
    });

    // Jaminan minimal 1 item drop di setiap peti harta
    if (!items.length) {
      const pick = isBoss ? rows[rows.length - 1] : rows[0];
      const t = Math.max(1, Math.min(4, +pick.tier || (isBoss ? 4 : 1)));
      const nm = pick.item_name || "Ramuan HP Super (+8000)";
      bonusCopper += Math.max(400, +pick.copper_min || 500);
      items.push({ id: pick.item_code || "drop_safe", name: nm, type: nm.toLowerCase().includes("potion") || nm.toLowerCase().includes("ramuan") ? "potion" : "loot", qty: 1, tier: t, healHp: 8000 });
      if (t > topTier) topTier = t;
    }

    return {
      tier: topTier,
      label: (RARITY_CFG[topTier] || RARITY_CFG[1]).label,
      copper: bonusCopper,
      gold: bonusGold,
      items,
    };
  }

  function addLootToInventory(loot) {
    if (!loot) return;
    state.copper += loot.copper || 0;
    state.gold += loot.gold || 0;
    (loot.items || []).forEach(it => {
      const ex = state.bag.find(b => b.id === it.id || b.name === it.name);
      if (ex) ex.qty = (ex.qty || 1) + (it.qty || 1);
      else state.bag.push({ id: it.id, name: it.name, type: it.type || "loot", qty: it.qty || 1, tier: it.tier || 1, healHp: it.healHp || 8000 });
    });
    saveState();
    refreshHud();
  }

  function spawnCoinBurst3D(worldPos, tier = 1, count = 14) {
    const cfg = RARITY_CFG[tier] || RARITY_CFG[1];
    const coinM = new THREE.MeshStandardMaterial({ color: 0xffd84a, emissive: 0x6b4700, metalness: 0.85, roughness: 0.18 });
    const gemM = new THREE.MeshBasicMaterial({ color: cfg.gem });
    for (let i = 0; i < count; i++) {
      const isGem = i % 3 === 0;
      const mesh = new THREE.Mesh(
        isGem ? new THREE.OctahedronGeometry(0.14, 0) : new THREE.CylinderGeometry(0.12, 0.12, 0.04, 12),
        isGem ? gemM : coinM
      );
      if (!isGem) mesh.rotation.x = Math.PI / 2;
      mesh.position.copy(worldPos);
      const a = Math.random() * Math.PI * 2, sp = 1.4 + Math.random() * 2.8;
      vfxGroup.add(mesh);
      vfxList.push({ obj: mesh, kind: "coin", life: 1.05, maxLife: 1.05, vx: Math.cos(a) * sp, vy: 3.4 + Math.random() * 2.8, vz: Math.sin(a) * sp });
    }
  }

  function spawnWorldChest3D(data, playDropAnim = false) {
    const rig = buildTreasureChest3D(data.tier || 1);
    rig.group.position.set(data.x, 0, data.z);
    const lbl = makeLabelSprite(`Peti ${data.loot.label || "Harta"}`, (RARITY_CFG[data.tier] || RARITY_CFG[1]).gem === 0xfff08a ? "#ffe875" : "#8cffc6", true);
    lbl.position.y = 1.35; lbl.scale.set(2.4, 0.44, 1);
    rig.group.add(lbl);
    const hitBox = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.5, 1.3), new THREE.MeshBasicMaterial({ visible: false }));
    hitBox.position.y = 0.7;
    rig.group.add(hitBox);

    const ch = {
      id: data.id, mapId: data.mapId, x: data.x, z: data.z, tier: data.tier || 1, loot: data.loot,
      rig, lbl, hitBox, dropT: playDropAnim ? 0 : 1, openState: "closed", openT: 0, fadeT: 1.25,
    };
    hitBox.userData = { chest: ch };
    rig.group.visible = (data.mapId === state.mapId);
    lootGroup.add(rig.group);
    worldChests.push(ch);
    if (playDropAnim && data.mapId === state.mapId) {
      audio.playSfx("sfx_loot_drop");
      spawnShockwave3D(new THREE.Vector3(data.x, 0.06, data.z), rig.cfg.ring);
    }
    return ch;
  }

  function syncWorldChestsFromState() {
    while (lootGroup.children.length) lootGroup.remove(lootGroup.children[0]);
    worldChests = [];
    (state.savedChests || []).forEach(d => spawnWorldChest3D(d, false));
  }

  function refreshWorldChestsVisibility() {
    worldChests.forEach(c => { c.rig.group.visible = (c.mapId === state.mapId && c.fadeT > 0); });
  }

  function addChestToWorld(mapId, x, z, loot) {
    const rec = { id: `ch_${Date.now()}_${Math.floor(Math.random() * 999)}`, mapId, x, z, tier: loot.tier || 1, loot };
    state.savedChests.push(rec);
    saveState();
    spawnWorldChest3D(rec, true);
  }

  function openWorldChest3D(ch) {
    if (!ch || ch.openState !== "closed") return;
    ch.openState = "opening";
    audio.playSfx(ch.tier >= 3 ? "sfx_equip" : "sfx_buy_item");
    const pos = new THREE.Vector3(ch.x, 0.55, ch.z);
    spawnCoinBurst3D(pos, ch.tier, ch.tier >= 3 ? 18 : 12);
    spawnShockwave3D(pos, ch.rig.cfg.ring);
    addLootToInventory(ch.loot);
    state.savedChests = state.savedChests.filter(d => d.id !== ch.id);
    saveState();
    const summary = [`+${ch.loot.copper}🪙`, ...(ch.loot.gold ? [`+${ch.loot.gold}🍃`] : []), ...ch.loot.items.map(i => `${i.name} x${i.qty}`)].join(" • ");
    spawnFloatingText3D(`+${ch.loot.items.length} Item & ${ch.loot.copper}🪙`, pos.clone().add(new THREE.Vector3(0, 1.35, 0)), "#ffe875", 2.9);
    showToast(`Peti ${ch.loot.label}: ${summary}`);
    addChat("[LOOT 3D]", `Peti ${ch.loot.label} dibuka! ${summary}`);
    guard.report("chest_open");
  }

  function showLevelUpBanner(oldLv, newLv, statPts, skillPts) {
    const el = document.getElementById("lvlup-banner");
    if (!el) return;
    el.innerHTML = `<div class="lv-title">✨ LEVEL UP! Lv.${oldLv} → Lv.${newLv}</div>` +
      `<div class="lv-sub">+${statPts} Poin Stat • +${skillPts} Poin Skill Otomatis!</div>` +
      `<div class="lv-stat">HP & MP Pulih Penuh • Base ATK/DEF/CP Meningkat</div>`;
    el.classList.add("show");
    clearTimeout(lvlBannerTimer);
    lvlBannerTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  function triggerLevelUpFX3D(worldPos, newLv, statPts, skillPts) {
    heroLvlAnimT = 1.15;
    audio.playSfx("sfx_level_up");
    battleFlashLight.color.setHex(0xffd84d);
    battleFlashLight.intensity = 7;

    // Pilar cahaya emas vertikal
    const pil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.25, 6.8, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.62, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    pil.position.set(worldPos.x, 3.3, worldPos.z);
    vfxGroup.add(pil);
    vfxList.push({ obj: pil, kind: "lvl_pillar", life: 1.35, maxLife: 1.35 });

    // Gelombang ganda emas & cyan di kaki karakter
    spawnShockwave3D(new THREE.Vector3(worldPos.x, 0.08, worldPos.z), 0xffd84a);
    setTimeout(() => spawnShockwave3D(new THREE.Vector3(worldPos.x, 0.14, worldPos.z), 0x4affff), 220);

    // 12 Orb Rune spiral naik ke atas
    for (let i = 0; i < 12; i++) {
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffe875 : 0x5effd8 })
      );
      vfxGroup.add(orb);
      vfxList.push({
        obj: orb, kind: "lvl_orb", life: 1.35, maxLife: 1.35,
        base: worldPos.clone().add(new THREE.Vector3(0, 0.25, 0)),
        angle: (i / 12) * Math.PI * 2,
      });
    }

    spawnFloatingText3D(`LEVEL UP! Lv.${newLv}`, worldPos.clone().add(new THREE.Vector3(0, 2.75, 0)), "#ffe866", 3.3);
    setTimeout(() => {
      spawnFloatingText3D(`+${statPts} STAT • +${skillPts} SKILL`, worldPos.clone().add(new THREE.Vector3(0, 2.25, 0)), "#7affc6", 2.7);
    }, 240);
  }

  function gainExpAndCheckLevelUp(amount, inBattle = false) {
    if (!amount || amount <= 0) return null;
    const oldLv = state.level;
    state.exp = (state.exp || 0) + amount;
    let gainedStat = 0, gainedSkill = 0, leveled = 0;

    while (state.exp >= state.maxExp && state.level < 200) {
      state.exp -= state.maxExp;
      state.level += 1;
      leveled += 1;
      const row = Array.isArray(db.expCurve) ? db.expCurve.find(r => +r.level === state.level) : null;
      const sp = row ? Math.max(1, +row.stat_points_reward || 5) : 5;
      const skp = row ? Math.max(0, +row.skill_points_reward || 1) : 1;
      const nextReq = row && +row.exp_required > 0 ? +row.exp_required : Math.round(state.maxExp * 1.18);
      state.attrPts = (state.attrPts || 0) + sp;
      state.skillPts = (state.skillPts || 0) + skp;
      gainedStat += sp;
      gainedSkill += skp;
      state.maxExp = Math.max(1000, nextReq);
      // Bonus pertumbuhan dasar otomatis per level + pulih penuh HP/MP
      state.maxHp += 500; state.hp = state.maxHp;
      state.maxMp += 250; state.mp = state.maxMp;
      state.atk += 35; state.def += 20;
      state.cp += 500 + sp * 40;
    }

    if (leveled > 0) {
      const targetPos = inBattle ? battle.heroWorld : heroRoot.position;
      triggerLevelUpFX3D(targetPos, state.level, gainedStat, gainedSkill);
      showLevelUpBanner(oldLv, state.level, gainedStat, gainedSkill);
      addChat("[LEVEL UP]", `Lv.${oldLv} → Lv.${state.level}! +${gainedStat} Poin Stat & +${gainedSkill} Poin Skill otomatis!`);
      guard.report("level_up");
    }
    saveState();
    refreshHud();
    return leveled > 0 ? { oldLv, newLv: state.level, gainedStat, gainedSkill } : null;
  }

  // ==================== TURN-BASED BATTLE 3D ENGINE ====================
  const battle = {
    active: false, busy: false, over: false, turn: "player",
    enemy: null, sourceMob: null, heroRig: null, petRig: null, enemyRig: null,
    heroLocalHome: new THREE.Vector3(-3.6, 0, 0.6),
    petLocalHome: new THREE.Vector3(-3.1, 0, -1.8),
    enemyLocalHome: new THREE.Vector3(3.6, 0, 0),
    heroWorld: new THREE.Vector3(196.4, 0, 200.6),
    petWorld: new THREE.Vector3(196.9, 0, 198.2),
    enemyWorld: new THREE.Vector3(203.6, 0, 200.0),
    camShake: 0, camZoom: 0, heroRecoil: 0, enemyRecoil: 0, actorAnim: null,
    chestObj: null, pendingLoot: null, chestOpened: false, chestDropT: 0, chestOpenT: 0,
  };
  let vfxList = [];

  function spawnFloatingText3D(text, pos, color = "#ffd25a", scale = 2.6) {
    const sp = makeLabelSprite(text, color, false); sp.position.copy(pos); sp.scale.set(scale, scale * 0.25, 1);
    vfxGroup.add(sp); vfxList.push({ obj: sp, kind: "float", life: 1.15, maxLife: 1.15, vy: 2.2 });
  }
  function spawnVfxBurst(pos, color = 0xff6622, count = 18) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color })); m.position.copy(pos);
      const a = Math.random() * Math.PI * 2, sp = 2.0 + Math.random() * 4.2;
      vfxGroup.add(m); vfxList.push({ obj: m, kind: "part", life: 0.72, maxLife: 0.72, vx: Math.cos(a) * sp, vy: 2.0 + Math.random() * 3.8, vz: Math.sin(a) * sp });
    }
  }
  function spawnSlashArc3D(pos, color = 0x5ceeff, flip = false) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.14, 10, 28, Math.PI * 1.15), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 }));
    arc.position.copy(pos); arc.rotation.set(0.35, flip ? Math.PI : 0, -0.7);
    vfxGroup.add(arc); vfxList.push({ obj: arc, kind: "slash", life: 0.36, maxLife: 0.36 });
  }
  function spawnFirePillars3D(centerPos) {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.75, 4.8, 16, 1, true), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff551a : 0xffaa22, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
      pil.position.set(centerPos.x + Math.cos(a) * 0.65, 2.2, centerPos.z + Math.sin(a) * 0.65);
      vfxGroup.add(pil); vfxList.push({ obj: pil, kind: "pillar", life: 0.65, maxLife: 0.65 });
    }
  }
  function spawnDomeExplosion3D(pos, color = 0xff621a) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 16), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.82 }));
    dome.position.copy(pos); vfxGroup.add(dome); vfxList.push({ obj: dome, kind: "dome", life: 0.62, maxLife: 0.62 });
  }
  function spawnShockwave3D(pos, color = 0xff7722) {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.65, 32), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    r.rotation.x = -Math.PI / 2; r.position.set(pos.x, 0.14, pos.z);
    vfxGroup.add(r); vfxList.push({ obj: r, kind: "ring", life: 0.6, maxLife: 0.6 });
  }
  function spawnLightningCage3D(targetPos) {
    for (let b = 0; b < 3; b++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: b === 0 ? 0xffffff : 0x52f2ff });
      for (let i = 0; i < 6; i++) {
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.45, 8), mat);
        seg.position.set((Math.random() - 0.5) * 0.8, 0.7 + i * 1.3, (Math.random() - 0.5) * 0.8);
        seg.rotation.z = (Math.random() - 0.5) * 0.45; g.add(seg);
      }
      g.position.set(targetPos.x + (b - 1) * 0.55, 0, targetPos.z);
      vfxGroup.add(g); vfxList.push({ obj: g, kind: "fade", life: 0.5, maxLife: 0.5 });
    }
    battleFlashLight.color.setHex(0x66e8ff); battleFlashLight.intensity = 6;
  }
  function spawnProjectile3D(fromPos, toPos, color, size, durationMs, onHit) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 16), new THREE.MeshBasicMaterial({ color }));
    const halo = new THREE.Mesh(new THREE.TorusGeometry(size * 1.35, size * 0.18, 8, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }));
    orb.add(halo); orb.position.copy(fromPos); vfxGroup.add(orb);
    vfxList.push({ obj: orb, kind: "proj", from: fromPos.clone(), to: toPos.clone(), life: durationMs / 1000, maxLife: durationMs / 1000, onHit });
  }

  function buildBattleArena3D(mob, isBoss = false) {
    while (battleGroup.children.length) battleGroup.remove(battleGroup.children[0]);
    const m = curMap();
    const floorCol = m.theme === "lava" ? 0x3b1a16 : (m.theme === "moon" ? 0x26324d : (m.theme === "desert" ? 0xa88255 : 0x566950));
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(9.0, 9.6, 0.6, 36), new THREE.MeshStandardMaterial({ color: floorCol, roughness: 0.85 }));
    floor.position.y = -0.3; floor.receiveShadow = true;
    const runeRing = new THREE.Mesh(new THREE.RingGeometry(7.0, 7.4, 40), new THREE.MeshBasicMaterial({ color: 0xffc845, side: THREE.DoubleSide, transparent: true, opacity: 0.68 }));
    runeRing.rotation.x = -Math.PI / 2; runeRing.position.y = 0.03;
    battleGroup.add(floor, runeRing);

    const pMat = new THREE.MeshStandardMaterial({ color: 0x6e685e, roughness: 0.85 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const px = Math.cos(a) * 8.4, pz = Math.sin(a) * 8.4;
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 3.3, 12), pMat); pil.position.set(px, 1.65, pz); pil.castShadow = true;
      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0xff7722 })); flame.position.set(px, 3.65, pz);
      battleGroup.add(pil, flame);
    }

    battle.heroRig = buildSmoothCharacter3D({ ...(HERO_ROLES[state.heroRole] || HERO_ROLES.dragon_knight), withWings: true });
    updateHeroWings(battle.heroRig);
    battle.heroRig.group.position.copy(battle.heroLocalHome); battle.heroRig.group.rotation.y = Math.PI / 2;
    battleGroup.add(battle.heroRig.group);

    battle.petRig = buildPet3D(state.pet3dId);
    battle.petRig.group.position.copy(battle.petLocalHome); battle.petRig.group.rotation.y = Math.PI / 2;
    battleGroup.add(battle.petRig.group);

    battle.enemyRig = buildMonster3D(mob, isBoss);
    battle.enemyRig.group.position.copy(battle.enemyLocalHome); battle.enemyRig.group.rotation.y = -Math.PI / 2;
    battleGroup.add(battle.enemyRig.group);
  }

  function updateBattleUI(msg) {
    if (!battle.enemy) return;
    const en = battle.enemy;
    document.getElementById("bu-pname").textContent = `${state.name} Lv.${state.level}`;
    document.getElementById("bu-php").style.width = `${Math.max(0, Math.round(state.hp / state.maxHp * 100))}%`;
    document.getElementById("bu-pmp").style.width = `${Math.max(0, Math.round(state.mp / state.maxMp * 100))}%`;
    document.getElementById("bu-ptxt").textContent = `HP ${state.hp}/${state.maxHp} • MP ${state.mp}`;
    document.getElementById("bu-ename").textContent = `${en.name} Lv.${en.level}`;
    document.getElementById("bu-ehp").style.width = `${Math.max(0, Math.round(en.hp / en.maxHp * 100))}%`;
    document.getElementById("bu-etxt").textContent = `HP ${en.hp} / ${en.maxHp}`;
    if (msg) document.getElementById("b-ticker").textContent = msg;
    const pill = document.getElementById("b-turn-pill");
    pill.className = "b-turn-pill" + (battle.turn === "player" ? " player" : "");
    pill.innerHTML = battle.over ? "SELESAI" : (battle.turn === "player" ? "GILIRAN<br>KAMU" : (battle.turn === "pet" ? "GILIRAN<br>PET 3D" : "GILIRAN<br>MUSUH"));
    document.querySelectorAll("#b-cmds button").forEach(b => { b.disabled = battle.busy || battle.over; });
  }

  function startBattleWithFieldMob(mobObj) {
    closeModal();
    pendingMob = null; pendingNpc = null;
    const t = mobObj.tpl;
    battle.sourceMob = mobObj;
    battle.chestObj = null; battle.pendingLoot = null; battle.chestOpened = false; battle.chestDropT = 0; battle.chestOpenT = 0;
    document.getElementById("b-cmds").style.display = "grid";
    const lb = document.getElementById("b-loot-bar"); if (lb) { lb.classList.remove("show"); lb.innerHTML = ""; }
    battle.enemy = { name: t.name, level: t.level, hp: t.hp_max, maxHp: t.hp_max, atk: t.atk_max, copper: t.copper_reward, exp: t.exp_reward };
    battle.active = true; battle.busy = false; battle.over = false; battle.turn = "player"; battle.actorAnim = null;
    buildBattleArena3D(battle.enemy, mobObj.isBoss);
    root.classList.add("in-battle");
    document.getElementById("battle-ui").classList.add("active");
    audio.playBgm(mobObj.isBoss ? "bgm_battle_boss" : "bgm_battle_normal");
    updateBattleUI(`⚔️ Bertemu ${battle.enemy.name} di ${curMap().name}! Giliran kamu.`);
  }

  function finishBattle(won) {
    battle.over = true; battle.busy = false; battle.actorAnim = null;
    if (won) {
      state.copper += battle.enemy.copper;
      audio.playSfx("cmb_victory");
      spawnDomeExplosion3D(battle.enemyWorld.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd25a);
      spawnVfxBurst(battle.enemyWorld.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd25a, 28);
      if (battle.enemyRig) battle.enemyRig.group.visible = false;

      const sm = battle.sourceMob;
      if (sm) {
        sm.alive = false;
        sm.group.visible = false;
        sm.respawnAt = sm.isQuest ? 0 : (performance.now() + sm.respawnSec * 1000);
        state.quests.forEach(q => {
          if (!q.active || q.claimed || q.prog >= q.need) return;
          if (q.cityQuest) {
            if (sm.isQuest && sm.questId === q.id) q.prog = Math.min(q.need, q.prog + 1);
          } else if (q.mapId === state.mapId) {
            if (q.id !== "q_boss" || sm.isBoss) q.prog = Math.min(q.need, q.prog + 1);
          }
        });
      }

      // Drop Peti Harta 3D langsung di Arena Battle
      const loot = rollLootDrop(sm);
      battle.pendingLoot = loot;
      battle.chestOpened = false;
      battle.chestDropT = 0;
      battle.chestOpenT = 0;
      battle.chestObj = buildTreasureChest3D(loot.tier);
      battle.chestObj.group.position.copy(battle.enemyLocalHome);
      battle.chestObj.group.rotation.y = -Math.PI / 2;
      battleGroup.add(battle.chestObj.group);
      setTimeout(() => audio.playSfx("sfx_loot_drop"), 180);

      // Cek & jalankan Animasi Level-Up 3D + Poin Stat/Skill Otomatis
      const lvRes = gainExpAndCheckLevelUp(battle.enemy.exp, true);
      const lvNote = lvRes ? ` • 🎉 LEVEL UP Lv.${lvRes.newLv} (+${lvRes.gainedStat} Stat)` : "";
      updateBattleUI(`🏆 MENANG! +${battle.enemy.copper.toLocaleString()} Copper, +${battle.enemy.exp} EXP${lvNote} — Peti ${loot.label} jatuh!`);

      document.getElementById("b-cmds").style.display = "none";
      const lb = document.getElementById("b-loot-bar");
      if (lb) {
        lb.innerHTML = `<div style="text-align:center;font-size:11.5px;font-weight:900;color:#ffe875">🎁 Peti Harta ${loot.label} (${loot.items.length} item + ${loot.copper}🪙${loot.gold ? ` + ${loot.gold}🍃` : ""})</div>` +
          `<div class="loot-btns">` +
          `<button class="b-btn atk" onclick="PVTK.openBattleChest()">🎁 Buka Peti 3D<small>Ambil Sekarang</small></button>` +
          `<button class="b-btn" onclick="PVTK.leaveChestToMap()">🗺️ Biarkan di Map<small>Ambil Nanti</small></button>` +
          `</div>`;
        lb.classList.add("show");
      }
      saveState(); refreshHud(); guard.report("battle_win");
    } else {
      state.hp = Math.max(1000, Math.floor(state.maxHp * 0.5));
      audio.playSfx("cmb_defeat");
      updateBattleUI("💀 Kalah! Kembali ke map untuk pemulihan...");
      setTimeout(() => exitBattle3D(), 1850);
    }
  }

  function exitBattle3D() {
    if (battle.chestObj) { battleGroup.remove(battle.chestObj.group); battle.chestObj = null; }
    battle.pendingLoot = null; battle.chestOpened = false;
    document.getElementById("b-cmds").style.display = "grid";
    const lb = document.getElementById("b-loot-bar"); if (lb) { lb.classList.remove("show"); lb.innerHTML = ""; }
    battle.active = false; battle.busy = false; battle.over = false; battle.actorAnim = null; battle.sourceMob = null;
    safeGraceUntil = performance.now() + 3500;
    root.classList.remove("in-battle");
    document.getElementById("battle-ui").classList.remove("active");
    audio.playBgm(curMap().bgm || "bgm_town");
    refreshHud();
  }

  function runEnemyTurn3D() {
    if (!battle.active || battle.over) return;
    battle.turn = "enemy";
    updateBattleUI(`👹 ${battle.enemy.name} menerjang maju menyerang balik!`);
    battle.actorAnim = {
      actor: "enemy", mode: "lunge", t: 0, dur: 0.9, hitDone: false,
      onHit: () => {
        const dmg = state.gmGod ? 1 : Math.max(55, Math.floor(battle.enemy.atk * (0.85 + Math.random() * 0.3)));
        state.hp = Math.max(0, state.hp - dmg);
        battle.camShake = 0.45; battle.heroRecoil = 1.0;
        battleFlashLight.color.setHex(0xff3344); battleFlashLight.intensity = 5;
        audio.playSfx("mob_boss_atk_1"); audio.playSfx("cmb_player_hurt");
        const hitPos = battle.heroWorld.clone().add(new THREE.Vector3(0, 1.15, 0));
        spawnSlashArc3D(hitPos, 0xff3b4a, true); spawnVfxBurst(hitPos, 0xff424e, 18); spawnShockwave3D(hitPos, 0xff424e);
        spawnFloatingText3D(`-${dmg}`, hitPos.clone().add(new THREE.Vector3(0, 1.3, 0)), "#ff6b78", 2.7);
        if (state.hp <= 0) return finishBattle(false);
        updateBattleUI(`💥 ${battle.enemy.name} menebas -${dmg} HP!`);
      },
      onEnd: () => { if (!battle.over) { battle.turn = "player"; battle.busy = false; updateBattleUI("⚔️ Giliran kamu! Pilih serangan 3D."); } },
    };
  }

  function runPetTurn3D() {
    if (!battle.active || battle.over) return;
    battle.turn = "pet";
    updateBattleUI(`🐉 ${state.pet.name} melesat menyerang musuh!`);
    battle.actorAnim = {
      actor: "pet", mode: "lunge", t: 0, dur: 0.85, hitDone: false,
      onHit: () => {
        const dmg = state.gmOneHit ? battle.enemy.hp : Math.floor(state.pet.bonusAtk * 1.55);
        battle.enemy.hp = Math.max(0, battle.enemy.hp - dmg);
        battle.camShake = 0.28; battle.enemyRecoil = 0.85;
        audio.playSfx("skill_ice_1");
        const hitPos = battle.enemyWorld.clone().add(new THREE.Vector3(0, 1.35, 0));
        spawnVfxBurst(hitPos, 0x4affff, 18); spawnShockwave3D(hitPos, 0x4affff);
        spawnFloatingText3D(`PET -${dmg}`, hitPos.clone().add(new THREE.Vector3(0, 1.4, 0)), "#52f2ff", 2.6);
        if (battle.enemy.hp <= 0) return finishBattle(true);
        updateBattleUI(`✨ Serangan Pet 3D menghasilkan -${dmg} HP!`);
      },
      onEnd: () => { if (!battle.over) runEnemyTurn3D(); },
    };
  }

  // ==================== KONTROL OVERWORLD (TAP NPC, TAP MUSUH 3D, TAP TANAH) ====================
  let camYaw = 0, camPitch = 0.7, camDist = 14.2;
  let targetX = state.gx + 0.5, targetZ = state.gy + 0.5, pendingNpc = null, pendingMob = null, pendingChest = null;
  let dragStart = null, dragging = false, walkTime = 0;
  const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();

  canvas.addEventListener("pointerdown", (e) => {
    if (battle.active) return;
    audio.playBgm(curMap().bgm || "bgm_town");
    dragStart = { x: e.clientX, y: e.clientY, yaw: camYaw, pitch: camPitch };
    dragging = false;
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragStart || battle.active) return;
    const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 10) dragging = true;
    if (dragging) {
      camYaw = dragStart.yaw - dx * 0.0075;
      camPitch = Math.max(0.32, Math.min(1.25, dragStart.pitch + dy * 0.0055));
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    const wasDrag = dragging; dragStart = null; dragging = false;
    if (wasDrag || !groundMesh || battle.active) return;
    const r = canvas.getBoundingClientRect();
    ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);

    // 0. Tap Peti Harta 3D di Map -> jalan mendekat & buka peti!
    const chestHits = raycaster.intersectObjects(
      worldChests.filter(c => c.mapId === state.mapId && c.openState === "closed").map(c => c.hitBox),
      false
    );
    if (chestHits.length) {
      const ch = chestHits[0].object.userData.chest;
      audio.playSfx("sfx_ui_select");
      pendingChest = ch; pendingMob = null; pendingNpc = null;
      targetX = ch.x; targetZ = ch.z;
      targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
      showToast(`Menuju Peti ${ch.loot.label}...`);
      return;
    }

    // 1. Tap Musuh 3D di Map -> jalan mendekat & masuk Battle 3D!
    const aliveHits = raycaster.intersectObjects(fieldMobs.filter(m => m.alive).map(m => m.hitBox), false);
    if (aliveHits.length) {
      const mob = aliveHits[0].object.userData.mob;
      audio.playSfx("sfx_ui_select");
      pendingMob = mob; pendingNpc = null;
      targetX = mob.group.position.x; targetZ = mob.group.position.z;
      targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
      showToast(`Menuju ${mob.tpl.name}...`);
      return;
    }

    // 2. Tap NPC 3D
    const npcHits = raycaster.intersectObjects(npcItems.map(x => x.hitBox), false);
    if (npcHits.length) {
      const ud = npcHits[0].object.userData;
      audio.playSfx("sfx_ui_select");
      pendingNpc = ud; pendingMob = null;
      targetX = ud.gx + 0.5; targetZ = ud.gy + 1.65;
      targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
      return;
    }

    // 3. Tap Tanah 3D
    const gHits = raycaster.intersectObject(groundMesh, false);
    if (gHits.length) {
      const pt = gHits[0].point; pendingNpc = null; pendingMob = null; pendingChest = null;
      if (!isBlocked(Math.floor(pt.x), Math.floor(pt.z))) {
        targetX = Math.max(2, Math.min(curMap().cols - 2, pt.x));
        targetZ = Math.max(2, Math.min(curMap().rows - 2, pt.z));
        targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
      } else showToast("Terhalang pilar/bangunan 3D!");
    }
  });

  function resize() {
    const rect = root.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width)), h = Math.max(320, Math.floor(rect.height));
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize); resize();

  const curMap = () => MAPS[state.mapId] || MAPS[1000];
  const mapNpcs = () => db.npcs.filter(n => n.map_id === state.mapId);
  const isBlocked = (gx, gy) => {
    const m = curMap();
    return gx < 2 || gy < 2 || gx >= m.cols - 2 || gy >= m.rows - 2 || m.props.some(([px, py]) => px === gx && py === gy);
  };

  function paintHudAtlasIcons() {
    if (!db.props || !db.props.hud_frames || !db.props.hud_frames["206"]) return;
    const frames206 = db.props.hud_frames["206"], im = getImg("assets/common/206.png");
    const run = () => {
      document.querySelectorAll("canvas.ic-cv[data-atlas='206']").forEach(cv => {
        const fid = parseInt(cv.dataset.fid, 10), full = cv.dataset.full === "1";
        const fr = frames206.find(f => f.id === fid); if (!fr) return;
        const srcH = full ? fr.h : Math.max(18, Math.floor(fr.h * 0.72));
        cv.width = fr.w; cv.height = srcH;
        const c = cv.getContext("2d"); c.imageSmoothingEnabled = true;
        c.clearRect(0, 0, cv.width, cv.height);
        c.drawImage(im, fr.x, fr.y, fr.w, srcH, 0, 0, fr.w, srcH);
      });
    };
    if (im.complete && im.naturalWidth > 0) run(); else im.addEventListener("load", run);
  }
  function renderPixelCp() {
    const cv = document.getElementById("hud-cp-cv");
    if (!cv || !db.props || !db.props.hud_frames) return;
    const imLbl = getImg("assets/common/237.png"), imDig = getImg("assets/common/238.png");
    const digs = db.props.hud_frames["238"] || [];
    const drawCp = () => {
      if (!imLbl.complete || !imDig.complete || !digs.length) return;
      const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
      c.clearRect(0, 0, cv.width, cv.height);
      c.drawImage(imLbl, 0, 0, 34, 20, 0, 0, 34, 20);
      let x = 35;
      for (const ch of String(state.cp)) {
        const f = digs[parseInt(ch, 10)];
        if (f) { c.drawImage(imDig, f.x, f.y, f.w, f.h, x, 4, f.w + 1, f.h + 1); x += f.w + 2; }
      }
    };
    drawCp(); imLbl.addEventListener("load", drawCp); imDig.addEventListener("load", drawCp);
  }

  async function loadAllData() {
    const [reg, props, npcs, mobs, skills, petSk, gear, evs, daily, drops, expC] = await Promise.all([
      fetchJson("assets/data/npc_3d_registry.json"),
      fetchJson("assets/data/apk_properties.json"),
      fetchJson("assets/data/db/npcs_master.json"),
      fetchJson("assets/data/db/monsters_master.json"),
      fetchJson("assets/data/db/skills_master.json"),
      fetchJson("assets/data/db/pet_skills_master.json"),
      fetchJson("assets/data/db/admin_gear_catalog.json"),
      fetchJson("assets/data/db/world_events.json"),
      fetchJson("assets/data/db/daily_login_rewards.json"),
      fetchJson("assets/data/db/drop_table.json"),
      fetchJson("assets/data/db/exp_curve.json"),
    ]);
    db.registry = reg; db.props = props;
    if (Array.isArray(npcs)) {
      db.npcs = npcs.map(n => ({
        map_id: +n.map_id, id: +n.npc_id, type: +n.npc_type, name: n.name || "NPC",
        gx: +n.gx || 15, gy: +n.gy || 15, welcome: n.welcome || "", talk_detail: n.talk_detail || "",
        topic: n.topic || "", icon1: +n.icon1 || 541,
        jump: +n.npc_type === 3 && +n.jump_map_id > 0 ? [+n.jump_map_id, +n.jump_gx || 15, +n.jump_gy || 15] : null,
        shopId: +n.npc_type === 2 ? Math.max(1, +n.jump_map_id || 1) : 0,
      }));
    }
    if (Array.isArray(mobs)) db.monsters = mobs;
    if (Array.isArray(skills)) db.skills = skills;
    if (Array.isArray(petSk)) db.petSkills = petSk;
    if (Array.isArray(gear)) db.adminGear = gear;
    if (Array.isArray(evs)) db.events = evs;
    if (Array.isArray(daily)) db.daily = daily;
    if (Array.isArray(drops)) db.dropTable = drops;
    if (Array.isArray(expC)) db.expCurve = expC;
    syncWorldChestsFromState();

    rebuildOverworldHero();
    rebuildOverworldPet();
    buildMap3D();
    paintHudAtlasIcons();
    renderPixelCp();
    refreshHud();
    addChat("[v7 MMORPG]", `24 NPC tersinkron gambar APK! Musuh 3D spawn di Desa Timur/Barat & Altar Naga.`);
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(OLD_SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(state, parsed);
        if (typeof state.skillPts !== "number") state.skillPts = 10;
        if (!Array.isArray(state.savedChests)) state.savedChests = [];
        if (!Array.isArray(state.quests) || state.quests.length < 5) state.quests = JSON.parse(JSON.stringify(DEFAULT_QUESTS));
      }
      targetX = state.gx + 0.5; targetZ = state.gy + 0.5;
    } catch {}
  }
  function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch {} }

  // ==================== LOOP 60 FPS (IDLE + ROAMING FIELD MOBS + BATTLE 3D) ====================
  let lastT = performance.now(), lastMm = 0, lastGuard = 0;

  function animateSmoothIdle(rig, tSec, seed = 0) {
    if (!rig || !rig.upperBody) return;
    const s = tSec * 2.4 + seed;
    rig.upperBody.position.y = 0.54 + Math.sin(s) * 0.025;
    rig.upperBody.scale.y = 1 + Math.sin(s) * 0.018;
    rig.headGrp.rotation.y = Math.sin(tSec * 0.85 + seed) * 0.24;
    rig.leftArm.rotation.z = 0.08 + Math.sin(s) * 0.06;
    rig.rightArm.rotation.z = -0.08 - Math.sin(s) * 0.06;
    if (rig.capeMesh) rig.capeMesh.rotation.x = 0.14 + Math.sin(tSec * 3.1 + seed) * 0.09;
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    const tSec = now / 1000;
    lastT = now;

    if (battleFlashLight.intensity > 0) battleFlashLight.intensity = Math.max(0, battleFlashLight.intensity - dt * 16);

    for (let i = vfxList.length - 1; i >= 0; i--) {
      const v = vfxList[i]; v.life -= dt;
      if (v.life <= 0) { vfxGroup.remove(v.obj); vfxList.splice(i, 1); if (v.onHit) v.onHit(); continue; }
      const p = 1 - v.life / v.maxLife;
      if (v.kind === "proj") { v.obj.position.lerpVectors(v.from, v.to, p); v.obj.position.y += Math.sin(p * Math.PI) * 1.1; v.obj.rotation.y += dt * 9; }
      else if (v.kind === "part") { v.obj.position.x += v.vx * dt; v.obj.position.y += v.vy * dt; v.obj.position.z += v.vz * dt; v.vy -= 9.5 * dt; v.obj.scale.setScalar(Math.max(0.05, 1 - p)); }
      else if (v.kind === "ring") { v.obj.scale.setScalar(1 + p * 7.2); v.obj.material.opacity = 1 - p; }
      else if (v.kind === "slash") { v.obj.scale.setScalar(0.75 + p * 1.35); v.obj.rotation.z += dt * 10; v.obj.material.opacity = 1 - p; }
      else if (v.kind === "dome") { v.obj.scale.setScalar(0.6 + p * 4.2); v.obj.material.opacity = (1 - p) * 0.8; }
      else if (v.kind === "pillar") { v.obj.scale.set(1 + p * 0.6, 1 + Math.sin(p * Math.PI) * 0.5, 1 + p * 0.6); v.obj.rotation.y += dt * 8; v.obj.material.opacity = 1 - p; }
      else if (v.kind === "float") { v.obj.position.y += v.vy * dt; v.obj.material.opacity = Math.min(1, v.life * 2); }
      else if (v.kind === "fade") { v.obj.scale.x = 1 - p * 0.5; }
      else if (v.kind === "lvl_pillar") {
        v.obj.scale.set(1 + p * 0.45, 1 + Math.sin(p * Math.PI) * 0.35, 1 + p * 0.45);
        v.obj.rotation.y += dt * 4.5;
        v.obj.material.opacity = (1 - p) * 0.62;
      } else if (v.kind === "lvl_orb") {
        const ang = v.angle + p * Math.PI * 3.8;
        const rad = 0.72 + Math.sin(p * Math.PI) * 0.52;
        v.obj.position.set(v.base.x + Math.cos(ang) * rad, v.base.y + p * 3.4, v.base.z + Math.sin(ang) * rad);
        v.obj.scale.setScalar(Math.max(0.15, 1 - p * 0.75));
        v.obj.rotation.y += dt * 8;
      } else if (v.kind === "coin") {
        v.obj.position.x += v.vx * dt; v.obj.position.y += v.vy * dt; v.obj.position.z += v.vz * dt;
        v.vy -= 10.5 * dt;
        if (v.obj.position.y < 0.14) { v.obj.position.y = 0.14; v.vy = Math.abs(v.vy) * 0.48; v.vx *= 0.72; v.vz *= 0.72; }
        v.obj.rotation.y += dt * 11;
      }
    }

    if (battle.active) {
      const flap = Math.sin(now / 135) * 0.48;
      if (battle.heroRig) { animateSmoothIdle(battle.heroRig, tSec, 0); battle.heroRig.wingPivotL.rotation.y = 0.25 + flap; battle.heroRig.wingPivotR.rotation.y = -0.25 - flap; }
      if (battle.enemyRig && battle.enemyRig.upperBody) animateSmoothIdle(battle.enemyRig, tSec, 2.2);
      if (heroLvlAnimT > 0 && battle.heroRig) {
        heroLvlAnimT = Math.max(0, heroLvlAnimT - dt);
        const k = Math.sin((heroLvlAnimT / 1.15) * Math.PI);
        battle.heroRig.group.position.y = k * 0.75;
        battle.heroRig.leftArm.rotation.x = -2.3 * k;
        battle.heroRig.rightArm.rotation.x = -2.3 * k;
      }
      if (battle.chestObj) {
        const ch = battle.chestObj;
        if (battle.chestDropT < 1) {
          battle.chestDropT = Math.min(1, battle.chestDropT + dt * 1.45);
          const t = battle.chestDropT;
          const bounce = t < 0.55 ? Math.sin((t / 0.55) * Math.PI) * 2.1 : (t < 0.82 ? Math.sin(((t - 0.55) / 0.27) * Math.PI) * 0.65 : Math.sin(((t - 0.82) / 0.18) * Math.PI) * 0.22);
          ch.bodyPivot.position.y = bounce;
          ch.bodyPivot.scale.setScalar(0.55 + Math.min(0.45, t * 0.65));
        } else {
          ch.bodyPivot.position.y = 0;
          ch.bodyPivot.scale.setScalar(1);
        }
        if (battle.chestOpened && battle.chestOpenT < 1) {
          battle.chestOpenT = Math.min(1, battle.chestOpenT + dt * 2.6);
          ch.lidPivot.rotation.x = -battle.chestOpenT * 1.95;
        }
        ch.ring.rotation.z = tSec * 1.6;
        ch.beam.material.opacity = 0.2 + Math.sin(tSec * 4) * 0.08;
      }
      if (battle.enemyRig && battle.enemyRig.wingL) { battle.enemyRig.wingL.rotation.z = flap * 0.85; battle.enemyRig.wingR.rotation.z = -flap * 0.85; }
      if (battle.petRig) { battle.petRig.group.position.y = Math.sin(tSec * 4.5) * 0.14; if (battle.petRig.wingL) { battle.petRig.wingL.rotation.z = flap; battle.petRig.wingR.rotation.z = -flap; } }

      const a = battle.actorAnim;
      if (a) {
        a.t += dt; const p = Math.min(1, a.t / a.dur);
        if (a.actor === "hero" && battle.heroRig) {
          if (a.mode === "melee") {
            const tl = new THREE.Vector3(1.5, 0, 0.15);
            if (p < 0.36) { const k = p / 0.36; battle.heroRig.group.position.lerpVectors(battle.heroLocalHome, tl, k); battle.heroRig.group.position.y = Math.sin(k * Math.PI) * 0.75; battle.heroRig.rightArm.rotation.x = -2.4 * k; battle.heroRig.upperBody.rotation.x = 0.28 * k; }
            else if (p < 0.6) { const k = (p - 0.36) / 0.24; battle.heroRig.group.position.copy(tl); battle.heroRig.rightArm.rotation.x = -2.4 + k * 3.5; battle.heroRig.upperBody.rotation.y = -0.5 + k * 1.2; if (!a.hitDone && k > 0.35) { a.hitDone = true; if (a.onHit) a.onHit(); } }
            else { const k = (p - 0.6) / 0.4; battle.heroRig.group.position.lerpVectors(tl, battle.heroLocalHome, k); battle.heroRig.group.position.y = Math.sin(k * Math.PI) * 0.55; battle.heroRig.upperBody.rotation.y = (1 - k) * 0.7; battle.heroRig.upperBody.rotation.x = 0; }
          } else if (a.mode === "cast") {
            battle.heroRig.group.position.copy(battle.heroLocalHome); battle.heroRig.group.position.y = Math.sin(p * Math.PI) * 0.85;
            battle.heroRig.leftArm.rotation.x = -2.1 * Math.sin(p * Math.PI); battle.heroRig.rightArm.rotation.x = -2.1 * Math.sin(p * Math.PI);
            battle.camZoom = Math.sin(p * Math.PI) * 2.2;
            if (!a.hitDone && p > 0.42) { a.hitDone = true; if (a.onHit) a.onHit(); }
          }
        } else if (a.actor === "pet" && battle.petRig) {
          const sp = new THREE.Vector3(1.5, 0.9, -0.4);
          if (p < 0.45) battle.petRig.group.position.lerpVectors(battle.petLocalHome, sp, p / 0.45);
          else { if (!a.hitDone) { a.hitDone = true; if (a.onHit) a.onHit(); } battle.petRig.group.position.lerpVectors(sp, battle.petLocalHome, (p - 0.45) / 0.55); }
        } else if (a.actor === "enemy" && battle.enemyRig) {
          const sp = new THREE.Vector3(-1.3, 0, 0.35);
          if (p < 0.42) { const k = p / 0.42; battle.enemyRig.group.position.lerpVectors(battle.enemyLocalHome, sp, k); battle.enemyRig.group.position.y = Math.sin(k * Math.PI) * 0.55; if (battle.enemyRig.rightArm) battle.enemyRig.rightArm.rotation.x = -2.2 * k; }
          else if (p < 0.62) { const k = (p - 0.42) / 0.2; battle.enemyRig.group.position.copy(sp); if (battle.enemyRig.rightArm) battle.enemyRig.rightArm.rotation.x = -2.2 + k * 3.4; if (!a.hitDone && k > 0.3) { a.hitDone = true; if (a.onHit) a.onHit(); } }
          else { battle.enemyRig.group.position.lerpVectors(sp, battle.enemyLocalHome, (p - 0.62) / 0.38); }
        }
        if (p >= 1) {
          if (battle.heroRig) { battle.heroRig.group.position.copy(battle.heroLocalHome); battle.heroRig.upperBody.rotation.set(0, 0, 0); }
          if (battle.petRig) battle.petRig.group.position.copy(battle.petLocalHome);
          if (battle.enemyRig) battle.enemyRig.group.position.copy(battle.enemyLocalHome);
          battle.camZoom = 0; const cb = a.onEnd; battle.actorAnim = null; if (cb) cb();
        }
      }
      if (battle.enemyRecoil > 0 && battle.enemyRig) { battle.enemyRecoil = Math.max(0, battle.enemyRecoil - dt * 3.2); battle.enemyRig.group.position.x = battle.enemyLocalHome.x + Math.sin(battle.enemyRecoil * Math.PI) * 1.15; }
      if (battle.heroRecoil > 0 && battle.heroRig) { battle.heroRecoil = Math.max(0, battle.heroRecoil - dt * 3.2); battle.heroRig.group.position.x = battle.heroLocalHome.x - Math.sin(battle.heroRecoil * Math.PI) * 0.95; }

      const sway = Math.sin(now / 1700) * 1.25;
      const sx = battle.camShake > 0 ? (Math.random() - 0.5) * battle.camShake : 0;
      const sy = battle.camShake > 0 ? (Math.random() - 0.5) * battle.camShake : 0;
      battle.camShake = Math.max(0, battle.camShake - dt * 1.9);
      camera.position.set(199.6 + sway + sx, 4.9 - battle.camZoom * 0.3 + sy, 211.2 - battle.camZoom);
      camera.lookAt(200.2, 1.35, 200.0);
    } else {
      if (!heroRoot.position.x && !heroRoot.position.z) heroRoot.position.set(state.gx + 0.5, 0, state.gy + 0.5);

      if (pendingChest && pendingChest.openState === "closed" && pendingChest.mapId === state.mapId) {
        targetX = pendingChest.x; targetZ = pendingChest.z;
      }
      if (pendingMob && pendingMob.alive) {
        targetX = pendingMob.group.position.x; targetZ = pendingMob.group.position.z;
      }

      const dx = targetX - heroRoot.position.x, dz = targetZ - heroRoot.position.z, dist = Math.hypot(dx, dz);
      if (heroRig) {
        if (pendingChest && pendingChest.openState === "closed" && dist < 1.65) {
          const ch = pendingChest; pendingChest = null; targetRing.visible = false;
          openWorldChest3D(ch);
        } else if (pendingMob && pendingMob.alive && dist < 1.65) {
          const mob = pendingMob; pendingMob = null; targetRing.visible = false;
          startBattleWithFieldMob(mob);
        } else if (dist > 0.14) {
          const step = Math.min(6.2 * dt, dist);
          const nx = heroRoot.position.x + (dx / dist) * step, nz = heroRoot.position.z + (dz / dist) * step;
          if (!isBlocked(Math.floor(nx), Math.floor(nz))) {
            heroRoot.position.x = nx; heroRoot.position.z = nz;
            state.gx = Math.floor(nx); state.gy = Math.floor(nz);
            heroRig.group.rotation.y = Math.atan2(dx, dz);
            walkTime += dt * 12;
            heroRig.leftLeg.rotation.x = Math.sin(walkTime) * 0.72;
            heroRig.rightLeg.rotation.x = -Math.sin(walkTime) * 0.72;
            heroRig.leftArm.rotation.x = -Math.sin(walkTime) * 0.55;
            heroRig.rightArm.rotation.x = Math.sin(walkTime) * 0.45;
            heroRig.upperBody.position.y = 0.54 + Math.abs(Math.sin(walkTime)) * 0.06;
            if (now - lastGuard > 1200) { lastGuard = now; guard.report("move"); }
          } else { targetX = heroRoot.position.x; targetZ = heroRoot.position.z; targetRing.visible = false; }
        } else {
          targetRing.visible = false;
          heroRig.leftLeg.rotation.x *= 0.82; heroRig.rightLeg.rotation.x *= 0.82;
          animateSmoothIdle(heroRig, tSec, 0);
          if (pendingNpc) { const n = pendingNpc; pendingNpc = null; interactNpc(n); }
        }
        if (heroLvlAnimT > 0) {
          heroLvlAnimT = Math.max(0, heroLvlAnimT - dt);
          const k = Math.sin((heroLvlAnimT / 1.15) * Math.PI);
          heroRig.group.position.y = k * 0.72;
          heroRig.leftArm.rotation.x = -2.2 * k;
          heroRig.rightArm.rotation.x = -2.2 * k;
        } else {
          heroRig.group.position.y = 0;
        }
        const flap = Math.sin(now / 150) * 0.42;
        heroRig.wingPivotL.rotation.y = 0.25 + flap;
        heroRig.wingPivotR.rotation.y = -0.25 - flap;
      }

      // Animasi Idle & FX 24 NPC 3D
      npcItems.forEach(item => {
        if (item.rig) animateSmoothIdle(item.rig, tSec, item.seed);
        if (item.fx) {
          item.fx.ring.rotation.z = tSec * 0.9 + item.seed;
          item.fx.orbs.forEach((o, i) => {
            const a = tSec * 1.8 + item.seed + (i * Math.PI * 2 / 3);
            o.position.set(Math.cos(a) * 0.65, 0.7 + Math.sin(tSec * 2.5 + i) * 0.45, Math.sin(a) * 0.65);
          });
        }
      });

      // Patroli, Idle, Respawn & Proximity Aggro Musuh 3D di Map!
      for (const mob of fieldMobs) {
        if (!mob.alive) {
          if (mob.respawnAt > 0 && now >= mob.respawnAt) {
            mob.alive = true; mob.respawnAt = 0;
            mob.group.position.set(mob.homeX, 0, mob.homeZ);
            mob.group.visible = true;
            spawnShockwave3D(mob.group.position, mob.isBoss ? 0xd938ff : 0xff424e);
          }
          continue;
        }
        // Animasi musuh 3D
        if (mob.rig.upperBody) animateSmoothIdle(mob.rig, tSec, mob.seed);
        if (mob.rig.wingL) { const fl = Math.sin(now / 145 + mob.seed) * 0.45; mob.rig.wingL.rotation.z = fl; mob.rig.wingR.rotation.z = -fl; }
        mob.ring.rotation.z = tSec * 1.2 + mob.seed;

        // Patroli ringan untuk mob non-boss
        if (!mob.isBoss) {
          if (now > mob.nextPatrol) {
            mob.nextPatrol = now + 2600 + Math.random() * 2800;
            const ang = Math.random() * Math.PI * 2, rad = 0.8 + Math.random() * 2.0;
            mob.targetX = mob.homeX + Math.cos(ang) * rad;
            mob.targetZ = mob.homeZ + Math.sin(ang) * rad;
          }
          const mdx = mob.targetX - mob.group.position.x, mdz = mob.targetZ - mob.group.position.z;
          const md = Math.hypot(mdx, mdz);
          if (md > 0.12) {
            const ms = Math.min(1.65 * dt, md);
            mob.group.position.x += (mdx / md) * ms;
            mob.group.position.z += (mdz / md) * ms;
            mob.rig.group.rotation.y = Math.atan2(mdx, mdz);
            if (mob.rig.leftLeg) {
              mob.rig.leftLeg.rotation.x = Math.sin(tSec * 7 + mob.seed) * 0.5;
              mob.rig.rightLeg.rotation.x = -Math.sin(tSec * 7 + mob.seed) * 0.5;
            }
          }
        } else {
          // Boss menghadap ke Hero
          mob.rig.group.rotation.y = Math.atan2(heroRoot.position.x - mob.group.position.x, heroRoot.position.z - mob.group.position.z);
        }

        // Auto-Encounter saat Hero menyentuh radius musuh 3D
        const hDist = Math.hypot(heroRoot.position.x - mob.group.position.x, heroRoot.position.z - mob.group.position.z);
        if (hDist < (mob.isBoss ? 1.8 : 1.25) && now > safeGraceUntil && !battle.active) {
          startBattleWithFieldMob(mob);
          break;
        }
      }

      // Animasi & Proximity Pickup Peti Harta 3D di Overworld
      for (let i = worldChests.length - 1; i >= 0; i--) {
        const ch = worldChests[i];
        if (ch.mapId !== state.mapId) { ch.rig.group.visible = false; continue; }
        ch.rig.group.visible = true;
        if (ch.dropT < 1) {
          ch.dropT = Math.min(1, ch.dropT + dt * 1.45);
          const t = ch.dropT;
          const b = t < 0.55 ? Math.sin((t / 0.55) * Math.PI) * 1.8 : Math.sin(((t - 0.55) / 0.45) * Math.PI) * 0.45;
          ch.rig.bodyPivot.position.y = b;
        } else {
          ch.rig.bodyPivot.position.y = ch.openState === "closed" ? Math.sin(tSec * 3 + i) * 0.05 : 0;
        }
        ch.rig.ring.rotation.z = tSec * 1.4 + i;
        ch.rig.beam.material.opacity = ch.openState === "closed" ? (0.2 + Math.sin(tSec * 3.8 + i) * 0.07) : 0.08;
        if (ch.openState === "closed") {
          const cd = Math.hypot(heroRoot.position.x - ch.x, heroRoot.position.z - ch.z);
          if (cd < 1.35 && now > safeGraceUntil) openWorldChest3D(ch);
        } else {
          ch.openT = Math.min(1, ch.openT + dt * 2.6);
          ch.rig.lidPivot.rotation.x = -ch.openT * 1.95;
          ch.fadeT -= dt;
          if (ch.fadeT <= 0) {
            lootGroup.remove(ch.rig.group);
            worldChests.splice(i, 1);
          }
        }
      }

      heroDiamond.rotation.y += dt * 2.4; heroDiamond.position.y = 2.48 + Math.sin(tSec * 3.5) * 0.09;
      portalRings.forEach(r => { r.rotation.z += dt * 2.2; });

      const hy = heroRig ? heroRig.group.rotation.y : 0;
      state.pet.x += (heroRoot.position.x - Math.sin(hy) * 1.4 - 0.6 - state.pet.x) * Math.min(1, dt * 4.5);
      state.pet.z += (heroRoot.position.z - Math.cos(hy) * 1.4 - state.pet.z) * Math.min(1, dt * 4.5);
      petRoot.position.set(state.pet.x, Math.sin(tSec * 4.2) * 0.08, state.pet.z);
      petRoot.rotation.y = hy;
      if (petRig && petRig.wingL) { const fl = Math.sin(now / 145) * 0.42; petRig.wingL.rotation.z = fl; petRig.wingR.rotation.z = -fl; }

      camera.position.set(
        heroRoot.position.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist,
        1.5 + Math.sin(camPitch) * camDist,
        heroRoot.position.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist
      );
      camera.lookAt(heroRoot.position.x, 1.0, heroRoot.position.z);

      if (now - lastMm > 140) {
        lastMm = now;
        const m = curMap();
        document.getElementById("hud-coord").textContent = `${state.gx} ${state.gy}`;
        mmCtx.fillStyle = "#8a7d65"; mmCtx.fillRect(0, 0, 84, 80);
        mmCtx.fillStyle = "#a89b80"; mmCtx.fillRect(6, 6, 72, 68);
        const sxm = 84 / m.cols, sym = 80 / m.rows;
        mmCtx.fillStyle = "#4d4536"; m.props.forEach(([x, y]) => mmCtx.fillRect(x * sxm, y * sym, 3, 3));
        mmCtx.fillStyle = "#ff9900"; npcItems.forEach(n => mmCtx.fillRect(n.gx * sxm - 1, n.gy * sym - 1, 3, 3));
        // Titik Merah = Musuh Liar, Ungu = Boss, Kuning = Musuh Quest!
        fieldMobs.filter(mb => mb.alive).forEach(mb => {
          mmCtx.fillStyle = mb.isQuest ? "#ffe84d" : (mb.isBoss ? "#f052ff" : "#ff2e3b");
          mmCtx.fillRect(mb.group.position.x * sxm - 2, mb.group.position.z * sym - 2, mb.isBoss ? 5 : 4, mb.isBoss ? 5 : 4);
        });
        worldChests.filter(c => c.mapId === state.mapId && c.openState === "closed").forEach(c => {
          mmCtx.fillStyle = "#ffe84d"; mmCtx.fillRect(c.x * sxm - 2.5, c.z * sym - 2.5, 5, 5);
          mmCtx.fillStyle = "#fff"; mmCtx.fillRect(c.x * sxm - 1, c.z * sym - 1, 2, 2);
        });
        mmCtx.fillStyle = "#29d8ff"; mmCtx.fillRect(state.gx * sxm - 2, state.gy * sym - 2, 5, 5);
      }
    }

    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  // ==================== UI & AKSI GAME ====================
  function openCustom(title, html) {
    audio.playSfx("sfx_ui_click");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = html;
    document.getElementById("modal-bg").classList.add("open");
  }
  function closeModal() { audio.playSfx("sfx_ui_back"); document.getElementById("modal-bg").classList.remove("open"); }
  function addChat(from, text) {
    state.chat.push({ from, text }); if (state.chat.length > 40) state.chat.shift();
    document.getElementById("chat-ticker").innerHTML = state.chat.slice(-2)
      .map(c => `<div class="chat-line"><b style="color:#ffd25a">${c.from}:</b> ${c.text}</div>`).join("");
  }
  let toastT = null;
  function showToast(msg) {
    const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2300);
  }
  function refreshHud() {
    const m = curMap();
    document.getElementById("hud-lv").textContent = state.level;
    document.getElementById("hud-vip").textContent = `V${state.vip}`;
    document.getElementById("hud-map").textContent = m.name;
    const zEl = document.getElementById("hud-zone");
    zEl.textContent = m.zoneLabel;
    zEl.className = "zone-pill" + (m.zoneType !== "safe" ? " " + m.zoneType : "");
    document.getElementById("hud-pet-lv").textContent = state.pet.lv;
    document.getElementById("bar-hp").style.width = `${Math.round((state.hp / state.maxHp) * 100)}%`;
    document.getElementById("bar-mp").style.width = `${Math.round((state.mp / state.maxMp) * 100)}%`;
    document.getElementById("bar-exp").style.width = `${Math.min(100, Math.round((state.exp / state.maxExp) * 100))}%`;
    const fi = state.faceIdx % 8;
    const facePos = [[0,0],[0,-37],[-37,0],[-37,-37],[-74,0],[-74,-37],[-37,-74],[-74,-74]][fi];
    document.getElementById("hud-face").style.backgroundPosition = `${facePos[0]}px ${facePos[1]}px`;
    document.getElementById("hud-ring").style.backgroundPosition = `${-(state.ringIdx % 3) * 57}px 0px`;
    document.getElementById("hud-row-top").classList.toggle("collapsed", state.menuHidden);
    document.getElementById("chat-ticker").classList.toggle("low", state.menuHidden);
    document.getElementById("hide-tx").textContent = state.menuHidden ? "Show" : "Hide";
    renderPixelCp();
  }

  function teleportTo(mid, gx, gy) {
    const m = MAPS[mid]; if (!m) return;
    state.mapId = mid; state.gx = gx ?? m.spawn[0]; state.gy = gy ?? m.spawn[1];
    heroRoot.position.set(state.gx + 0.5, 0, state.gy + 0.5);
    targetX = state.gx + 0.5; targetZ = state.gy + 0.5;
    state.pet.x = state.gx - 0.8; state.pet.z = state.gy + 0.5;
    pendingMob = null; pendingNpc = null; pendingChest = null; safeGraceUntil = performance.now() + 2500;
    buildMap3D(); closeModal(); refreshHud(); saveState();
    audio.playBgm(m.bgm || "bgm_town");
    const aliveCnt = fieldMobs.filter(x => x.alive).length;
    showToast(m.safeZone ? `${m.name} (Zona Aman Kota)` : `${m.name}: ${aliveCnt} musuh 3D aktif di map!`);
  }

  function interactNpc(ud) {
    const npc = ud.npc, reg = ud.reg;
    audio.playSfx("npc_merchant_1");
    const art = reg ? reg.art : "";
    const metaBadge = `<div style="font-size:10px;color:#8ef;margin-bottom:6px">ID: <b>${npc.map_id}:${npc.id}</b> • icon1: <b>${npc.icon1}</b> • Lokasi 3D: <b>(${ud.gx}, ${ud.gy})</b>${reg ? ` • DB: (${reg.db_gx}, ${reg.db_gy})` : ""}</div>`;
    const portrait = art ? `<img src="${BASE}${art}" style="width:72px;height:72px;object-fit:contain;border:1.5px solid #d4a74a;border-radius:8px;background:#0e1320;float:left;margin:0 10px 8px 0">` : "";
    if (npc.type === 3 && npc.jump) {
      openCustom(npc.name, `${portrait}${metaBadge}<p style="color:#ffd25a;margin:0 0 4px">"${npc.welcome}"</p><p style="margin:0 0 8px">${npc.talk_detail}</p><div style="clear:both"></div><div class="card"><div class="card-info"><b>${MAPS[npc.jump[0]]?.name || "Map " + npc.jump[0]}</b><small>${MAPS[npc.jump[0]]?.zoneLabel || ""}</small></div><button class="btn" onclick="PVTK.tp(${npc.jump[0]},${npc.jump[1]},${npc.jump[2]})">${npc.topic || "Teleportasi"}</button></div>`);
    } else if (npc.type === 2) PVTK.openModal("shop", npc.shopId || 1, npc.name);
    else if (npc.type === 7) PVTK.openModal("skills", 0, npc.name);
    else openCustom(npc.name, `${portrait}${metaBadge}<p style="color:#ffd25a;margin:0 0 4px">"${npc.welcome}"</p><p style="margin:0 0 8px">${npc.talk_detail}</p><div style="clear:both"></div><div class="card"><div class="card-info"><b>Misi & Quest Berjalan</b><small>Aktifkan Quest Kota atau klaim hadiah misi.</small></div><button class="btn" onclick="PVTK.openModal('quest')">Buka Quest</button></div><div class="card"><div class="card-info"><b>Pulihkan HP & MP</b><small>Gratis di NPC.</small></div><button class="btn sec" onclick="PVTK.heal()">Pulihkan</button></div>`);
  }

  window.PVTK = {
    closeModal, tp: teleportTo,
    rotCam: (d) => { camYaw += d; },
    zoomCam: (d) => { camDist = Math.max(7.5, Math.min(25, camDist + d)); },
    toggleMenu: () => { state.menuHidden = !state.menuHidden; refreshHud(); saveState(); audio.playSfx("sfx_ui_tab"); },
    toggleAudio: () => { audio.enabled = !audio.enabled; if (!audio.enabled && audio.bgm) audio.bgm.pause(); else audio.playBgm(curMap().bgm || "bgm_town"); document.getElementById("btn-audio").textContent = audio.enabled ? "🔊" : "🔇"; },
    quickPotion: () => { state.hp = Math.min(state.maxHp, state.hp + 8000); state.mp = Math.min(state.maxMp, state.mp + 4000); audio.playSfx("sfx_potion_hp"); refreshHud(); saveState(); showToast("Potion digunakan!"); },
    heal: () => { state.hp = state.maxHp; state.mp = state.maxMp; audio.playSfx("skill_holy_heal_1"); refreshHud(); saveState(); showToast("HP & MP Penuh!"); },
    setHeroRole: (r) => { state.heroRole = r; rebuildOverworldHero(); saveState(); PVTK.openModal("char"); },
    setWing: (id) => { state.wingId = id; updateHeroWings(heroRig); saveState(); PVTK.openModal("char"); },
    setPet3d: (id) => { state.pet3dId = id; rebuildOverworldPet(); saveState(); PVTK.openModal("pet"); },
    setRing: (i) => { state.ringIdx = i; refreshHud(); saveState(); PVTK.openModal("gm"); },
    toggleSpreadNpc: () => { state.spreadNpc = !state.spreadNpc; saveState(); buildMap3D(); PVTK.openModal("gm"); },
    addAttr: (k) => { if (state.attrPts <= 0) return; state[k] += 5; state.attrPts--; state.atk += 15; state.cp += 250; refreshHud(); saveState(); PVTK.openModal("char"); },
    claimGear: (idx) => { const g = db.adminGear[idx]; if (!g) return; state.bag.push({ id: g.item_id, name: `${g.name} +${g.enhance_lv || 15}`, type: "gear", qty: 1, equipped: true }); audio.playSfx("sfx_equip"); saveState(); showToast(`Dipakai: ${g.name}`); },
    activateQuest: (qid) => {
      const q = state.quests.find(x => x.id === qid); if (!q) return;
      q.active = true; q.prog = 0; q.claimed = false;
      saveState();
      if (q.mapId !== state.mapId) teleportTo(q.mapId);
      else { spawnFieldMonsters3D(); closeModal(); showToast(`Quest aktif! Musuh [QUEST] muncul di map.`); }
    },
    claimQuest: (qid) => {
      const q = state.quests.find(x => x.id === qid); if (!q || q.claimed || q.prog < q.need) return;
      q.claimed = true; state.copper += q.rewardCopper;
      audio.playSfx("sfx_quest_complete");
      gainExpAndCheckLevelUp(q.rewardExp, false);
      showToast(`Hadiah Quest +${q.rewardCopper.toLocaleString()} Copper & +${q.rewardExp} EXP!`);
      PVTK.openModal("quest");
    },
    openBattleChest: () => {
      if (!battle.pendingLoot || battle.chestOpened) return;
      battle.chestOpened = true;
      const loot = battle.pendingLoot;
      audio.playSfx(loot.tier >= 3 ? "sfx_equip" : "sfx_buy_item");
      const pos = battle.enemyWorld.clone().add(new THREE.Vector3(0, 0.55, 0));
      spawnCoinBurst3D(pos, loot.tier, loot.tier >= 3 ? 22 : 14);
      spawnShockwave3D(pos, (RARITY_CFG[loot.tier] || RARITY_CFG[1]).ring);
      spawnFloatingText3D(`+${loot.copper}🪙 • ${loot.items.length} Item`, pos.clone().add(new THREE.Vector3(0, 1.45, 0)), "#ffe875", 2.9);
      addLootToInventory(loot);
      guard.report("chest_open");
      const lb = document.getElementById("b-loot-bar");
      if (lb) {
        const chips = [
          `<span class="loot-chip t4">+${loot.copper.toLocaleString()} Copper</span>`,
          ...(loot.gold ? [`<span class="loot-chip t4">+${loot.gold.toLocaleString()} Daun Emas</span>`] : []),
          ...loot.items.map(i => `<span class="loot-chip t${i.tier || 1}">${i.name} x${i.qty}</span>`),
        ].join("");
        lb.innerHTML = `<div class="loot-row">${chips}</div>` +
          `<button class="b-btn heal" style="width:100%" onclick="PVTK.finishBattleExit()">✅ Kembali ke Map</button>`;
      }
      addChat("[LOOT 3D]", `Peti ${loot.label} dibuka! +${loot.copper} Copper & ${loot.items.length} item masuk tas.`);
      updateBattleUI(`✨ Peti ${loot.label} berhasil dibuka! Semua hadiah masuk ke Tas.`);
    },
    leaveChestToMap: () => {
      if (battle.pendingLoot && !battle.chestOpened) {
        const sm = battle.sourceMob;
        const cx = sm ? sm.group.position.x : Math.min(curMap().cols - 3, heroRoot.position.x + 1.8);
        const cz = sm ? sm.group.position.z : heroRoot.position.z;
        addChestToWorld(state.mapId, cx, cz, battle.pendingLoot);
        showToast(`Peti ${battle.pendingLoot.label} ditinggalkan di map (cek titik emas minimap)!`);
      }
      exitBattle3D();
    },
    finishBattleExit: () => { exitBattle3D(); },
    autoDistributeStats: () => {
      if (state.attrPts < 5) return showToast("Minimal butuh 5 poin stat untuk bagi rata!");
      const per = Math.floor(state.attrPts / 5);
      ["str", "con", "agi", "ilt", "wis"].forEach(k => { state[k] += per * 2; });
      state.atk += per * 12; state.def += per * 8; state.cp += per * 260;
      state.attrPts -= per * 5;
      audio.playSfx("sfx_skill_up"); saveState(); refreshHud();
      showToast(`Auto-alokasi +${per * 2} ke STR/CON/AGI/ILT/WIS!`);
      PVTK.openModal("char");
    },
    useBagItem: (idx) => {
      const it = state.bag[idx]; if (!it) return;
      const nm = (it.name || "").toLowerCase();
      if (it.type === "potion" || nm.includes("potion") || nm.includes("ramuan")) {
        state.hp = Math.min(state.maxHp, state.hp + (it.healHp || 8000));
        state.mp = Math.min(state.maxMp, state.mp + 4000);
        audio.playSfx("sfx_potion_hp");
        it.qty -= 1; if (it.qty <= 0) state.bag.splice(idx, 1);
        showToast(`Digunakan: ${it.name}`);
      } else if (nm.includes("peti") || nm.includes("relik") || nm.includes("box")) {
        it.qty -= 1; if (it.qty <= 0) state.bag.splice(idx, 1);
        const bonus = { tier: 4, label: "Legendaris", copper: 15000, gold: 250, items: [] };
        addLootToInventory(bonus);
        audio.playSfx("sfx_equip");
        showToast(`Peti dibuka! +15.000 Copper & +250 Daun Emas!`);
      } else {
        it.equipped = !it.equipped;
        audio.playSfx("sfx_equip");
        showToast(`${it.name} ${it.equipped ? "dipakai" : "dilepas"}.`);
      }
      saveState(); refreshHud(); PVTK.openModal("bag");
    },
    debugGainExp: () => {
      closeModal();
      gainExpAndCheckLevelUp(Math.max(state.maxExp - state.exp + 200, 12000), false);
    },
    debugSpawnChest: () => {
      closeModal();
      const loot = rollLootDrop({ isBoss: true, isQuest: false });
      const hx = heroRoot.position.x || state.gx + 0.5;
      const hz = heroRoot.position.z || state.gy + 0.5;
      const cx = Math.max(2.5, Math.min(curMap().cols - 2.5, hx + 1.8));
      const cz = Math.max(2.5, Math.min(curMap().rows - 2.5, hz));
      addChestToWorld(state.mapId, cx, cz, loot);
      showToast(`Peti ${loot.label} jatuh di dekat karakter!`);
    },
    engageMobIdx: (idx) => {
      const mob = fieldMobs[idx];
      if (!mob || !mob.alive) return showToast("Musuh sedang respawn...");
      closeModal();
      pendingMob = mob; targetX = mob.group.position.x; targetZ = mob.group.position.z;
      targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
    },
    quickEngage: () => {
      const alive = fieldMobs.filter(m => m.alive);
      if (alive.length) {
        // Cari musuh 3D terdekat di map & kejar
        alive.sort((a, b) => Math.hypot(a.group.position.x - heroRoot.position.x, a.group.position.z - heroRoot.position.z) - Math.hypot(b.group.position.x - heroRoot.position.x, b.group.position.z - heroRoot.position.z));
        pendingMob = alive[0]; targetX = alive[0].group.position.x; targetZ = alive[0].group.position.z;
        targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
        showToast(`Mengejar ${alive[0].tpl.name} di map!`);
      } else {
        showToast("Zona Aman Kota! Pindah ke Desa/Altar atau aktifkan Quest Kota.");
        PVTK.openModal("worldmap");
      }
    },
    clearCacheRedownload: async () => {
      localStorage.removeItem("pvtk_downloaded_pack_ver");
      if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); }
      location.reload();
    },

    bAction: (act) => {
      if (!battle.active || battle.busy || battle.over) return;
      if (act === "flee") { audio.playSfx("sfx_ui_back"); return exitBattle3D(); }
      battle.busy = true;
      const hPos = battle.heroWorld.clone().add(new THREE.Vector3(0.4, 1.3, 0));
      const ePos = battle.enemyWorld.clone().add(new THREE.Vector3(0, 1.35, 0));

      if (act === "heal") {
        audio.playSfx("skill_holy_heal_1");
        battle.actorAnim = {
          actor: "hero", mode: "cast", t: 0, dur: 0.85, hitDone: false,
          onHit: () => { state.hp = Math.min(state.maxHp, state.hp + 8000); spawnShockwave3D(battle.heroWorld, 0x3ce078); spawnVfxBurst(hPos, 0x5cffad, 22); spawnFloatingText3D("+8000 HP", hPos.clone().add(new THREE.Vector3(0, 1.2, 0)), "#5cffad", 2.8); updateBattleUI("💚 +8000 HP pulih!"); },
          onEnd: () => runEnemyTurn3D(),
        };
        return;
      }

      const skills = {
        atk: { mp: 0, mult: 1.3, col: 0x5ceeff, sfx: "cmb_hit_normal_1", label: "Tebasan Pedang Naga" },
        fire: { mp: 40, mult: 2.6, col: 0xff5a1a, sfx: "skill_fire_1", label: "Api Naga Membara" },
        bolt: { mp: 55, mult: 3.2, col: 0x4ae6ff, sfx: "skill_lightning_1", label: "Petir Berantai" },
        meteor: { mp: 85, mult: 4.5, col: 0xff621a, sfx: "skill_ultimate_1", label: "Badai Meteor 3D" },
      };
      const sk = skills[act] || skills.atk;
      if (state.mp < sk.mp) { battle.busy = false; return showToast("MP tidak cukup!"); }
      state.mp -= sk.mp; audio.playSfx(sk.sfx);
      updateBattleUI(`🔥 ${state.name} melancarkan ${sk.label}!`);

      const dealDmg = () => {
        const isCrit = Math.random() < 0.38;
        const dmg = state.gmOneHit ? battle.enemy.hp : Math.floor(state.atk * sk.mult * (isCrit ? 1.5 : 1.0));
        battle.enemy.hp = Math.max(0, battle.enemy.hp - dmg);
        battle.camShake = act === "meteor" ? 0.8 : 0.42; battle.enemyRecoil = 1.0;
        battleFlashLight.color.setHex(sk.col); battleFlashLight.intensity = 6;
        if (isCrit) audio.playSfx("cmb_crit_1");
        spawnVfxBurst(ePos, sk.col, act === "meteor" ? 34 : 20); spawnShockwave3D(ePos, sk.col);
        spawnFloatingText3D((isCrit ? "CRIT! -" : "-") + dmg, ePos.clone().add(new THREE.Vector3(0, 1.6, 0)), isCrit ? "#ffea4a" : "#ff8c42", isCrit ? 3.2 : 2.6);
        if (battle.enemy.hp <= 0) return finishBattle(true);
        updateBattleUI(`💥 ${sk.label} menghantam ${battle.enemy.name} (-${dmg} HP)!`);
      };

      if (act === "atk") {
        battle.actorAnim = { actor: "hero", mode: "melee", t: 0, dur: 0.95, hitDone: false, onHit: () => { spawnSlashArc3D(ePos, 0x5ceeff, false); dealDmg(); }, onEnd: () => { if (!battle.over) runPetTurn3D(); } };
      } else {
        battle.actorAnim = {
          actor: "hero", mode: "cast", t: 0, dur: 1.15, hitDone: false,
          onHit: () => {
            if (act === "fire") spawnProjectile3D(hPos, ePos, 0xff5a1a, 0.56, 360, () => { spawnFirePillars3D(battle.enemyWorld); dealDmg(); });
            else if (act === "bolt") { spawnLightningCage3D(battle.enemyWorld); setTimeout(dealDmg, 220); }
            else if (act === "meteor") spawnProjectile3D(ePos.clone().add(new THREE.Vector3(-4.5, 10.5, -2)), ePos, 0xff451a, 0.9, 460, () => { spawnDomeExplosion3D(ePos, 0xff5a1a); spawnShockwave3D(ePos, 0xffd24a); dealDmg(); });
          },
          onEnd: () => { setTimeout(() => { if (!battle.over) runPetTurn3D(); }, 350); },
        };
      }
    },

    sendChat: (e) => {
      e.preventDefault(); const inp = document.getElementById("chat-in"), txt = (inp.value || "").trim(); if (!txt) return; inp.value = "";
      if (txt.startsWith("/tp ")) { const mid = parseInt(txt.split(" ")[1], 10); if (MAPS[mid]) return teleportTo(mid); }
      else if (txt === "/heal") PVTK.heal();
      else addChat(state.name, txt);
      PVTK.openModal("chat");
    },

    openModal: (type, arg, title) => {
      if (type === "char") {
        const roleBtns = Object.entries(HERO_ROLES).map(([id, r]) => `<button class="btn ${state.heroRole === id ? "" : "sec"}" onclick="PVTK.setHeroRole('${id}')">${r.name}</button>`).join(" ");
        const wingBtns = WINGS.map(w => `<button class="btn ${state.wingId === w.id ? "" : "sec"}" onclick="PVTK.setWing('${w.id}')">${w.name}</button>`).join(" ");
        const attrRow = ["str","con","agi","ilt","wis"].map(k => `<button class="btn sec" onclick="PVTK.addAttr('${k}')">${k.toUpperCase()} ${state[k]} (+)</button>`).join(" ");
        const gear = db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name} +${g.enhance_lv || 15}</b><small>${g.power_summary || "GM Gear"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Pakai</button></div>`).join("");
        openCustom("Karakter Utama 3D, Role & 18 Gear", `<div class="stat-bar"><span>Lv.${state.level}/200</span><span>EXP ${state.exp.toLocaleString()}/${state.maxExp.toLocaleString()}</span><span>✨ Stat: ${state.attrPts}</span><span>📘 Skill: ${state.skillPts||0}</span></div><div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>👑 VIP ${state.vip}</span></div><b>Model Role 3D:</b><div class="tabs">${roleBtns}</div><b>Atribut (<button class="btn" style="padding:2px 7px;font-size:10px" onclick="PVTK.autoDistributeStats()">Bagi Rata</button>):</b><div class="tabs">${attrRow}</div><b>Sayap 3D:</b><div class="tabs">${wingBtns}</div>${gear}`);
      } else if (type === "pet") {
        const list = PET_3D_LIST.map(p => `<div class="card"><div class="card-info"><b>${p.ic} ${p.name}</b><small>${p.desc}</small></div><button class="btn ${state.pet3dId===p.id?"":"sec"}" onclick="PVTK.setPet3d('${p.id}')">${state.pet3dId===p.id?"Aktif":"Pilih"}</button></div>`).join("");
        const psk = db.petSkills.map(s => `<div class="card"><div class="card-info"><b>${s.name}</b><small>${s.description || s.category}</small></div></div>`).join("");
        openCustom("Pet & Tunggangan 3D", list + psk);
      } else if (type === "worldmap") {
        openCustom("Peta Dunia 3D (Zona Aman vs Berburu)", Object.values(MAPS).map(m => `<div class="card"><div class="card-info"><b>${m.name}</b><small>${m.zoneLabel} • ID ${m.id}</small></div><button class="btn" onclick="PVTK.tp(${m.id})">Teleport</button></div>`).join(""));
      } else if (type === "near") {
        const mobHtml = fieldMobs.length
          ? fieldMobs.map((mb, i) => `<div class="card"><div class="card-info"><b>${mb.isQuest?"⭐":(mb.isBoss?"🔥":"👹")} ${mb.tpl.name} Lv.${mb.tpl.level}</b><small>${mb.alive ? `Aktif di (${Math.round(mb.group.position.x)}, ${Math.round(mb.group.position.z)})` : "Sedang Respawn..."}</small></div><button class="btn red" onclick="PVTK.engageMobIdx(${i})">${mb.alive?"Kejar 3D":"Respawn"}</button></div>`).join("")
          : `<div class="card"><div class="card-info"><b>🛡️ Zona Aman Kota (${curMap().name})</b><small>Tidak ada musuh liar di kota. Buka Quest untuk aktifkan Quest Kota, atau pindah ke Desa/Altar!</small></div><button class="btn" onclick="PVTK.openModal('quest')">Quest</button></div>`;
        const npcHtml = npcItems.map(n => `<div class="card"><div class="card-info"><b>${n.npc.name}</b><small>ID ${n.npc.map_id}:${n.npc.id} • icon1: ${n.npc.icon1} • 3D (${n.gx},${n.gy})</small></div><button class="btn sec" onclick="PVTK.closeModal()">OK</button></div>`).join("");
        openCustom("Musuh 3D & NPC di Map Ini", mobHtml + npcHtml);
      } else if (type === "quest") {
        const qHtml = state.quests.map(q => {
          const btn = q.claimed ? `<b>SELESAI</b>`
            : (q.prog >= q.need ? `<button class="btn" onclick="PVTK.claimQuest('${q.id}')">Klaim</button>`
            : (q.active ? `<button class="btn sec" onclick="PVTK.tp(${q.mapId})">Ke Map ${q.mapId}</button>`
            : `<button class="btn" onclick="PVTK.activateQuest('${q.id}')">Aktifkan</button>`));
          return `<div class="card"><div class="card-info"><b>${q.title} (${q.prog}/${q.need})</b><small>${q.desc} • Hadiah +${q.rewardCopper.toLocaleString()}🪙</small></div>${btn}</div>`;
        }).join("");
        openCustom("Quest Berjalan (Termasuk Quest Kota)", qHtml);
      } else if (type === "bag") {
        const cat = arg || "bag", gcnt = (db.props && db.props.gear_catalog_counts) || {};
        const tabs = `<div class="tabs"><button class="btn ${cat==="bag"?"":"sec"}" onclick="PVTK.openModal('bag','bag')">Tas (${state.bag.length})</button><button class="btn ${cat==="weapon"?"":"sec"}" onclick="PVTK.openModal('bag','weapon')">Weapon (${gcnt.weapon||0})</button><button class="btn ${cat==="armor"?"":"sec"}" onclick="PVTK.openModal('bag','armor')">Armor (${gcnt.armor||0})</button><button class="btn ${cat==="ring"?"":"sec"}" onclick="PVTK.openModal('bag','ring')">Cincin (${gcnt.ring||0})</button><button class="btn ${cat==="accessory"?"":"sec"}" onclick="PVTK.openModal('bag','accessory')">Aksesoris (${gcnt.accessory||0})</button></div>`;
        const list = cat === "bag"
          ? state.bag.map((it, idx) => `<div class="card"><div class="card-info"><b>${it.name}${it.tier ? `<span class="rar-tag t${it.tier}">${(RARITY_CFG[it.tier]||RARITY_CFG[1]).label}</span>` : ""} ${it.equipped ? "[DIPAKAI]" : ""}</b><small>Qty: ${it.qty}</small></div><button class="btn sec" onclick="PVTK.useBagItem(${idx})">Pakai</button></div>`).join("")
          : ((db.props && db.props.gear_samples && db.props.gear_samples[cat]) || []).map(it => `<div class="card"><div class="card-info"><b>${it.name}</b><small>APK Item ID #${it.id}</small></div></div>`).join("");
        openCustom("Tas & Katalog Item APK", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>${tabs}${list}`);
      } else if (type === "shop") {
        openCustom(title || "Toko Equipment", db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name}</b><small>${g.power_summary || "Item PVTK"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Ambil</button></div>`).join(""));
      } else if (type === "skills") {
        openCustom(title || "Guru Ilmu Bela Diri", db.skills.map(s => `<div class="card"><div class="card-info"><b>${s.name} (MP ${s.use_mp})</b><small>${s.description || s.category}</small></div></div>`).join(""));
      } else if (type === "event") {
        openCustom("Realm Events & Daily Login", db.events.map(e => `<div class="card"><div class="card-info"><b>${e.title}</b><small>Boss: ${e.boss_name} Lv.${e.boss_level} • Map ${e.map_id}</small></div><button class="btn" onclick="PVTK.tp(${e.map_id})">Masuk</button></div>`).join("") + db.daily.map(d => `<div class="card"><div class="card-info"><b>Hari ${d.day_num}: ${d.title}</b><small>${d.bonus_desc || ""}</small></div><b>+${d.copper}🪙</b></div>`).join(""));
      } else if (type === "mail") {
        openCustom("Mail Inbox", state.mails.map(m => `<div class="card"><div class="card-info"><b>${m.title}</b><small>${m.body}</small></div><b>BARU</b></div>`).join(""));
      } else if (type === "social") {
        openCustom("Social & Guild", `<div class="card"><div class="card-info"><b>Guild: GiiNG Empire 3D</b><small>Siap terhubung ke server multiplayer WebSocket.</small></div></div>`);
      } else if (type === "system") {
        openCustom("System, Katalog 24 NPC & Security AI", `
          <div class="card"><div class="card-info"><b>Engine Aktif</b><small>PVTK Web 3D v7 (24 NPC Sync + Field/Boss/Quest 3D Spawner)</small></div></div>
          <div class="card"><div class="card-info"><b>Katalog 24 NPC (ID, Lokasi & Gambar APK)</b><small>Cek pencocokan seluruh NPC di npc_studio_3d.html.</small></div><a class="btn" href="${BASE}npc_studio_3d.html" target="_blank">Buka</a></div>
          <div class="card"><div class="card-info"><b>Data APK Lokal (.pvpk)</b><small>Versi: ${localStorage.getItem("pvtk_downloaded_pack_ver") || "Belum diunduh"}</small></div><button class="btn sec" onclick="PVTK.clearCacheRedownload()">Unduh Ulang</button></div>
          <div class="card"><div class="card-info"><b>Security AI</b><small>${guard.active ? "✅ AI-GUARD Localhost Aktif" : "✅ Cloudflare Edge Security Aktif"}</small></div></div>`);
      } else if (type === "chat") {
        openCustom("Chat & GM Command", `<div style="background:rgba(0,0,0,.45);padding:8px;border-radius:8px;height:150px;overflow-y:auto;margin-bottom:8px">${state.chat.slice(-15).map(c => `<div><b style="color:var(--gold)">${c.from}:</b> ${c.text}</div>`).join("")}</div><form class="chat-form" onsubmit="PVTK.sendChat(event)"><input id="chat-in" placeholder="/tp 1, /tp 2, /tp 500, /heal..."><button class="btn" type="submit">Kirim</button></form>`);
      } else {
        openCustom("MOD / GM Panel", `
          <div class="stat-bar"><span>👑 ${state.name}</span><span>Engine: v8 3D</span></div><div class="card"><div class="card-info"><b>✨ Tes Level-Up 3D</b><small>Picu pilar cahaya, orb rune, SFX & auto poin stat/skill.</small></div><button class="btn" onclick="PVTK.debugGainExp()">Level-Up</button></div><div class="card"><div class="card-info"><b>🎁 Tes Drop Peti Harta 3D</b><small>Jatuhkan peti Legendaris di samping karakter.</small></div><button class="btn" onclick="PVTK.debugSpawnChest()">Drop Peti</button></div>
          <div class="card"><div class="card-info"><b>Posisi NPC Kota</b><small>${state.spreadNpc ? "Terpisah rapi di depan tiap bangunan 3D" : "Koordinat DB rapat"}</small></div><button class="btn sec" onclick="PVTK.toggleSpreadNpc()">Ubah</button></div>
          <div class="card"><div class="card-info"><b>GM God Mode</b><small>Damage musuh jadi 1 di Battle 3D.</small></div><button class="btn" onclick="PVTK.toggleGod()">${state.gmGod ? "AKTIF" : "MATI"}</button></div>
          <div class="card"><div class="card-info"><b>GM One-Hit</b><small>1 serangan kalahkan Boss 3D.</small></div><button class="btn" onclick="PVTK.toggleOH()">${state.gmOneHit ? "AKTIF" : "MATI"}</button></div>
          <div class="card"><div class="card-info"><b>Bingkai Avatar (216.png)</b><small>Ganti 3 bingkai asli.</small></div><button class="btn sec" onclick="PVTK.setRing((${state.ringIdx}+1)%3)">Ganti</button></div>`);
      }
    },
    toggleOH: () => { state.gmOneHit = !state.gmOneHit; saveState(); PVTK.openModal("gm"); },
    toggleGod: () => { state.gmGod = !state.gmGod; saveState(); PVTK.openModal("gm"); },
  };

  loadSave();
  loadAllData();
  guard.init();
  refreshHud();
  requestAnimationFrame(loop);
})();
