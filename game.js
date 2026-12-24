/* PVTK Web Edition v3 — Exact Server Maps, Real .spr Paper-Doll Renderer, Authentic APK HUD & Security AI */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const NATIVE_TILE = 24;
  const ZOOM = 1.5;
  const TILE = Math.round(NATIVE_TILE * ZOOM); // 36px crisp pixel scale
  const SAVE_KEY = "pvtk_web_save_v3";
  const IS_LOCAL = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  const root = document.getElementById("pvtk-app");
  if (!root) return;

  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>
    <div class="hud-top">
      <div class="hud-left-pack">
        <div class="status-row">
          <div class="avatar-wrap" onclick="PVTK.openModal('char')" title="Karakter, Skin & Gear">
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
          <div class="pet-slot" onclick="PVTK.openModal('pet')" title="Pet & Tunggangan">
            <canvas id="hud-pet-cv" width="48" height="48"></canvas>
            <span class="pet-lv" id="hud-pet-lv">99</span>
          </div>
          <div class="bar-stack pet-bars">
            <div class="apk-bar"><div class="apk-fill hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" style="width:65%"></div></div>
          </div>
        </div>
        <div class="cp-row">
          <canvas id="hud-cp-cv" width="150" height="20"></canvas>
          <span class="sec-badge" id="sec-badge">EDGE</span>
        </div>
      </div>

      <div class="minimap-wrap">
        <div class="minimap-box" onclick="PVTK.openModal('worldmap')">
          <canvas id="pvtk-minimap" width="84" height="80"></canvas>
          <div class="coord-tag" id="hud-coord">12 12</div>
        </div>
        <div class="map-title" id="hud-map">Sun City (Home)</div>
      </div>
    </div>

    <div class="side-left">
      <button class="apk-fab" title="Event & Daily" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="11"></canvas></button>
      <button class="apk-fab" id="btn-audio" title="BGM/SFX APK" onclick="PVTK.toggleAudio()" style="font-size:15px">🔊</button>
    </div>
    <div class="side-right">
      <button class="apk-fab" title="Toko & Gear" onclick="PVTK.openModal('shop',1)"><canvas class="ic-cv" data-atlas="206" data-fid="18"></canvas></button>
      <button class="apk-fab modbtn" title="MOD / GM Panel" onclick="PVTK.openModal('gm')">MOD</button>
      <button class="apk-fab" title="Battle Arena" onclick="PVTK.startBattle()"><canvas class="ic-cv" data-atlas="206" data-fid="8"></canvas></button>
    </div>

    <div class="chat-ticker" id="chat-ticker"></div>
    <div class="toast" id="toast"></div>

    <div class="hud-bottom">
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
        <button class="abtn chat-pill" onclick="PVTK.openModal('chat')"><canvas class="ic-cv" data-atlas="206" data-fid="17" data-full="1"></canvas><span class="lbl">Chat</span></button>
        <button class="abtn" onclick="PVTK.openModal('quest')"><canvas class="ic-cv" data-atlas="206" data-fid="0"></canvas><span class="lbl">Quest</span></button>
        <button class="abtn" onclick="PVTK.openModal('bag')"><canvas class="ic-cv" data-atlas="206" data-fid="1"></canvas><span class="lbl">Item</span></button>
        <button class="abtn" onclick="PVTK.openModal('char')"><canvas class="ic-cv" data-atlas="206" data-fid="2"></canvas><span class="lbl">Char</span></button>
        <button class="abtn" onclick="PVTK.openModal('near')"><canvas class="ic-cv" data-atlas="206" data-fid="3"></canvas><span class="lbl">Near</span></button>
        <button class="abtn" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="10"></canvas><span class="lbl">Realm</span></button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><canvas class="ic-cv" data-atlas="206" data-fid="14"></canvas><span class="lbl" id="hide-tx">Hide</span></button>
      </div>
    </div>

    <div class="modal-bg" id="modal-bg" onclick="if(event.target===this)PVTK.closeModal()">
      <div class="modal">
        <div class="modal-hd"><h3 id="modal-title">Menu</h3><button class="btn-x" onclick="PVTK.closeModal()">✕</button></div>
        <div class="modal-bd" id="modal-body"></div>
      </div>
    </div>
  `;

  // Pasang tekstur HUD asli dari assets/common
  document.getElementById("hud-ring").style.backgroundImage = `url("${BASE}assets/common/216.png")`;
  document.getElementById("hud-face").style.backgroundImage = `url("${BASE}assets/common/115.png")`;
  document.querySelectorAll(".apk-fill").forEach(el => {
    el.style.backgroundImage = `url("${BASE}assets/common/505.png")`;
  });

  // 100% EXACT MAP LAYOUT dari pvtk_server_v4_8.py (get_map_layout L668-L710)
  const MAPS = {
    1000: {
      id: 1000, name: "Sun City (Home)", bgm: "bgm_town", cols: 30, rows: 30, spawn: [12, 12],
      tilesets: [[497, 2, 1], [496, 2, 1], [162, 2, 2], [444, 2, 2]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 3 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 0 : ((r >= 13 && r <= 17) || (c >= 13 && c <= 17)) ? 1 : 2,
      props: [[10,9,249],[19,9,249],[10,19,249],[19,19,249],[12,3,249],[17,3,249],[12,24,249],[17,24,249],[3,12,249],[3,17,249],[25,12,249],[25,17,249]],
    },
    3000: {
      id: 3000, name: "Moon City (Home)", bgm: "bgm_snow", cols: 30, rows: 30, spawn: [15, 15],
      tilesets: [[691, 2, 2], [928, 2, 1], [709, 2, 1]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 2 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 1 : 0,
      props: [[10,10,249],[19,10,249],[10,19,249],[19,19,249]],
    },
    1: {
      id: 1, name: "East Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [10, 10],
      tilesets: [[444, 2, 2], [803, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[8,8,249],[15,8,249]],
    },
    2: {
      id: 2, name: "West Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [10, 10],
      tilesets: [[997, 2, 2], [996, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[8,8,249],[15,8,249]],
    },
    500: {
      id: 500, name: "Dragon Altar (Boss Raid)", bgm: "bgm_dungeon", cols: 28, rows: 28, spawn: [14, 14],
      tilesets: [[106, 3, 3], [1146, 3, 3]],
      gridFn: (r, c, cols, rows) => (r >= 6 && r <= rows - 7 && c >= 6 && c <= cols - 7) ? 0 : 1,
      props: [[7,7,249],[19,7,249],[7,19,249],[19,19,249]],
    },
  };

  const WINGS = [
    { id: "none", name: "Tanpa Sayap", file: "" },
    { id: "red", name: "Sayap Naga Merah", file: "assets/ani/14169.png" },
    { id: "ice", name: "Sayap Es Astral", file: "assets/ani/18117.png" },
    { id: "gold", name: "Sayap Emas VIP", file: "assets/ani/18123.png" },
  ];

  // Audio .ogg APK
  const audio = {
    enabled: true, bgm: null, curBgm: "",
    playSfx(n) { if (!this.enabled) return; try { const a = new Audio(`${BASE}assets/audio/${n}.ogg`); a.volume = 0.5; a.play().catch(() => {}); } catch {} },
    playBgm(n) {
      if (!this.enabled || this.curBgm === n) return;
      try {
        if (this.bgm) this.bgm.pause();
        this.bgm = new Audio(`${BASE}assets/audio/${n}.ogg`);
        this.bgm.loop = true; this.bgm.volume = 0.26;
        this.bgm.play().then(() => { this.curBgm = n; }).catch(() => {});
      } catch {}
    },
  };

  // Security AI Localhost + Cloudflare Edge Session
  const guard = {
    token: "", active: false,
    async init() {
      const badge = document.getElementById("sec-badge");
      if (!IS_LOCAL) {
        try {
          const r = await fetch(`${BASE}api/session`);
          if (r.ok) { badge.textContent = "CF-SEC"; }
        } catch {}
        return;
      }
      try {
        const r = await fetch("/api/guard/handshake");
        if (r.ok) {
          const d = await r.json();
          this.token = d.token || ""; this.active = !!this.token;
          badge.textContent = "AI-GUARD"; badge.style.borderColor = "#1cfffc"; badge.style.color = "#1cfffc";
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
        if (res && res.verdict && res.verdict !== "ALLOW") showToast(`Security AI: ${res.verdict}`);
      }).catch(() => {});
    },
  };

  let db = {
    npcs: [], monsters: [], skills: [], petSkills: [], adminGear: [],
    events: [], daily: [], quests: [], dropTable: [], spr: null, props: null,
  };

  let state = {
    name: "[GM]giing", level: 99, vip: 10, faceIdx: 0, ringIdx: 0,
    heroSprId: "547", wingId: "red", petPackId: "30", menuHidden: false,
    hp: 25000, maxHp: 25000, mp: 12000, maxMp: 12000,
    exp: 8500, maxExp: 10000, atk: 2450, def: 1650, cp: 999999,
    copper: 9999999, gold: 99999,
    mapId: 1000, gx: 15, gy: 15, px: 15 * TILE, py: 15 * TILE,
    gmGod: true, gmOneHit: false,
    pet: { name: "[GM] Celestial Dragon", lv: 99, bonusAtk: 850, px: 14 * TILE, py: 15 * TILE },
    bag: [
      { id: 10001, name: "Super HP Potion (+8000)", type: "potion", qty: 30, healHp: 8000 },
      { id: 20001, name: "[GM] Pedang Naga +15", type: "weapon", qty: 1, equipped: true },
    ],
    mails: [{ id: 1, title: "Hadiah Pendiri GiiNG", body: "500.000 Copper + 10.000 Daun Emas.", copper: 500000, gold: 10000, claimed: false }],
    chat: [{ from: "[SYSTEM]", text: "PVTK Web v3 aktif! Map server, .spr asli, HUD 1:1 & Pre-Download siap." }],
  };

  const imgCache = {};
  function getImg(rel) {
    if (!rel) return null;
    if (!imgCache[rel]) {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.src = `${BASE}${rel}`;
      imgCache[rel] = im;
    }
    return imgCache[rel];
  }

  async function fetchJson(rel) {
    try { const r = await fetch(`${BASE}${rel}`); return r.ok ? await r.json() : null; } catch { return null; }
  }

  // Mesin Perakitan Paper-Doll .spr Asli PVTK (5-byte part + J2ME Transform)
  function drawSpr(targetCtx, sprId, cx, cy, tick, scale = 1.45, flipX = false) {
    if (!db.spr || !db.spr.sprites) return false;
    const sp = db.spr.sprites[String(sprId)];
    if (!sp || !sp.frames || !sp.frames.length) return false;

    const fIdx = Math.floor(tick / 160) % sp.frames.length;
    const parts = sp.frames[fIdx];
    let drew = false;

    targetCtx.save();
    targetCtx.translate(Math.round(cx), Math.round(cy));
    targetCtx.scale(flipX ? -scale : scale, scale);

    for (const [layer, fid, dx, dy, tr] of parts) {
      const sh = sp.sheets[String(layer)];
      if (!sh || !sh.img) continue;
      const frArr = db.spr.fr[String(sh.sid)];
      if (!frArr) continue;
      const fr = frArr.find(f => f.id === fid) || frArr[fid];
      if (!fr) continue;
      const im = getImg(sh.img);
      if (!im || !im.complete || im.naturalWidth === 0) continue;

      targetCtx.save();
      targetCtx.translate(dx, dy);
      if (tr === 2) { targetCtx.translate(fr.w, 0); targetCtx.scale(-1, 1); }
      else if (tr === 1) { targetCtx.translate(0, fr.h); targetCtx.scale(1, -1); }
      else if (tr === 3) { targetCtx.translate(fr.w, fr.h); targetCtx.scale(-1, -1); }
      targetCtx.drawImage(im, fr.x, fr.y, fr.w, fr.h, -Math.floor(fr.w / 2), -Math.floor(fr.h / 2), fr.w, fr.h);
      targetCtx.restore();
      drew = true;
    }
    targetCtx.restore();
    return drew;
  }

  // Gambar ikon tombol menu bawah & samping langsung dari atlas lukisan common/206.png
  function paintHudAtlasIcons() {
    if (!db.props || !db.props.hud_frames || !db.props.hud_frames["206"]) return;
    const frames206 = db.props.hud_frames["206"];
    const im = getImg("assets/common/206.png");
    const run = () => {
      document.querySelectorAll("canvas.ic-cv[data-atlas='206']").forEach(cv => {
        const fid = parseInt(cv.dataset.fid, 10);
        const full = cv.dataset.full === "1";
        const fr = frames206.find(f => f.id === fid);
        if (!fr) return;
        const srcH = full ? fr.h : Math.max(18, Math.floor(fr.h * 0.72));
        cv.width = fr.w; cv.height = srcH;
        const c = cv.getContext("2d");
        c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, cv.width, cv.height);
        c.drawImage(im, fr.x, fr.y, fr.w, srcH, 0, 0, fr.w, srcH);
      });
    };
    if (im.complete && im.naturalWidth > 0) run();
    else im.addEventListener("load", run);
  }

  // Render label "CP: 999999" memakai sprite asli common/237.png + common/238.png
  function renderPixelCp() {
    const cv = document.getElementById("hud-cp-cv");
    if (!cv || !db.props || !db.props.hud_frames) return;
    const imLbl = getImg("assets/common/237.png");
    const imDig = getImg("assets/common/238.png");
    const digs = db.props.hud_frames["238"] || [];
    const drawCp = () => {
      if (!imLbl.complete || !imDig.complete || !digs.length) return;
      const str = String(state.cp);
      const ctxC = cv.getContext("2d");
      ctxC.imageSmoothingEnabled = false;
      ctxC.clearRect(0, 0, cv.width, cv.height);
      ctxC.drawImage(imLbl, 0, 0, 34, 20, 0, 0, 34, 20);
      let x = 36;
      for (const ch of str) {
        const d = parseInt(ch, 10);
        const f = digs[d];
        if (f) {
          ctxC.drawImage(imDig, f.x, f.y, f.w, f.h, x, 4, f.w + 1, f.h + 1);
          x += f.w + 2;
        }
      }
    };
    drawCp();
    imLbl.addEventListener("load", drawCp);
    imDig.addEventListener("load", drawCp);
  }

  async function loadAllData() {
    [497, 496, 162, 444, 249, 691, 928, 709, 803, 997, 996, 106, 1146].forEach(id => getImg(`assets/tiles/${id}.png`));
    ["assets/common/11.png", "assets/common/206.png", "assets/common/213.png", "assets/common/237.png", "assets/common/238.png",
     "assets/ani/14169.png", "assets/ani/18117.png", "assets/ani/18123.png", "assets/ani/18098.png"].forEach(getImg);

    const [spr, props, npcs, mobs, skills, petSk, gear, evs, daily, quests, drops] = await Promise.all([
      fetchJson("assets/data/sprites_compiled.json"),
      fetchJson("assets/data/apk_properties.json"),
      fetchJson("assets/data/db/npcs_master.json"),
      fetchJson("assets/data/db/monsters_master.json"),
      fetchJson("assets/data/db/skills_master.json"),
      fetchJson("assets/data/db/pet_skills_master.json"),
      fetchJson("assets/data/db/admin_gear_catalog.json"),
      fetchJson("assets/data/db/world_events.json"),
      fetchJson("assets/data/db/daily_login_rewards.json"),
      fetchJson("assets/data/db/starter_quests.json"),
      fetchJson("assets/data/db/drop_table.json"),
    ]);

    db.spr = spr;
    db.props = props;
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
    if (Array.isArray(quests)) db.quests = quests;
    if (Array.isArray(drops)) db.dropTable = drops;

    // Pastikan heroSprId & petPackId valid
    const sprKeys = (props && props.available_spr_ids) || [];
    if (sprKeys.length && !sprKeys.includes(String(state.heroSprId))) {
      state.heroSprId = sprKeys.includes("547") ? "547" : sprKeys[0];
    }
    paintHudAtlasIcons();
    renderPixelCp();
    addChat("[ENGINE v3]", `Loaded ${sprKeys.length} .spr rakitan asli, ${db.npcs.length} NPC, & 5 map server!`);
  }

  function resolveNpcSpr(icon1, npcId) {
    if (db.spr && db.spr.sprites[String(icon1)]) return String(icon1);
    const pool = ["541", "542", "543", "545", "547", "641", "642", "643"].filter(id => db.spr && db.spr.sprites[id]);
    if (pool.length) return pool[npcId % pool.length];
    return state.heroSprId;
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
  const petHudCtx = document.getElementById("hud-pet-cv").getContext("2d");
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
  const mapNpcs = () => db.npcs.filter(n => n.map_id === state.mapId);
  const isBlocked = (gx, gy) => {
    const m = curMap();
    return gx < 0 || gy < 0 || gx >= m.cols || gy >= m.rows || m.props.some(([px, py]) => px === gx && py === gy);
  };

  canvas.addEventListener("pointerdown", (e) => {
    audio.playBgm(curMap().bgm || "bgm_town");
    const r = canvas.getBoundingClientRect();
    const wx = e.clientX - r.left + camX, wy = e.clientY - r.top + camY;
    const gx = Math.floor(wx / TILE), gy = Math.floor(wy / TILE);
    const hit = mapNpcs().find(n => Math.hypot((n.gx + 0.5) * TILE - wx, (n.gy + 0.3) * TILE - wy) < 38);
    if (hit) {
      audio.playSfx("sfx_ui_select");
      pendingNpc = hit;
      targetPx = hit.gx * TILE;
      targetPy = isBlocked(hit.gx, hit.gy + 1) ? hit.gy * TILE : (hit.gy + 1) * TILE;
      return;
    }
    pendingNpc = null;
    if (!isBlocked(gx, gy)) { targetPx = gx * TILE; targetPy = gy * TILE; }
    else showToast("Terhalang pilar batu!");
  });

  let lastGuard = 0;
  function update(dt) {
    const spd = 175 * dt;
    const dx = targetPx - state.px, dy = targetPy - state.py, dist = Math.hypot(dx, dy);
    if (dist > 2) {
      if (Math.abs(dx) > 1) facing = dx >= 0 ? 1 : -1;
      walkStep += dt * 11;
      const nx = state.px + (dx / dist) * Math.min(spd, dist);
      const ny = state.py + (dy / dist) * Math.min(spd, dist);
      const ngx = Math.round(nx / TILE), ngy = Math.round(ny / TILE);
      if (!isBlocked(ngx, ngy)) {
        state.px = nx; state.py = ny; state.gx = ngx; state.gy = ngy;
        if (performance.now() - lastGuard > 1200) { lastGuard = performance.now(); guard.report("move"); }
      } else { targetPx = state.px; targetPy = state.py; }
    } else if (pendingNpc) {
      const npc = pendingNpc; pendingNpc = null; interactNpc(npc);
    }

    const pdx = (state.px - facing * TILE * 1.05) - state.pet.px;
    const pdy = (state.py + TILE * 0.55) - state.pet.py;
    const pd = Math.hypot(pdx, pdy);
    if (pd > 4) { state.pet.px += (pdx / pd) * Math.min(spd * 0.92, pd); state.pet.py += (pdy / pd) * Math.min(spd * 0.92, pd); }

    const m = curMap();
    camX = Math.max(0, Math.min(m.cols * TILE - canvas.width, state.px + TILE / 2 - canvas.width / 2));
    camY = Math.max(0, Math.min(m.rows * TILE - canvas.height, state.py + TILE / 2 - canvas.height / 2));
    document.getElementById("hud-coord").textContent = `${state.gx} ${state.gy}`;
  }

  function getPetFrameImg(tick) {
    const arr = db.props && db.props.pet_packs && db.props.pet_packs[state.petPackId];
    if (!arr || !arr.length) return null;
    const f = arr[Math.floor(tick / 150) % arr.length];
    return getImg(f);
  }

  function draw() {
    const m = curMap();
    const now = performance.now();
    ctx.fillStyle = "#161a1f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 1. Render Grid Peta Persis Formula pvtk_server_v4_8.py (L763-L767)
    const c0 = Math.max(0, Math.floor(camX / TILE)), c1 = Math.min(m.cols - 1, Math.ceil((camX + canvas.width) / TILE));
    const r0 = Math.max(0, Math.floor(camY / TILE)), r1 = Math.min(m.rows - 1, Math.ceil((camY + canvas.height) / TILE));
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const tsIdx = m.gridFn(r, c, m.cols, m.rows);
        const [iid, tc, tr] = m.tilesets[tsIdx] || m.tilesets[0];
        const sx = Math.floor(c * TILE - camX), sy = Math.floor(r * TILE - camY);
        const im = getImg(`assets/tiles/${iid}.png`);
        if (im && im.complete && im.naturalWidth >= 24) {
          ctx.drawImage(im, (c % tc) * 24, (r % tr) * 24, 24, 24, sx, sy, TILE, TILE);
        } else {
          ctx.fillStyle = (r + c) % 2 ? "#c2ba9c" : "#ada588";
          ctx.fillRect(sx, sy, TILE, TILE);
        }
      }
    }

    // 2. Render Props Peta Persis props_below (pilar 249.png)
    for (const [pgx, pgy, iid] of m.props) {
      const im = getImg(`assets/tiles/${iid}.png`);
      if (im && im.complete && im.naturalWidth > 0) {
        const pw = im.naturalWidth * ZOOM, ph = im.naturalHeight * ZOOM;
        const sx = Math.floor(pgx * TILE - camX), sy = Math.floor(pgy * TILE - camY);
        ctx.drawImage(im, sx, sy - (ph - TILE), pw, ph);
      }
    }

    // 3. Y-Sorted Entities (NPCs, Pet, Hero)
    const ents = mapNpcs().map(n => ({ y: n.gy * TILE, kind: "npc", data: n }));
    ents.push({ y: state.pet.py, kind: "pet" }, { y: state.py, kind: "hero" });
    ents.sort((a, b) => a.y - b.y);
    const bob = Math.sin(now / 200) * 2.2;
    const markImg = getImg("assets/common/11.png");
    const petIm = getPetFrameImg(now);
    const wingObj = WINGS.find(w => w.id === state.wingId);
    const wingImg = wingObj && wingObj.file ? getImg(wingObj.file) : null;

    for (const e of ents) {
      if (e.kind === "npc") {
        const n = e.data, sx = n.gx * TILE - camX + TILE / 2, sy = n.gy * TILE - camY + TILE * 0.72;
        ctx.fillStyle = "rgba(0,0,0,.38)"; ctx.beginPath(); ctx.ellipse(sx, sy + 4, 15, 5.5, 0, 0, Math.PI * 2); ctx.fill();
        drawSpr(ctx, resolveNpcSpr(n.icon1, n.id), sx, sy, now + n.id * 90, 1.35, false);
        if (markImg && markImg.complete && markImg.naturalWidth >= 74) {
          const mx = n.type === 9 ? 38 : 0;
          ctx.drawImage(markImg, mx, 0, 18, 29, sx - 8, sy - 68 + bob, 16, 24);
        }
        ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "#000";
        ctx.strokeText(n.name, sx, sy - 46); ctx.fillStyle = "#4affff"; ctx.fillText(n.name, sx, sy - 46);
      } else if (e.kind === "pet") {
        const sx = state.pet.px - camX + TILE / 2, sy = state.pet.py - camY + TILE * 0.72;
        ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(sx, sy + 3, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
        if (petIm && petIm.complete && petIm.naturalWidth > 0) {
          const sc = Math.min(48 / Math.max(petIm.naturalWidth, petIm.naturalHeight), 1.0);
          const dw = petIm.naturalWidth * sc, dh = petIm.naturalHeight * sc;
          ctx.save();
          ctx.translate(sx, sy - dh / 2 + bob * 0.6);
          if (facing < 0) ctx.scale(-1, 1);
          ctx.drawImage(petIm, -dw / 2, -dh / 2, dw, dh);
          ctx.restore();
        }
      } else {
        const sx = state.px - camX + TILE / 2, sy = state.py - camY + TILE * 0.74;
        const stepY = Math.abs(Math.sin(walkStep)) * 2.5;
        ctx.fillStyle = "rgba(0,0,0,.44)"; ctx.beginPath(); ctx.ellipse(sx, sy + 4, 16, 6, 0, 0, Math.PI * 2); ctx.fill();

        // Sayap asli APK
        if (wingImg && wingImg.complete && wingImg.naturalWidth > 0) {
          const flap = Math.sin(now / 150) * 3.5;
          const sw = Math.floor(wingImg.naturalWidth / 2), sh = Math.floor(wingImg.naturalHeight / 2);
          ctx.save(); ctx.translate(sx, sy - 22 + flap * 0.4);
          ctx.drawImage(wingImg, 0, 0, sw, sh, -42, -24, 40, 40);
          ctx.scale(-1, 1);
          ctx.drawImage(wingImg, 0, 0, sw, sh, -42, -24, 40, 40);
          ctx.restore();
        }

        // Karakter Hero Asli Rakitan .spr (bukan kotak biru lagi!)
        drawSpr(ctx, state.heroSprId, sx, sy - stepY, now, 1.45, facing < 0);

        // Berlian emas di atas hero (ciri khas APK PVTK)
        ctx.fillStyle = "#ffca28"; ctx.strokeStyle = "#5c2d00"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx, sy - 76 + bob); ctx.lineTo(sx + 6, sy - 68 + bob); ctx.lineTo(sx, sy - 60 + bob); ctx.lineTo(sx - 6, sy - 68 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "#000";
        ctx.strokeText(state.name, sx, sy - 50 - stepY); ctx.fillStyle = "#ffe878"; ctx.fillText(state.name, sx, sy - 50 - stepY);
      }
    }

    // 4. Update Mini-Canvas Pet di HUD Atas (utuh, tidak terpecah)
    if (petIm && petIm.complete && petIm.naturalWidth > 0) {
      petHudCtx.imageSmoothingEnabled = false;
      petHudCtx.clearRect(0, 0, 48, 48);
      const sc = Math.min(42 / Math.max(petIm.naturalWidth, petIm.naturalHeight), 1.2);
      const dw = petIm.naturalWidth * sc, dh = petIm.naturalHeight * sc;
      petHudCtx.drawImage(petIm, (48 - dw) / 2, (48 - dh) / 2, dw, dh);
    }

    // 5. Minimap Kanan Atas
    mmCtx.fillStyle = "#8a7d65"; mmCtx.fillRect(0, 0, 84, 80);
    mmCtx.fillStyle = "#a89b80"; mmCtx.fillRect(6, 6, 72, 68);
    const sxm = 84 / m.cols, sym = 80 / m.rows;
    mmCtx.fillStyle = "#4d4536"; m.props.forEach(([x, y]) => mmCtx.fillRect(x * sxm, y * sym, 3, 3));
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
    state.chat.push({ from, text }); if (state.chat.length > 40) state.chat.shift();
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
    document.getElementById("hud-map").textContent = curMap().name;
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
    state.px = state.gx * TILE; state.py = state.gy * TILE; targetPx = state.px; targetPy = state.py;
    state.pet.px = (state.gx - 1) * TILE; state.pet.py = state.gy * TILE;
    closeModal(); refreshHud(); saveState(); audio.playBgm(m.bgm || "bgm_town");
    showToast(`Tiba di ${m.name}`);
  }

  function interactNpc(npc) {
    audio.playSfx("npc_merchant_1");
    if (npc.type === 3 && npc.jump) {
      openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><p>${npc.talk_detail}</p><div class="card"><div class="card-info"><b>${MAPS[npc.jump[0]]?.name || "Map " + npc.jump[0]}</b><small>Koordinat (${npc.jump[1]}, ${npc.jump[2]})</small></div><button class="btn" onclick="PVTK.tp(${npc.jump[0]},${npc.jump[1]},${npc.jump[2]})">${npc.topic || "Teleport"}</button></div>`);
    } else if (npc.type === 2) PVTK.openModal("shop", npc.shopId || 1, npc.name);
    else if (npc.type === 7) PVTK.openModal("skills", 0, npc.name);
    else openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><p>${npc.talk_detail}</p><div class="card"><div class="card-info"><b>Misi & Hadiah</b><small>Lihat quest aktif server.</small></div><button class="btn" onclick="PVTK.openModal('quest')">Quest</button></div><div class="card"><div class="card-info"><b>Pulihkan HP & MP</b><small>Gratis.</small></div><button class="btn sec" onclick="PVTK.heal()">Pulihkan</button></div>`);
  }

  let battle = null;
  function renderBattle() {
    const en = battle.enemy, ep = Math.max(0, Math.round(en.hp / en.maxHp * 100)), pp = Math.max(0, Math.round(state.hp / state.maxHp * 100));
    openCustom(`Battle — ${curMap().name}`, `
      <div class="battle-arena">
        <div class="fighters">
          <div class="fighter"><div class="f-sprite"><canvas id="bf-hero" width="84" height="64"></canvas></div><b>${state.name}</b><div class="apk-bar"><div class="apk-fill hp" style="width:${pp}%"></div></div><small>${state.hp}/${state.maxHp}</small></div>
          <img class="vs-img" src="${BASE}assets/common/213.png" alt="VS">
          <div class="fighter"><div class="f-sprite"><canvas id="bf-mob" width="84" height="64"></canvas></div><b>${en.name}</b><div class="apk-bar"><div class="apk-fill hp" style="width:${ep}%"></div></div><small>${en.hp}/${en.maxHp}</small></div>
        </div>
        <div class="battle-log">${battle.logs.map(l => `<div>${l}</div>`).join("")}</div>
        ${battle.over ? `<button class="btn" style="width:100%" onclick="PVTK.closeModal()">Selesai</button>`
          : `<div class="battle-acts"><button class="btn" onclick="PVTK.bAct('atk')">🗡️ Serang</button><button class="btn red" onclick="PVTK.bAct('sk',1)">🔥 Api Naga</button><button class="btn sec" onclick="PVTK.bAct('sk',2)">⚡ Petir</button><button class="btn sec" onclick="PVTK.bAct('heal')">💚 Heal</button></div>`}
      </div>`);
    setTimeout(() => {
      const ch = document.getElementById("bf-hero")?.getContext("2d");
      const cm = document.getElementById("bf-mob")?.getContext("2d");
      if (ch) { ch.imageSmoothingEnabled = false; drawSpr(ch, state.heroSprId, 42, 56, performance.now(), 1.3, false); }
      if (cm) { cm.imageSmoothingEnabled = false; drawSpr(cm, "543", 42, 56, performance.now(), 1.25, true); }
    }, 30);
  }

  window.PVTK = {
    closeModal, tp: teleportTo,
    toggleMenu: () => { state.menuHidden = !state.menuHidden; refreshHud(); saveState(); audio.playSfx("sfx_ui_tab"); },
    toggleAudio: () => {
      audio.enabled = !audio.enabled;
      if (!audio.enabled && audio.bgm) audio.bgm.pause();
      else audio.playBgm(curMap().bgm || "bgm_town");
      document.getElementById("btn-audio").textContent = audio.enabled ? "🔊" : "🔇";
    },
    quickPotion: () => { state.hp = Math.min(state.maxHp, state.hp + 8000); state.mp = Math.min(state.maxMp, state.mp + 4000); audio.playSfx("sfx_potion_hp"); refreshHud(); saveState(); showToast("Potion digunakan!"); },
    heal: () => { state.hp = state.maxHp; state.mp = state.maxMp; audio.playSfx("skill_holy_heal_1"); refreshHud(); saveState(); showToast("HP & MP Penuh!"); },
    setFace: (i) => { state.faceIdx = i; refreshHud(); saveState(); PVTK.openModal("char"); },
    setRing: (i) => { state.ringIdx = i; refreshHud(); saveState(); PVTK.openModal("gm"); },
    setHeroSpr: (id) => { state.heroSprId = String(id); saveState(); showToast(`Skin .spr #${id} aktif!`); PVTK.openModal("char"); },
    setWing: (id) => { state.wingId = id; saveState(); PVTK.openModal("char"); },
    setPetPack: (id) => { state.petPackId = String(id); saveState(); showToast(`Pet/Mount Pack #${id} aktif!`); PVTK.openModal("pet"); },
    claimGear: (idx) => {
      const g = db.adminGear[idx]; if (!g) return;
      state.bag.push({ id: g.item_id, name: `${g.name} +${g.enhance_lv || 15}`, type: "gear", qty: 1, equipped: true });
      audio.playSfx("sfx_equip"); saveState(); showToast(`Dipakai: ${g.name}`);
    },
    clearCacheRedownload: async () => {
      localStorage.removeItem("pvtk_downloaded_pack_ver");
      if ("caches" in window) {
        const ks = await caches.keys();
        await Promise.all(ks.map(k => caches.delete(k)));
      }
      location.reload();
    },
    startBattle: () => {
      const mList = db.monsters.filter(m => +m.map_id === state.mapId);
      const pick = mList[0] || db.monsters[0] || { name: "Penjaga Sun City", hp_max: 2500, atk_max: 120, copper_reward: 1500 };
      battle = { enemy: { name: pick.name, hp: +pick.hp_max || 2500, maxHp: +pick.hp_max || 2500, atk: +pick.atk_max || 120, copper: +pick.copper_reward || 1500 }, logs: [`⚔️ Bertemu ${pick.name}!`], over: false };
      audio.playBgm("bgm_battle_normal"); renderBattle();
    },
    bAct: (kind) => {
      if (!battle || battle.over) return;
      const en = battle.enemy;
      if (kind === "heal") { state.hp = Math.min(state.maxHp, state.hp + 5500); audio.playSfx("skill_holy_heal_1"); battle.logs.unshift("💚 +5500 HP"); }
      else {
        const dmg = state.gmOneHit ? en.hp : Math.floor(state.atk * (kind === "atk" ? 1.15 : 2.8));
        en.hp = Math.max(0, en.hp - dmg); audio.playSfx(kind === "atk" ? "cmb_hit_normal_1" : "skill_fire_1");
        battle.logs.unshift(`💥 -${dmg} HP ke ${en.name}`);
      }
      if (en.hp <= 0) {
        battle.over = true; state.copper += en.copper; audio.playSfx("cmb_victory"); audio.playBgm(curMap().bgm || "bgm_town");
        battle.logs.unshift(`🏆 MENANG! +${en.copper} Copper`); saveState(); refreshHud(); guard.report("battle_win"); return renderBattle();
      }
      const ed = state.gmGod ? 1 : Math.max(10, en.atk); state.hp = Math.max(1, state.hp - ed);
      battle.logs.unshift(`👹 ${en.name}: -${ed} HP`); refreshHud(); renderBattle();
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
        const sprChoices = ["541", "542", "543", "545", "546", "547", "641", "642", "643"].filter(id => db.spr && db.spr.sprites[id]);
        const sprBtns = sprChoices.map(id => `<button class="btn ${state.heroSprId === id ? "" : "sec"}" onclick="PVTK.setHeroSpr('${id}')">SPR #${id}</button>`).join(" ");
        const wingBtns = WINGS.map(w => `<button class="btn ${state.wingId === w.id ? "" : "sec"}" onclick="PVTK.setWing('${w.id}')">${w.name}</button>`).join(" ");
        const faceBtns = Array.from({ length: 8 }, (_, i) => `<button class="btn ${state.faceIdx === i ? "" : "sec"}" onclick="PVTK.setFace(${i})">Wajah ${i+1}</button>`).join(" ");
        const gear = db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name} +${g.enhance_lv || 15}</b><small>${g.power_summary || "GM Gear"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Pakai</button></div>`).join("");
        openCustom("Karakter, Skin .SPR, Sayap & 18 Gear", `<div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>👑 VIP ${state.vip}</span></div><b>Pilih Model Karakter (.SPR Asli):</b><div class="tabs">${sprBtns}</div><b>Pilih Sayap:</b><div class="tabs">${wingBtns}</div><b>Potret HUD:</b><div class="tabs">${faceBtns}</div>${gear}`);
      } else if (type === "pet") {
        const packs = Object.entries((db.props && db.props.pet_packs) || {});
        const cells = packs.map(([id, arr]) => `<div class="skin-cell ${state.petPackId === id ? "active" : ""}" onclick="PVTK.setPetPack('${id}')"><img src="${BASE}${arr[0]}"><br><small>Pet/Mount #${id} (${arr.length}f)</small></div>`).join("");
        const psk = db.petSkills.map(s => `<div class="card"><div class="card-info"><b>${s.name}</b><small>${s.description || s.category}</small></div></div>`).join("");
        openCustom("Pet & Tunggangan Asli APK", `<div class="skin-grid">${cells}</div>${psk}`);
      } else if (type === "worldmap") {
        openCustom("Peta Dunia (5 Map Server)", Object.values(MAPS).map(m => `<div class="card"><div class="card-info"><b>${m.name}</b><small>ID ${m.id} • ${m.cols}×${m.rows} • Spawn (${m.spawn[0]},${m.spawn[1]})</small></div><button class="btn" onclick="PVTK.tp(${m.id})">Teleport</button></div>`).join(""));
      } else if (type === "near") {
        openCustom("NPC di Map Ini", mapNpcs().map(n => `<div class="card"><div class="card-info"><b>${n.name}</b><small>(${n.gx}, ${n.gy}) • icon1: ${n.icon1}</small></div><button class="btn sec" onclick="PVTK.closeModal()">OK</button></div>`).join(""));
      } else if (type === "bag") {
        const cat = arg || "bag";
        const gcnt = (db.props && db.props.gear_catalog_counts) || {};
        const tabs = `<div class="tabs">
          <button class="btn ${cat==="bag"?"":"sec"}" onclick="PVTK.openModal('bag','bag')">Tas (${state.bag.length})</button>
          <button class="btn ${cat==="weapon"?"":"sec"}" onclick="PVTK.openModal('bag','weapon')">Weapon (${gcnt.weapon||0})</button>
          <button class="btn ${cat==="armor"?"":"sec"}" onclick="PVTK.openModal('bag','armor')">Armor (${gcnt.armor||0})</button>
          <button class="btn ${cat==="ring"?"":"sec"}" onclick="PVTK.openModal('bag','ring')">Cincin (${gcnt.ring||0})</button>
          <button class="btn ${cat==="accessory"?"":"sec"}" onclick="PVTK.openModal('bag','accessory')">Aksesoris (${gcnt.accessory||0})</button>
        </div>`;
        const list = cat === "bag"
          ? state.bag.map(it => `<div class="card"><div class="card-info"><b>${it.name} ${it.equipped ? "[DIPAKAI]" : ""}</b><small>Qty: ${it.qty}</small></div></div>`).join("")
          : ((db.props && db.props.gear_samples && db.props.gear_samples[cat]) || []).map(it => `<div class="card"><div class="card-info"><b>${it.name}</b><small>APK Item ID #${it.id}</small></div></div>`).join("");
        openCustom("Tas & Properti Item APK", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>${tabs}${list}`);
      } else if (type === "shop") {
        openCustom(title || "Toko Equipment & Drop", db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name}</b><small>${g.power_summary || "Item PVTK"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Ambil</button></div>`).join(""));
      } else if (type === "skills") {
        openCustom(title || "Skill Master", db.skills.map(s => `<div class="card"><div class="card-info"><b>${s.name} (MP ${s.use_mp})</b><small>${s.description || s.category}</small></div></div>`).join(""));
      } else if (type === "quest") {
        openCustom("Quest & Drop Table", db.quests.map(q => `<div class="card"><div class="card-info"><b>${q.title}</b><small>${q.description}</small></div><b>+${q.reward_copper}🪙</b></div>`).join("") + db.dropTable.map(d => `<div class="card"><div class="card-info"><b>Drop: ${d.item_name}</b><small>Tier ${d.tier} • Peluang ${d.drop_chance_pct}%</small></div></div>`).join(""));
      } else if (type === "event") {
        openCustom("Realm Events & Daily Login", db.events.map(e => `<div class="card"><div class="card-info"><b>${e.title}</b><small>Boss: ${e.boss_name} Lv.${e.boss_level} • Map ${e.map_id}</small></div><button class="btn" onclick="PVTK.tp(${e.map_id},${e.npc_gx||14},${e.npc_gy||14})">Masuk</button></div>`).join("") + db.daily.map(d => `<div class="card"><div class="card-info"><b>Hari ${d.day_num}: ${d.title}</b><small>${d.bonus_desc || ""}</small></div><b>+${d.copper}🪙</b></div>`).join(""));
      } else if (type === "mail") {
        openCustom("Mail Inbox", state.mails.map(m => `<div class="card"><div class="card-info"><b>${m.title}</b><small>${m.body}</small></div><b>BARU</b></div>`).join(""));
      } else if (type === "social") {
        openCustom("Social & Guild", `<div class="card"><div class="card-info"><b>Guild: GiiNG Empire</b><small>Siap terhubung ke server multiplayer WebSocket.</small></div></div>`);
      } else if (type === "system") {
        const gcnt = (db.props && db.props.gear_catalog_counts) || {};
        openCustom("System, Data Pack & Security AI", `
          <div class="card"><div class="card-info"><b>Properti APK Terverifikasi</b><small>.SPR: ${(db.props?.available_spr_ids||[]).length} | Pet/Mount: ${Object.keys(db.props?.pet_packs||{}).length} | Weapon: ${gcnt.weapon||0} | Armor: ${gcnt.armor||0} | Ring: ${gcnt.ring||0} | Audio: ${(db.props?.audio_list||[]).length}</small></div></div>
          <div class="card"><div class="card-info"><b>Data Game Lokal (.pvpk)</b><small>Versi terpasang: ${localStorage.getItem("pvtk_downloaded_pack_ver") || "Belum diunduh"}</small></div><button class="btn" onclick="PVTK.clearCacheRedownload()">Unduh Ulang</button></div>
          <div class="card"><div class="card-info"><b>Security AI Localhost</b><small>${guard.active ? "✅ AI-GUARD aktif (HMAC valid)" : "ℹ️ Mode Cloudflare Edge Security"}</small></div></div>
          <div class="card"><div class="card-info"><b>Katalog Aset Visual</b><small>Lihat seluruh aset APK yang diekstrak.</small></div><a class="btn sec" href="${BASE}preview_all.html" target="_blank">Buka</a></div>`);
      } else if (type === "chat") {
        openCustom("Chat & GM Command", `<div style="background:rgba(0,0,0,.45);padding:8px;border-radius:8px;height:150px;overflow-y:auto;margin-bottom:8px">${state.chat.slice(-15).map(c => `<div><b style="color:var(--gold)">${c.from}:</b> ${c.text}</div>`).join("")}</div><form class="chat-form" onsubmit="PVTK.sendChat(event)"><input id="chat-in" placeholder="/tp 500, /tp 3000, /heal..."><button class="btn" type="submit">Kirim</button></form>`);
      } else {
        openCustom("MOD / GM Panel", `<div class="stat-bar"><span>👑 ${state.name}</span><span>Guard: ${guard.active ? "AI-LOCAL" : "CF-EDGE"}</span></div><div class="card"><div class="card-info"><b>GM One-Hit</b><small>1 serangan kalahkan musuh/boss.</small></div><button class="btn" onclick="PVTK.toggleOH()">${state.gmOneHit ? "AKTIF" : "MATI"}</button></div><div class="card"><div class="card-info"><b>Bingkai Avatar (216.png)</b><small>Ganti 3 warna bingkai asli APK.</small></div><button class="btn sec" onclick="PVTK.setRing((${state.ringIdx}+1)%3)">Ganti</button></div>`);
      }
    },
    toggleOH: () => { state.gmOneHit = !state.gmOneHit; saveState(); PVTK.openModal("gm"); },
  };

  loadSave();
  loadAllData();
  guard.init();
  refreshHud();
  addChat("[SYSTEM]", "PVTK Web v3 siap! Klik Char untuk pilih model .SPR, klik Pet untuk ganti Pet/Mount asli.");
  requestAnimationFrame(loop);
})();
