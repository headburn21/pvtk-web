/* PVTK Web 3D Edition v5 — Full 3D NPCs, 3D Buildings, Separated City Layout & 3D Turn-Based Battle */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const SAVE_KEY = "pvtk_web_3d_save_v5";
  const IS_LOCAL = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  const root = document.getElementById("pvtk-app");
  if (!root || !window.THREE) return;

  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>

    <div class="hud-top overworld-only">
      <div class="hud-left-pack">
        <div class="status-row">
          <div class="avatar-wrap" onclick="PVTK.openModal('char')" title="Karakter 3D & Gear">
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
          <span class="ver-badge">v5 3D</span>
          <span class="sec-badge" id="sec-badge">EDGE</span>
        </div>
      </div>

      <div class="minimap-wrap">
        <div class="minimap-box" onclick="PVTK.openModal('worldmap')">
          <canvas id="pvtk-minimap" width="84" height="80"></canvas>
          <div class="coord-tag" id="hud-coord">15 15</div>
        </div>
        <div class="map-title" id="hud-map">Sun City (Home)</div>
      </div>
    </div>

    <div class="side-left overworld-only">
      <button class="apk-fab" title="Event & Daily" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="11"></canvas></button>
      <button class="apk-fab" id="btn-audio" title="Audio APK (.ogg)" onclick="PVTK.toggleAudio()">🔊</button>
    </div>
    <div class="side-right overworld-only">
      <button class="apk-fab" title="Toko & Gear" onclick="PVTK.openModal('shop',1)"><canvas class="ic-cv" data-atlas="206" data-fid="18"></canvas></button>
      <button class="apk-fab modbtn" title="MOD / GM Panel" onclick="PVTK.openModal('gm')">MOD</button>
      <button class="apk-fab" title="Mulai Battle 3D" onclick="PVTK.startBattle()"><canvas class="ic-cv" data-atlas="206" data-fid="8"></canvas></button>
    </div>

    <div class="cam-bar overworld-only" title="Kontrol Kamera 3D">
      <button class="cam-btn" onclick="PVTK.rotCam(-0.45)">↺</button>
      <button class="cam-btn" onclick="PVTK.rotCam(0.45)">↻</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(-2.2)">+</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(2.2)">−</button>
    </div>

    <div class="chat-ticker overworld-only" id="chat-ticker"></div>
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

    <!-- 3D TURN-BASED BATTLE OVERLAY -->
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
          <b id="bu-ename">Golden Boss</b>
          <div class="apk-bar"><div class="apk-fill hp" id="bu-ehp" style="width:100%"></div></div>
          <small id="bu-etxt">50000 / 50000</small>
        </div>
      </div>

      <div class="b-bottom">
        <div class="b-ticker" id="b-ticker">⚔️ Pertarungan 3D Turn-Based dimulai! Pilih seranganmu.</div>
        <div class="b-cmd-grid" id="b-cmds">
          <button class="b-btn atk" onclick="PVTK.bAction('atk')">⚔️ Serang<small>Tebas 3D</small></button>
          <button class="b-btn fire" onclick="PVTK.bAction('fire')">🔥 Api Naga<small>MP 40 • 2.5x</small></button>
          <button class="b-btn" onclick="PVTK.bAction('bolt')">⚡ Petir<small>MP 55 • 3.0x</small></button>
          <button class="b-btn ult" onclick="PVTK.bAction('meteor')">☄️ Meteor<small>MP 85 • 4.2x</small></button>
          <button class="b-btn heal" onclick="PVTK.bAction('heal')">💚 Heal<small>+8000 HP</small></button>
          <button class="b-btn" onclick="PVTK.bAction('flee')">🏃 Kabur<small>Ke Kota</small></button>
        </div>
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

  // ==================== 5 PETA SERVER + PEMISAHAN POSISI NPC KE BANGUNAN 3D ====================
  const MAPS = {
    1000: {
      id: 1000, name: "Sun City (Home)", bgm: "bgm_town", cols: 30, rows: 30, spawn: [15, 16],
      sky: 0x6ea9e6, fog: 0x8dbce6, sun: 0xfff0cc, amb: 0x7e90ab, theme: "city",
      tilesets: [[497, 2, 1], [496, 2, 1], [162, 2, 2], [444, 2, 2]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 3 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 0 : ((r >= 13 && r <= 17) || (c >= 13 && c <= 17)) ? 1 : 2,
      props: [[11,10],[19,10],[11,20],[19,20],[12,6],[18,6],[12,24],[18,24]],
    },
    3000: {
      id: 3000, name: "Moon City (Home)", bgm: "bgm_snow", cols: 30, rows: 30, spawn: [15, 16],
      sky: 0x13203b, fog: 0x1b2d52, sun: 0xb8d8ff, amb: 0x5670a0, theme: "moon",
      tilesets: [[691, 2, 2], [928, 2, 1], [709, 2, 1]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 2 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 1 : 0,
      props: [[11,10],[19,10],[11,20],[19,20]],
    },
    1: {
      id: 1, name: "East Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [12, 13],
      sky: 0x76b8ea, fog: 0x99cae8, sun: 0xfff4d6, amb: 0x809c86, theme: "forest",
      tilesets: [[444, 2, 2], [803, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[9,9],[15,9]],
    },
    2: {
      id: 2, name: "West Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [12, 13],
      sky: 0xd49d6a, fog: 0xc28f63, sun: 0xffd5a6, amb: 0x8f775c, theme: "desert",
      tilesets: [[997, 2, 2], [996, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[9,9],[15,9]],
    },
    500: {
      id: 500, name: "Dragon Altar (Boss Raid)", bgm: "bgm_dungeon", cols: 28, rows: 28, spawn: [14, 16],
      sky: 0x2b0a0a, fog: 0x45120d, sun: 0xff6e3b, amb: 0x7a3428, theme: "lava",
      tilesets: [[106, 3, 3], [1146, 3, 3]],
      gridFn: (r, c, cols, rows) => (r >= 6 && r <= rows - 7 && c >= 6 && c <= cols - 7) ? 0 : 1,
      props: [[8,8],[20,8],[8,20],[20,20]],
    },
  };

  // Pemisahan Posisi NPC 3D agar tidak menumpuk: tiap NPC berdiri di depan bangunan 3D-nya sendiri!
  const NPC_SPREAD_3D = {
    "1000:1": [15, 7],   // Thành chủ -> Depan Istana Balai Kota Utara
    "1000:5": [8, 10],   // Thương Nhân Trang Bị -> Depan Toko Armor Barat
    "1000:6": [22, 10],  // Thương Nhân Vũ Khí -> Depan Pandai Besi Timur
    "1000:7": [8, 20],   // Quản Lý Kho -> Depan Gedung Gudang Barat Daya
    "1000:8": [22, 20],  // Sư phụ -> Depan Dojo Skill Tenggara
    "1000:9": [15, 22],  // Thủ Vệ Thành -> Penjaga Gerbang Selatan
    "1000:3": [4, 15],   // Cổng Làng -> Portal Gerbang Barat
    "1000:2": [26, 15],  // Đá Dịch Chuyển -> Portal Gerbang Timur
    "1000:4": [15, 26],  // Điểm truyền tống -> Portal Gerbang Selatan
    "3000:1": [15, 7],
    "3000:5": [8, 12],
    "3000:6": [22, 12],
    "3000:4": [5, 15],
    "3000:3": [25, 15],
    "3000:2": [15, 25],
    "1:1": [12, 7],
    "1:2": [7, 13],
    "1:3": [19, 12],
    "2:1": [12, 7],
    "2:2": [7, 13],
    "2:3": [19, 12],
    "500:1": [14, 9],
    "500:2": [8, 15],
    "500:3": [14, 22],
  };

  const WINGS = [
    { id: "red", name: "Sayap Naga Merah", file: "assets/ani/14169.png" },
    { id: "ice", name: "Sayap Es Astral", file: "assets/ani/18117.png" },
    { id: "gold", name: "Sayap Emas VIP", file: "assets/ani/18123.png" },
    { id: "none", name: "Tanpa Sayap", file: "" },
  ];

  const PET_3D_LIST = [
    { id: "dragon", name: "Celestial Dragon 3D", ic: "🐉", desc: "Naga Emas bersayap 3D (GM Pet)" },
    { id: "fox", name: "Golden Fox 3D", ic: "🦊", desc: "Rubah Ekor Api 3D lincah" },
    { id: "wolf", name: "Frost Wolf 3D", ic: "🐺", desc: "Serigala Es 3D berzirah" },
    { id: "cloud", name: "Nimbus Cloud 3D", ic: "☁️", desc: "Awan Terbang 3D dengan aura petir" },
  ];

  // Audio .ogg APK
  const audio = {
    enabled: true, bgm: null, curBgm: "",
    playSfx(n) { if (!this.enabled) return; try { const a = new Audio(`${BASE}assets/audio/${n}.ogg`); a.volume = 0.52; a.play().catch(() => {}); } catch {} },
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

  // Security AI Localhost + Cloudflare Edge
  const guard = {
    token: "", active: false,
    async init() {
      const badge = document.getElementById("sec-badge");
      if (!IS_LOCAL) {
        try { const r = await fetch(`${BASE}api/session`); if (r.ok) badge.textContent = "CF-SEC"; } catch {}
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
          type, player: state.name, gx: Math.round(state.gx), gy: Math.round(state.gy),
          hp: state.hp, atk: state.atk, level: state.level, vip: state.vip,
          copper: state.copper, gm_verified: state.name.includes("[GM]"),
        }),
      }).catch(() => {});
    },
  };

  let db = { npcs: [], monsters: [], skills: [], petSkills: [], adminGear: [], events: [], daily: [], quests: [], dropTable: [], props: null };

  let state = {
    name: "[GM]giing", level: 99, vip: 10, faceIdx: 0, ringIdx: 0,
    wingId: "red", pet3dId: "dragon", spreadNpc: true, menuHidden: false,
    hp: 25000, maxHp: 25000, mp: 12000, maxMp: 12000,
    exp: 8500, maxExp: 10000, atk: 2450, def: 1650, cp: 999999,
    str: 500, con: 500, agi: 500, ilt: 300, wis: 300, attrPts: 50,
    copper: 9999999, gold: 99999,
    mapId: 1000, gx: 15, gy: 16,
    gmGod: false, gmOneHit: false,
    pet: { name: "[GM] Celestial Dragon", lv: 99, bonusAtk: 950, x: 13.8, z: 16.5 },
    bag: [
      { id: 10001, name: "Super HP Potion (+8000)", type: "potion", qty: 30, healHp: 8000 },
      { id: 20001, name: "[GM] Pedang Naga +15", type: "weapon", qty: 1, equipped: true },
    ],
    mails: [{ id: 1, title: "Hadiah Pendiri GiiNG", body: "500.000 Copper + 10.000 Daun Emas + Box Pet.", copper: 500000, gold: 10000, claimed: false }],
    chat: [{ from: "[SYSTEM]", text: "PVTK 3D v5 aktif! NPC 3D sudah dipisah ke tiap bangunan & Battle 3D Turn-Based siap." }],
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

  // ==================== THREE.JS 3D SCENE & HELPERS ====================
  const canvas = document.getElementById("pvtk-game");
  const mmCtx = document.getElementById("pvtk-minimap").getContext("2d");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.5, 320);

  const ambLight = new THREE.AmbientLight(0x8899bb, 0.85);
  scene.add(ambLight);
  const sunLight = new THREE.DirectionalLight(0xfff0cc, 1.05);
  sunLight.position.set(24, 36, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.left = -26; sunLight.shadow.camera.right = 26;
  sunLight.shadow.camera.top = 26; sunLight.shadow.camera.bottom = -26;
  scene.add(sunLight);

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const battleGroup = new THREE.Group();
  battleGroup.position.set(200, 0, 200);
  scene.add(battleGroup);

  const vfxGroup = new THREE.Group();
  scene.add(vfxGroup);

  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin("anonymous");
  function loadTex(rel, pixel = true) {
    const t = texLoader.load(`${BASE}${rel}`);
    if (pixel) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; }
    return t;
  }

  function makeLabelSprite(text, color = "#4affff", bg = false) {
    const cv = document.createElement("canvas");
    cv.width = 300; cv.height = 52;
    const c = cv.getContext("2d");
    if (bg) { c.fillStyle = "rgba(8,12,22,.65)"; c.fillRect(18, 8, 264, 36); }
    c.font = "bold 22px system-ui,sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.lineWidth = 6; c.strokeStyle = "#000"; c.strokeText(text, 150, 26);
    c.fillStyle = color; c.fillText(text, 150, 26);
    const tex = new THREE.CanvasTexture(cv);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(3.2, 0.56, 1);
    return sp;
  }

  // ==================== MODEL BUILDER 3D: KARAKTER, NPC, PET, MONSTER/BOSS ====================
  function buildHumanoid3D(opts = {}) {
    const g = new THREE.Group();
    const scale = opts.scale || 1.0;
    const armorMat = new THREE.MeshStandardMaterial({ color: opts.armor || 0x2a56a8, metalness: 0.4, roughness: 0.4 });
    const trimMat = new THREE.MeshStandardMaterial({ color: opts.trim || 0xffc845, metalness: 0.72, roughness: 0.25 });
    const legMat = new THREE.MeshStandardMaterial({ color: opts.legs || 0x1d263d, roughness: 0.65 });
    const skinMat = new THREE.MeshStandardMaterial({ color: opts.skin || 0xffd6b0, roughness: 0.6 });
    const hairMat = new THREE.MeshStandardMaterial({ color: opts.hair || 0x3b2318, roughness: 0.75 });

    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.22), legMat);
    leftLeg.position.set(-0.14, 0.25, 0); leftLeg.castShadow = true;
    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.22), legMat);
    rightLeg.position.set(0.14, 0.25, 0); rightLeg.castShadow = true;

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.34), armorMat);
    torso.position.set(0, 0.84, 0); torso.castShadow = true;
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.38), trimMat);
    chest.position.set(0, 0.98, 0);
    const pauldronL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.36), trimMat); pauldronL.position.set(-0.38, 1.12, 0);
    const pauldronR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.36), trimMat); pauldronR.position.set(0.38, 1.12, 0);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), skinMat);
    head.position.set(0, 1.4, 0); head.castShadow = true;
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x141414 });
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), eyeMat); eyeL.position.set(-0.09, 1.42, 0.215);
    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), eyeMat); eyeR.position.set(0.09, 1.42, 0.215);
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.2, 0.46), hairMat);
    hair.position.set(0, 1.56, -0.02);

    const leftArm = new THREE.Group(); leftArm.position.set(-0.39, 1.08, 0);
    const laMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), armorMat); laMesh.position.y = -0.22; laMesh.castShadow = true;
    leftArm.add(laMesh);

    const rightArm = new THREE.Group(); rightArm.position.set(0.39, 1.08, 0);
    const raMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), armorMat); raMesh.position.y = -0.22; raMesh.castShadow = true;
    rightArm.add(raMesh);

    g.add(leftLeg, rightLeg, torso, chest, pauldronL, pauldronR, head, eyeL, eyeR, hair, leftArm, rightArm);

    // Topi / Mahkota sesuai peran
    if (opts.hat === "crown") {
      const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.2, 6), trimMat); cr.position.set(0, 1.72, 0); g.add(cr);
    } else if (opts.hat === "straw") {
      const st = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.24, 12), new THREE.MeshStandardMaterial({ color: 0xd9b86c })); st.position.set(0, 1.7, 0); g.add(st);
    } else if (opts.hat === "helm") {
      const hm = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.34, 6), trimMat); hm.position.set(0, 1.74, 0); g.add(hm);
    } else if (opts.hat === "wizard") {
      const wMat = new THREE.MeshStandardMaterial({ color: opts.hatColor || 0x451b6b, roughness: 0.55 });
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.05, 12), wMat); brim.position.set(0, 1.63, 0);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.58, 10), wMat); cone.position.set(0, 1.92, -0.02); cone.rotation.x = -0.15;
      g.add(brim, cone);
    } else if (opts.hat === "hood") {
      const hd = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.46, 0.46), armorMat); hd.position.set(0, 1.46, -0.04); g.add(hd);
    }
    if (opts.beard) {
      const bd = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 6), new THREE.MeshStandardMaterial({ color: 0xf0f2f5 }));
      bd.rotation.x = Math.PI; bd.position.set(0, 1.12, 0.22); g.add(bd);
    }
    if (opts.backpack) {
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.24), new THREE.MeshStandardMaterial({ color: 0x7c4e24 }));
      bp.position.set(0, 0.92, -0.28); bp.castShadow = true; g.add(bp);
    }

    // Jubah belakang
    if (opts.cape) {
      const cape = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.82, 0.06), new THREE.MeshStandardMaterial({ color: opts.cape }));
      cape.position.set(0, 0.72, -0.2); g.add(cape);
    }

    // Senjata 3D di tangan kanan
    if (opts.weapon === "sword" || opts.weapon === "greatsword") {
      const len = opts.weapon === "greatsword" ? 1.35 : 0.98;
      const wGrp = new THREE.Group();
      const bl = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, len, 0.16),
        new THREE.MeshStandardMaterial({ color: opts.weaponColor || 0x6ceeff, emissive: opts.weaponGlow || 0x1a78b8, metalness: 0.8, roughness: 0.15 })
      );
      bl.position.y = len * 0.55;
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.12), trimMat);
      wGrp.add(bl, hl); wGrp.position.set(0, -0.42, 0.22); wGrp.rotation.x = Math.PI / 2.6;
      rightArm.add(wGrp);
    } else if (opts.weapon === "spear" || opts.weapon === "staff") {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.85, 6), new THREE.MeshStandardMaterial({ color: 0x6b4423 }));
      pole.position.set(0, 0.1, 0.24);
      const tip = new THREE.Mesh(
        opts.weapon === "staff" ? new THREE.OctahedronGeometry(0.16, 0) : new THREE.ConeGeometry(0.1, 0.35, 5),
        new THREE.MeshStandardMaterial({ color: opts.weapon === "staff" ? 0x64f0ff : 0xdce4f0, emissive: opts.weapon === "staff" ? 0x1878a8 : 0x000000 })
      );
      tip.position.set(0, 1.08, 0.24);
      rightArm.add(pole, tip);
    } else if (opts.weapon === "hammer") {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6), new THREE.MeshStandardMaterial({ color: 0x5c3a1e }));
      handle.position.set(0, -0.35, 0.25); handle.rotation.x = Math.PI / 2.8;
      const headH = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), new THREE.MeshStandardMaterial({ color: 0x555c66, metalness: 0.7 }));
      headH.position.set(0, -0.18, 0.55);
      rightArm.add(handle, headH);
    }

    if (opts.shield) {
      const sh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.62, 0.48), trimMat);
      sh.position.set(-0.14, -0.24, 0.18); leftArm.add(sh);
    }

    // Sayap 3D opsional
    let wingPivotL = null, wingPivotR = null;
    if (opts.withWings) {
      const wg = new THREE.PlaneGeometry(1.2, 1.2);
      const wmL = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, alphaTest: 0.15 });
      const wmR = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, alphaTest: 0.15 });
      const wL = new THREE.Mesh(wg, wmL), wR = new THREE.Mesh(wg, wmR);
      wingPivotL = new THREE.Group(); wingPivotL.position.set(-0.18, 1.05, -0.22); wL.position.set(-0.54, 0.1, 0); wingPivotL.add(wL);
      wingPivotR = new THREE.Group(); wingPivotR.position.set(0.18, 1.05, -0.22); wR.position.set(0.54, 0.1, 0); wR.scale.x = -1; wingPivotR.add(wR);
      g.add(wingPivotL, wingPivotR);
      g.userData.wingMats = [wmL, wmR];
    }

    g.scale.setScalar(scale);
    return { group: g, leftLeg, rightLeg, leftArm, rightArm, wingPivotL, wingPivotR };
  }

  function buildPet3D(kind = "dragon") {
    const g = new THREE.Group();
    let wingL = null, wingR = null;
    if (kind === "dragon") {
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0x22a89c, emissive: 0x093834, roughness: 0.35 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xffcf40, metalness: 0.75, roughness: 0.2 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.72), bodyMat); body.position.y = 0.75; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.38), bodyMat); head.position.set(0, 0.96, 0.44);
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 5), goldMat); hornL.position.set(-0.12, 1.18, 0.38);
      const hornR = hornL.clone(); hornR.position.x = 0.12;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 6), goldMat); tail.rotation.x = -Math.PI / 2.2; tail.position.set(0, 0.72, -0.58);
      wingL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.42), goldMat); wingL.position.set(-0.48, 0.92, 0);
      wingR = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.42), goldMat); wingR.position.set(0.48, 0.92, 0);
      g.add(body, head, hornL, hornR, tail, wingL, wingR);
    } else if (kind === "fox" || kind === "wolf") {
      const col = kind === "fox" ? 0xe87e24 : 0xd8e8ff;
      const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.68), m); body.position.y = 0.42; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.36), m); head.position.set(0, 0.65, 0.4);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 4), m); earL.position.set(-0.12, 0.88, 0.36);
      const earR = earL.clone(); earR.position.x = 0.12;
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshStandardMaterial({ color: kind === "fox" ? 0xffd25a : 0x70b8ff }));
      tail.position.set(0, 0.56, -0.48);
      [[-0.14, 0.22], [0.14, 0.22], [-0.14, -0.22], [0.14, -0.22]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.28, 0.11), m); leg.position.set(lx, 0.14, lz); g.add(leg);
      });
      g.add(body, head, earL, earR, tail);
    } else {
      const cMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, emissive: 0x2b4570, roughness: 0.5 });
      [[0, 0.65, 0, 0.38], [-0.32, 0.58, 0, 0.28], [0.32, 0.58, 0, 0.28], [0, 0.62, 0.26, 0.25]].forEach(([x, y, z, r]) => {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), cMat); sp.position.set(x, y, z); sp.castShadow = true; g.add(sp);
      });
    }
    const aura = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.46, 20), new THREE.MeshBasicMaterial({ color: 0x4affff, side: THREE.DoubleSide, transparent: true, opacity: 0.6 }));
    aura.rotation.x = -Math.PI / 2; aura.position.y = 0.03;
    g.add(aura);
    return { group: g, wingL, wingR };
  }

  function buildMonster3D(mob) {
    const nm = (mob.name || "").toLowerCase();
    // 1. Dragon Boss 3D Raksasa
    if (nm.includes("dragon") || nm.includes("long") || nm.includes("naga")) {
      const g = new THREE.Group();
      const bodyM = new THREE.MeshStandardMaterial({ color: 0x991818, emissive: 0x3b0606, roughness: 0.4 });
      const hornM = new THREE.MeshStandardMaterial({ color: 0xffaa2b, emissive: 0x5c2400, metalness: 0.6 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 1.75), bodyM); body.position.y = 1.35; body.castShadow = true;
      const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: 0xff6e1a })); chestCore.position.set(0, 1.45, 0.85);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.85, 0.55), bodyM); neck.position.set(0, 2.05, 0.72);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.68, 0.95), bodyM); head.position.set(0, 2.48, 1.05);
      const hL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.62, 5), hornM); hL.position.set(-0.32, 2.95, 0.9);
      const hR = hL.clone(); hR.position.x = 0.32;
      const wL = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 1.05), hornM); wL.position.set(-1.35, 1.9, -0.1);
      const wR = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 1.05), hornM); wR.position.set(1.35, 1.9, -0.1);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.6, 6), bodyM); tail.rotation.x = -Math.PI / 2.2; tail.position.set(0, 1.1, -1.45);
      g.add(body, chestCore, neck, head, hL, hR, wL, wR, tail);
      return { group: g, wingL: wL, wingR: wR };
    }
    // 2. Golden Boss / Knight Boss 3D
    if (nm.includes("boss") || nm.includes("golden") || +mob.hp_max >= 10000) {
      const h = buildHumanoid3D({
        scale: 1.42, armor: 0xb87e14, trim: 0xffe46b, legs: 0x523108, hair: 0x260909,
        hat: "crown", cape: 0xa8161e, weapon: "greatsword", weaponColor: 0xffb833, weaponGlow: 0x993d00, shield: true,
      });
      const aura = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.25, 24), new THREE.MeshBasicMaterial({ color: 0xffb833, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
      aura.rotation.x = -Math.PI / 2; aura.position.y = 0.04;
      h.group.add(aura);
      return h;
    }
    // 3. Slime 3D
    if (nm.includes("slime")) {
      const g = new THREE.Group();
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.78, 16, 14), new THREE.MeshStandardMaterial({ color: 0x3be86c, emissive: 0x0d5c24, transparent: true, opacity: 0.86, roughness: 0.2 }));
      s.scale.set(1.15, 0.85, 1.15); s.position.y = 0.65; s.castShadow = true;
      const eyeM = new THREE.MeshBasicMaterial({ color: 0x111111 });
      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), eyeM); e1.position.set(-0.25, 0.78, 0.75);
      const e2 = e1.clone(); e2.position.x = 0.25;
      g.add(s, e1, e2);
      return { group: g };
    }
    // 4. Wolf / Beast 3D
    if (nm.includes("wolf") || nm.includes("serigala") || nm.includes("beast")) {
      const w = buildPet3D("wolf"); w.group.scale.setScalar(1.65); return w;
    }
    // 5. Default Armored Bandit / Skeleton / Guardian 3D
    return buildHumanoid3D({
      scale: 1.18, armor: 0x454e5e, trim: 0xd44638, legs: 0x22262e,
      hat: "helm", weapon: "greatsword", weaponColor: 0xff5a4a, weaponGlow: 0x6b140e, shield: true,
    });
  }

  // ==================== ARSITEKTUR BANGUNAN 3D SESUAI GAME ====================
  function addPagodaPalace3D(x, z, roofColor = 0xb52420, trimColor = 0xffc845) {
    const g = new THREE.Group();
    const stoneM = new THREE.MeshStandardMaterial({ color: 0xa69d8b, roughness: 0.85 });
    const wallM = new THREE.MeshStandardMaterial({ color: 0xebe0c7, roughness: 0.75 });
    const redM = new THREE.MeshStandardMaterial({ color: 0x941f1c, roughness: 0.55 });
    const roofM = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.45 });
    const goldM = new THREE.MeshStandardMaterial({ color: trimColor, metalness: 0.7, roughness: 0.25 });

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

    [-3.4, -1.6, 1.6, 3.4].forEach(px => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.7, 8), redM);
      col.position.set(px, 1.95, 2.2); col.castShadow = true; g.add(col);
    });
    g.position.set(x, 0, z);
    worldGroup.add(g);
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
      const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.6, 0.75), wallM); chimney.position.set(1.4, 3.2, -0.9);
      const fire = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff621a })); fire.position.set(1.5, 0.75, 1.1);
      g.add(chimney, fire);
    } else if (type === "warehouse") {
      [[-1.4, 1.3], [-1.4, 0.65], [1.4, 1.25]].forEach(([cx, cz]) => {
        const cr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), woodM); cr.position.set(cx, 0.61, cz); cr.castShadow = true; g.add(cr);
      });
    } else if (type === "dojo") {
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0x38f0ff })); orb.position.set(0, 4.35, -0.1);
      g.add(orb);
    }

    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    worldGroup.add(g);
  }

  function addCityGate3D(x, z, rotY = 0, roofColor = 0xa82420) {
    const g = new THREE.Group();
    const stoneM = new THREE.MeshStandardMaterial({ color: 0x7d7970, roughness: 0.9 });
    const roofM = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.5 });
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.4, 1.1), stoneM); p1.position.set(-1.9, 1.7, 0); p1.castShadow = true;
    const p2 = p1.clone(); p2.position.x = 1.9;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.75, 1.3), stoneM); beam.position.y = 3.6; beam.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.3, 4), roofM); roof.position.y = 4.55; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
    g.add(p1, p2, beam, roof);
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    worldGroup.add(g);
  }

  function addTree3D(x, z, desert = false) {
    const g = new THREE.Group();
    if (desert) {
      const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.5, 8), new THREE.MeshStandardMaterial({ color: 0x3b8c3b }));
      c1.position.y = 0.75; c1.castShadow = true; g.add(c1);
    } else {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 1.1, 7), new THREE.MeshStandardMaterial({ color: 0x6b4423 }));
      trunk.position.y = 0.55; trunk.castShadow = true;
      const l1 = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.45, 7), new THREE.MeshStandardMaterial({ color: 0x2c7d34 })); l1.position.y = 1.65; l1.castShadow = true;
      const l2 = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.15, 7), new THREE.MeshStandardMaterial({ color: 0x3ba144 })); l2.position.y = 2.38; l2.castShadow = true;
      g.add(trunk, l1, l2);
    }
    g.position.set(x, 0, z);
    worldGroup.add(g);
  }

  function addLantern3D(x, z, color = 0xff9933) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 6), new THREE.MeshStandardMaterial({ color: 0x423830 }));
    pole.position.y = 1.1;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color }));
    lamp.position.y = 2.25;
    g.add(pole, lamp);
    g.position.set(x, 0, z);
    worldGroup.add(g);
  }

  // ==================== HERO 3D & PET 3D OVERWORLD ====================
  const heroRoot = new THREE.Group();
  scene.add(heroRoot);
  const heroRig = buildHumanoid3D({ armor: 0x2a56a8, trim: 0xffcc40, hair: 0xa6391c, weapon: "sword", withWings: true });
  heroRoot.add(heroRig.group);

  const heroDiamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0x805000, metalness: 0.7, roughness: 0.2 })
  );
  heroDiamond.position.y = 2.55;
  heroRoot.add(heroDiamond);
  const heroLabel = makeLabelSprite(state.name, "#ffe878");
  heroLabel.position.y = 2.18;
  heroRoot.add(heroLabel);

  function updateHeroWings() {
    const w = WINGS.find(x => x.id === state.wingId) || WINGS[0];
    const vis = !!w.file;
    heroRig.wingPivotL.visible = vis; heroRig.wingPivotR.visible = vis;
    if (vis) {
      const t = loadTex(w.file, true); t.repeat.set(0.5, 0.5); t.offset.set(0, 0.5);
      heroRig.group.userData.wingMats.forEach(m => { m.map = t; m.needsUpdate = true; });
    }
  }

  const petRoot = new THREE.Group();
  scene.add(petRoot);
  let petRig = null;
  function rebuildOverworldPet() {
    while (petRoot.children.length) petRoot.remove(petRoot.children[0]);
    petRig = buildPet3D(state.pet3dId);
    petRoot.add(petRig.group);
    const meta = PET_3D_LIST.find(p => p.id === state.pet3dId) || PET_3D_LIST[0];
    document.getElementById("hud-pet-ic").textContent = meta.ic;
  }

  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.42, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd25a, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  targetRing.rotation.x = -Math.PI / 2; targetRing.position.y = 0.05; targetRing.visible = false;
  scene.add(targetRing);

  // ==================== BUILD 3D MAP & 3D NPCs ====================
  let groundMesh = null, groundTexCanvas = null, groundTexture = null;
  let npcItems = [], portalRings = [];

  function npcPos(n) {
    const k = `${n.map_id}:${n.id}`;
    if (state.spreadNpc && NPC_SPREAD_3D[k]) return NPC_SPREAD_3D[k];
    return [n.gx, n.gy];
  }

  function paintGroundTexture(m) {
    if (!groundTexCanvas) return;
    const c = groundTexCanvas.getContext("2d"); c.imageSmoothingEnabled = false;
    for (let r = 0; r < m.rows; r++) {
      for (let col = 0; col < m.cols; col++) {
        const tsIdx = m.gridFn(r, col, m.cols, m.rows);
        const [iid, tc, tr] = m.tilesets[tsIdx] || m.tilesets[0];
        const im = getImg(`assets/tiles/${iid}.png`);
        if (im && im.complete && im.naturalWidth >= 24) {
          c.drawImage(im, (col % tc) * 24, (r % tr) * 24, 24, 24, col * 24, r * 24, 24, 24);
        } else {
          c.fillStyle = (r + col) % 2 ? "#c2ba9c" : "#ada588";
          c.fillRect(col * 24, r * 24, 24, 24);
        }
      }
    }
    if (groundTexture) groundTexture.needsUpdate = true;
  }

  function buildNpcModel3D(n) {
    const nm = (n.name || "").toLowerCase();
    // Portal 3D Bercahaya (npc_type === 3)
    if (n.type === 3) {
      const grp = new THREE.Group();
      const stoneM = new THREE.MeshStandardMaterial({ color: 0x5c6678, roughness: 0.7 });
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.3, 0.32), stoneM); pL.position.set(-0.78, 1.15, 0); pL.castShadow = true;
      const pR = pL.clone(); pR.position.x = 0.78;
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.32, 0.42), stoneM); top.position.y = 2.35; top.castShadow = true;
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 10, 24), new THREE.MeshBasicMaterial({ color: 0x38e0ff }));
      ring1.position.y = 1.25;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 20), new THREE.MeshBasicMaterial({ color: 0xffd25a }));
      ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.1;
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20), new THREE.MeshBasicMaterial({ color: 0x2299ff, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
      core.position.y = 1.25;
      grp.add(pL, pR, top, ring1, ring2, core);
      portalRings.push(ring1, ring2);
      return grp;
    }
    // NPC Manusia 3D sesuai peran (Bahasa Indonesia)
    let cfg = { armor: 0x9c2838, trim: 0xffcf4a, hat: "crown", cape: 0x8a1520, weapon: "staff" };
    if (nm.includes("pandai besi") || nm.includes("senjata")) cfg = { armor: 0x593a24, trim: 0xc2c8d4, weapon: "hammer", backpack: true };
    else if (nm.includes("misterius")) cfg = { armor: 0x3c1f5e, trim: 0xc47cff, hat: "wizard", hatColor: 0x2b1247, cape: 0x240f3b, weapon: "staff" };
    else if (nm.includes("bekal") || nm.includes("barang") || nm.includes("pedagang") || n.type === 2) cfg = { armor: 0x1e8058, trim: 0xffd25a, hat: "straw", backpack: true };
    else if (n.type === 7 || nm.includes("guru")) cfg = { armor: 0x27428f, trim: 0x4affff, hat: "straw", cape: 0x172961, weapon: "sword", beard: true };
    else if (nm.includes("gudang")) cfg = { armor: 0x6b4585, trim: 0xffd25a, backpack: true };
    else if (nm.includes("tetua")) cfg = { armor: 0xb88b4a, trim: 0xfff0c2, hair: 0xe8ecf2, beard: true, weapon: "staff" };
    else if (nm.includes("hutan")) cfg = { armor: 0x2a6638, trim: 0x99d96b, hat: "hood", cape: 0x1e4a28, weapon: "spear" };
    else if (nm.includes("pengawal") || nm.includes("prajurit")) cfg = { armor: 0x3d4e6b, trim: 0xe0b548, hat: "helm", weapon: "spear", shield: true };
    else if (nm.includes("penyihir")) cfg = { armor: 0x4f1e6b, trim: 0xff7b47, hat: "wizard", hatColor: 0x3d145c, cape: 0x2b0a3d, weapon: "staff", beard: true };

    const rig = buildHumanoid3D(cfg);
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.58, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: n.type === 2 ? 0x28ba76 : 0xd4a74a, roughness: 0.45 })
    );
    pad.position.y = 0.04;
    rig.group.add(pad);
    return rig.group;
  }

  function buildMap3D() {
    while (worldGroup.children.length) worldGroup.remove(worldGroup.children[0]);
    npcItems = []; portalRings = [];

    const m = curMap();
    scene.background = new THREE.Color(m.sky);
    scene.fog = new THREE.FogExp2(m.fog, 0.014);
    sunLight.color.setHex(m.sun);
    ambLight.color.setHex(m.amb);

    // 1. Lantai 3D bertekstur ubin asli APK
    groundTexCanvas = document.createElement("canvas");
    groundTexCanvas.width = m.cols * 24; groundTexCanvas.height = m.rows * 24;
    groundTexture = new THREE.CanvasTexture(groundTexCanvas);
    groundTexture.magFilter = THREE.NearestFilter;
    groundTexture.minFilter = THREE.LinearMipmapLinearFilter;
    paintGroundTexture(m);
    m.tilesets.forEach(([iid]) => {
      const im = getImg(`assets/tiles/${iid}.png`);
      if (im && !im.complete) im.addEventListener("load", () => paintGroundTexture(m));
    });

    groundMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(m.cols, m.rows),
      new THREE.MeshStandardMaterial({ map: groundTexture, roughness: 0.9, metalness: 0.05 })
    );
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.set(m.cols / 2, 0, m.rows / 2);
    groundMesh.receiveShadow = true;
    worldGroup.add(groundMesh);

    const skirt = new THREE.Mesh(
      new THREE.BoxGeometry(m.cols + 1.6, 1.4, m.rows + 1.6),
      new THREE.MeshStandardMaterial({ color: m.theme === "lava" ? 0x3b120c : 0x3b4048 })
    );
    skirt.position.set(m.cols / 2, -0.72, m.rows / 2);
    worldGroup.add(skirt);

    // 2. Pilar Batu 3D APK (249.png)
    const pilTex = loadTex("assets/tiles/249.png", true);
    const pilMat = new THREE.MeshStandardMaterial({ map: pilTex, roughness: 0.85 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xbcb6a4, roughness: 0.7 });
    for (const [pgx, pgy] of m.props) {
      const pGrp = new THREE.Group();
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.34, 1.08), capMat); b.position.y = 0.17; b.castShadow = true;
      const mid = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.25, 0.8), pilMat); mid.position.y = 1.42; mid.castShadow = true;
      const tp = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.26, 1.06), capMat); tp.position.y = 2.66; tp.castShadow = true;
      pGrp.add(b, mid, tp);
      pGrp.position.set(pgx + 0.5, 0, pgy + 0.5);
      worldGroup.add(pGrp);
    }

    // 3. Bangunan 3D, Tembok Benteng, Gerbang, Lentera & Pohon sesuai tema map
    if (m.theme === "city" || m.theme === "moon") {
      const roofCol = m.theme === "moon" ? 0x264b96 : 0xb52420;
      const wallM = new THREE.MeshStandardMaterial({ color: m.theme === "moon" ? 0x4b5875 : 0x878073, roughness: 0.9 });
      // Tembok keliling kota 3D + 4 gerbang
      const wN1 = new THREE.Mesh(new THREE.BoxGeometry(11, 2.2, 0.8), wallM); wN1.position.set(6.5, 1.1, 1.2);
      const wN2 = wN1.clone(); wN2.position.x = 23.5;
      const wS1 = wN1.clone(); wS1.position.set(6.5, 1.1, 28.8);
      const wS2 = wN1.clone(); wS2.position.set(23.5, 1.1, 28.8);
      const wW1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.2, 11), wallM); wW1.position.set(1.2, 1.1, 6.5);
      const wW2 = wW1.clone(); wW2.position.z = 23.5;
      const wE1 = wW1.clone(); wE1.position.set(28.8, 1.1, 6.5);
      const wE2 = wW1.clone(); wE2.position.set(28.8, 1.1, 23.5);
      worldGroup.add(wN1, wN2, wS1, wS2, wW1, wW2, wE1, wE2);

      addCityGate3D(15, 28.8, 0, roofCol);
      addCityGate3D(1.5, 15, Math.PI / 2, roofCol);
      addCityGate3D(28.5, 15, Math.PI / 2, roofCol);

      // Bangunan utama untuk setiap NPC di kota
      addPagodaPalace3D(15, 4.2, roofCol);
      addShopBuilding3D(5.2, 10, "armor", Math.PI / 2);
      addShopBuilding3D(24.8, 10, "forge", -Math.PI / 2);
      addShopBuilding3D(5.2, 20, "warehouse", Math.PI / 2);
      addShopBuilding3D(24.8, 20, "dojo", -Math.PI / 2);

      // Lentera & Pohon kota
      const lCol = m.theme === "moon" ? 0x64d2ff : 0xff9a33;
      [[11.5, 8.5], [18.5, 8.5], [11.5, 21.5], [18.5, 21.5], [9, 14], [21, 14]].forEach(([lx, lz]) => addLantern3D(lx, lz, lCol));
      [[3.5, 4], [26.5, 4], [3.5, 26], [26.5, 26], [9, 4], [21, 4]].forEach(([tx, tz]) => addTree3D(tx, tz, false));
    } else if (m.theme === "forest" || m.theme === "desert") {
      const isDes = m.theme === "desert";
      addPagodaPalace3D(12, 4.4, isDes ? 0x9e632b : 0x3b7d3b);
      addShopBuilding3D(4.6, 13, isDes ? "warehouse" : "armor", Math.PI / 2);
      addCityGate3D(21.2, 12, Math.PI / 2, isDes ? 0x8f5626 : 0x6b4423);
      for (let i = 3; i <= 21; i += 4) { addTree3D(i, 2.2, isDes); addTree3D(i, 21.5, isDes); }
      addLantern3D(9.5, 8, 0xffaa33); addLantern3D(14.5, 8, 0xffaa33);
    } else if (m.theme === "lava") {
      const altar = new THREE.Mesh(
        new THREE.CylinderGeometry(3.2, 3.8, 0.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x3a2a30, emissive: 0x2b0804 })
      );
      altar.position.set(14.5, 0.25, 14.5); altar.receiveShadow = true;
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.05, 32), new THREE.MeshBasicMaterial({ color: 0xff521a, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(14.5, 0.52, 14.5);
      worldGroup.add(altar, ring);
      addShopBuilding3D(5.5, 15, "forge", Math.PI / 2);
      [[9, 9], [20, 9], [9, 20], [20, 20], [14.5, 5]].forEach(([lx, lz]) => addLantern3D(lx, lz, 0xff451a));
    }

    // 4. Spawn Semua NPC sebagai Model 3D Sungguhan di Posisi Terpisah
    mapNpcs().forEach(n => {
      const [nx, ny] = npcPos(n);
      const grp = new THREE.Group();
      grp.position.set(nx + 0.5, 0, ny + 0.5);

      const model3D = buildNpcModel3D(n);
      // Hadapkan NPC ke arah pusat kota (15, 15)
      model3D.rotation.y = Math.atan2(15 - nx, 15 - ny);
      grp.add(model3D);

      const lbl = makeLabelSprite(n.name, n.type === 3 ? "#7aff9e" : "#4affff", true);
      lbl.position.y = n.type === 3 ? 2.85 : 2.35;
      grp.add(lbl);

      const hitBox = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.6, 1.35), new THREE.MeshBasicMaterial({ visible: false }));
      hitBox.position.y = 1.3;
      hitBox.userData = { npc: n, gx: nx, gy: ny };
      grp.add(hitBox);

      worldGroup.add(grp);
      npcItems.push({ npc: n, gx: nx, gy: ny, group: grp, hitBox });
    });
  }

  // ==================== ARENA & ENGINE TURN-BASED BATTLE 3D ====================
  const battle = {
    active: false, busy: false, over: false, turn: "player",
    enemy: null, heroRig: null, petRig: null, enemyRig: null,
    heroHome: new THREE.Vector3(196.4, 0, 200.6),
    petHome: new THREE.Vector3(196.9, 0, 198.2),
    enemyHome: new THREE.Vector3(203.6, 0, 200.0),
    camShake: 0,
  };

  let vfxList = [];

  function spawnFloatingText3D(text, pos, color = "#ffd25a", scale = 2.4) {
    const sp = makeLabelSprite(text, color, false);
    sp.position.copy(pos);
    sp.scale.set(scale, scale * 0.24, 1);
    vfxGroup.add(sp);
    vfxList.push({ obj: sp, kind: "float", life: 1.05, maxLife: 1.05, vy: 2.1 });
  }

  function spawnVfxBurst(pos, color = 0xff6622, count = 14) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), new THREE.MeshBasicMaterial({ color }));
      m.position.copy(pos);
      const a = Math.random() * Math.PI * 2, sp = 1.8 + Math.random() * 3.8;
      vfxGroup.add(m);
      vfxList.push({ obj: m, kind: "part", life: 0.65, maxLife: 0.65, vx: Math.cos(a) * sp, vy: 1.8 + Math.random() * 3.5, vz: Math.sin(a) * sp });
    }
  }

  function spawnShockwave3D(pos, color = 0xff7722) {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(0.3, 0.55, 24),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    r.rotation.x = -Math.PI / 2; r.position.set(pos.x, 0.12, pos.z);
    vfxGroup.add(r);
    vfxList.push({ obj: r, kind: "ring", life: 0.55, maxLife: 0.55 });
  }

  function spawnLightningBolt3D(targetPos) {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0x6cf2ff });
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.18), mat);
      seg.position.set((Math.random() - 0.5) * 0.55, 0.7 + i * 1.25, (Math.random() - 0.5) * 0.55);
      seg.rotation.z = (Math.random() - 0.5) * 0.4;
      g.add(seg);
    }
    g.position.set(targetPos.x, 0, targetPos.z);
    vfxGroup.add(g);
    vfxList.push({ obj: g, kind: "fade", life: 0.4, maxLife: 0.4 });
  }

  function spawnProjectile3D(fromPos, toPos, color, size, durationMs, onHit) {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(size, 12, 12),
      new THREE.MeshBasicMaterial({ color })
    );
    orb.position.copy(fromPos);
    vfxGroup.add(orb);
    vfxList.push({
      obj: orb, kind: "proj", from: fromPos.clone(), to: toPos.clone(),
      life: durationMs / 1000, maxLife: durationMs / 1000, onHit,
    });
  }

  function buildBattleArena3D(mob) {
    while (battleGroup.children.length) battleGroup.remove(battleGroup.children[0]);

    const m = curMap();
    const floorCol = m.theme === "lava" ? 0x3b1a16 : (m.theme === "moon" ? 0x26324d : (m.theme === "desert" ? 0xa88255 : 0x5c6b54));
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(8.6, 9.2, 0.6, 32),
      new THREE.MeshStandardMaterial({ color: floorCol, roughness: 0.88 })
    );
    floor.position.y = -0.3; floor.receiveShadow = true;
    const runeRing = new THREE.Mesh(
      new THREE.RingGeometry(6.8, 7.2, 36),
      new THREE.MeshBasicMaterial({ color: 0xffc845, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
    );
    runeRing.rotation.x = -Math.PI / 2; runeRing.position.y = 0.03;
    battleGroup.add(floor, runeRing);

    // 6 Pilar & Api Obor 3D mengelilingi arena pertarungan
    const pMat = new THREE.MeshStandardMaterial({ color: 0x6e685e, roughness: 0.85 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const px = Math.cos(a) * 8.1, pz = Math.sin(a) * 8.1;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.2, 0.9), pMat); pil.position.set(px, 1.6, pz); pil.castShadow = true;
      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0xff7722 })); flame.position.set(px, 3.55, pz);
      battleGroup.add(pil, flame);
    }

    // Spawn Hero 3D + Pet 3D (kiri) menghadap kanan (+X)
    battle.heroRig = buildHumanoid3D({ armor: 0x2a56a8, trim: 0xffcc40, hair: 0xa6391c, weapon: "sword", withWings: true });
    const w = WINGS.find(x => x.id === state.wingId) || WINGS[0];
    if (w.file) {
      const t = loadTex(w.file, true); t.repeat.set(0.5, 0.5); t.offset.set(0, 0.5);
      battle.heroRig.group.userData.wingMats.forEach(mm => { mm.map = t; mm.needsUpdate = true; });
    } else {
      battle.heroRig.wingPivotL.visible = false; battle.heroRig.wingPivotR.visible = false;
    }
    battle.heroRig.group.position.set(-3.6, 0, 0.6);
    battle.heroRig.group.rotation.y = Math.PI / 2;
    battleGroup.add(battle.heroRig.group);

    battle.petRig = buildPet3D(state.pet3dId);
    battle.petRig.group.position.set(-3.1, 0, -1.8);
    battle.petRig.group.rotation.y = Math.PI / 2;
    battleGroup.add(battle.petRig.group);

    // Spawn Musuh/Boss 3D Sungguhan (kanan) menghadap kiri (-X)
    battle.enemyRig = buildMonster3D(mob);
    battle.enemyRig.group.position.set(3.6, 0, 0);
    battle.enemyRig.group.rotation.y = -Math.PI / 2;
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

  function finishBattle(won) {
    battle.over = true; battle.busy = false;
    if (won) {
      state.copper += battle.enemy.copper;
      state.exp = Math.min(state.maxExp, state.exp + battle.enemy.exp);
      audio.playSfx("cmb_victory");
      spawnVfxBurst(battle.enemyHome.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd25a, 24);
      if (battle.enemyRig) battle.enemyRig.group.visible = false;
      updateBattleUI(`🏆 MENANG! +${battle.enemy.copper.toLocaleString()} Copper & +${battle.enemy.exp} EXP! Kembali ke kota...`);
      saveState(); refreshHud(); guard.report("battle_win");
    } else {
      state.hp = Math.max(1000, Math.floor(state.maxHp * 0.5));
      audio.playSfx("cmb_defeat");
      updateBattleUI("💀 Kalah! Kembali ke kota untuk pemulihan...");
    }
    setTimeout(() => exitBattle3D(), 1900);
  }

  function exitBattle3D() {
    battle.active = false; battle.busy = false; battle.over = false;
    root.classList.remove("in-battle");
    document.getElementById("battle-ui").classList.remove("active");
    audio.playBgm(curMap().bgm || "bgm_town");
    refreshHud();
  }

  function runEnemyTurn3D() {
    if (!battle.active || battle.over) return;
    battle.turn = "enemy";
    updateBattleUI(`👹 ${battle.enemy.name} bersiap menyerang balik!`);
    const from = battle.enemyHome.clone().add(new THREE.Vector3(-0.6, 1.4, 0));
    const to = battle.heroHome.clone().add(new THREE.Vector3(0, 1.1, 0));
    setTimeout(() => {
      if (!battle.active) return;
      audio.playSfx("mob_boss_atk_1");
      spawnProjectile3D(from, to, 0xff3b3b, 0.36, 420, () => {
        const dmg = state.gmGod ? 1 : Math.max(45, Math.floor(battle.enemy.atk * (0.85 + Math.random() * 0.3)));
        state.hp = Math.max(0, state.hp - dmg);
        battle.camShake = 0.38;
        audio.playSfx("cmb_player_hurt");
        spawnVfxBurst(to, 0xff424e, 14);
        spawnShockwave3D(to, 0xff424e);
        spawnFloatingText3D(`-${dmg}`, to.clone().add(new THREE.Vector3(0, 1.2, 0)), "#ff6b78");
        if (state.hp <= 0) return finishBattle(false);
        battle.turn = "player"; battle.busy = false;
        updateBattleUI(`💥 ${battle.enemy.name} menyerang -${dmg} HP! Sekarang giliran kamu.`);
      });
    }, 520);
  }

  function runPetTurn3D() {
    if (!battle.active || battle.over) return;
    battle.turn = "pet";
    updateBattleUI(`🐉 ${state.pet.name} melancarkan serangan susulan!`);
    const from = battle.petHome.clone().add(new THREE.Vector3(0.5, 0.9, 0));
    const to = battle.enemyHome.clone().add(new THREE.Vector3(0, 1.3, 0));
    setTimeout(() => {
      if (!battle.active) return;
      audio.playSfx("skill_ice_1");
      spawnProjectile3D(from, to, 0x38f0ff, 0.28, 360, () => {
        const dmg = state.gmOneHit ? battle.enemy.hp : Math.floor(state.pet.bonusAtk * 1.45);
        battle.enemy.hp = Math.max(0, battle.enemy.hp - dmg);
        battle.camShake = 0.22;
        spawnVfxBurst(to, 0x4affff, 12);
        spawnFloatingText3D(`PET -${dmg}`, to.clone().add(new THREE.Vector3(0, 1.4, 0)), "#4affff");
        if (battle.enemy.hp <= 0) return finishBattle(true);
        updateBattleUI(`✨ Pet menyerang -${dmg} HP!`);
        runEnemyTurn3D();
      });
    }, 450);
  }

  // ==================== KONTROL OVERWORLD 3D ====================
  let camYaw = 0, camPitch = 0.72, camDist = 14.5;
  let targetX = state.gx + 0.5, targetZ = state.gy + 0.5, pendingNpc = null;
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

    const npcHits = raycaster.intersectObjects(npcItems.map(x => x.hitBox), false);
    if (npcHits.length) {
      const ud = npcHits[0].object.userData;
      audio.playSfx("sfx_ui_select");
      pendingNpc = ud.npc;
      targetX = ud.gx + 0.5; targetZ = ud.gy + 1.6;
      targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
      return;
    }
    const gHits = raycaster.intersectObject(groundMesh, false);
    if (gHits.length) {
      const pt = gHits[0].point;
      pendingNpc = null;
      if (!isBlocked(Math.floor(pt.x), Math.floor(pt.z))) {
        targetX = Math.max(2, Math.min(curMap().cols - 2, pt.x));
        targetZ = Math.max(2, Math.min(curMap().rows - 2, pt.z));
        targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
      } else showToast("Terhalang bangunan/pilar 3D!");
    }
  });

  function resize() {
    const rect = root.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width)), h = Math.max(320, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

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
        const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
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
    const [props, npcs, mobs, skills, petSk, gear, evs, daily, quests, drops] = await Promise.all([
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

    updateHeroWings();
    rebuildOverworldPet();
    buildMap3D();
    paintHudAtlasIcons();
    renderPixelCp();
    addChat("[3D v5]", `Kota 3D aktif! ${db.npcs.length} NPC 3D terpisah di tiap bangunan & Battle 3D siap.`);
  }

  function loadSave() {
    try { const raw = localStorage.getItem(SAVE_KEY); if (raw) Object.assign(state, JSON.parse(raw)); targetX = state.gx + 0.5; targetZ = state.gy + 0.5; } catch {}
  }
  function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch {} }

  // ==================== LOOP 60 FPS (OVERWORLD 3D + BATTLE 3D + VFX) ====================
  let lastT = performance.now(), lastMm = 0, lastGuard = 0;

  function loop(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    // 1. Update VFX 3D (Proyektil, Ledakan Partikel, Gelombang, Teks Damage Melayang)
    for (let i = vfxList.length - 1; i >= 0; i--) {
      const v = vfxList[i];
      v.life -= dt;
      if (v.life <= 0) {
        vfxGroup.remove(v.obj);
        vfxList.splice(i, 1);
        if (v.onHit) v.onHit();
        continue;
      }
      const p = 1 - v.life / v.maxLife;
      if (v.kind === "proj") {
        v.obj.position.lerpVectors(v.from, v.to, p);
        v.obj.position.y += Math.sin(p * Math.PI) * 1.1;
      } else if (v.kind === "part") {
        v.obj.position.x += v.vx * dt; v.obj.position.y += v.vy * dt; v.obj.position.z += v.vz * dt;
        v.vy -= 9.5 * dt;
        v.obj.scale.setScalar(Math.max(0.05, 1 - p));
      } else if (v.kind === "ring") {
        v.obj.scale.setScalar(1 + p * 6.5);
        v.obj.material.opacity = 1 - p;
      } else if (v.kind === "float") {
        v.obj.position.y += v.vy * dt;
        v.obj.material.opacity = Math.min(1, v.life * 2);
      } else if (v.kind === "fade") {
        v.obj.scale.x = 1 - p * 0.5;
      }
    }

    if (battle.active) {
      // Animasi Arena Battle 3D Sinematik
      const flap = Math.sin(now / 140) * 0.45;
      if (battle.heroRig) {
        battle.heroRig.wingPivotL.rotation.y = 0.25 + flap;
        battle.heroRig.wingPivotR.rotation.y = -0.25 - flap;
      }
      if (battle.petRig) {
        battle.petRig.group.position.y = Math.sin(now / 210) * 0.14;
        if (battle.petRig.wingL) { battle.petRig.wingL.rotation.z = flap; battle.petRig.wingR.rotation.z = -flap; }
      }
      if (battle.enemyRig && battle.enemyRig.wingL) {
        battle.enemyRig.wingL.rotation.z = flap * 0.8; battle.enemyRig.wingR.rotation.z = -flap * 0.8;
      }
      const sway = Math.sin(now / 1800) * 1.1;
      const sx = battle.camShake > 0 ? (Math.random() - 0.5) * battle.camShake : 0;
      const sy = battle.camShake > 0 ? (Math.random() - 0.5) * battle.camShake : 0;
      battle.camShake = Math.max(0, battle.camShake - dt * 1.8);
      camera.position.set(199.5 + sway + sx, 5.2 + sy, 211.2);
      camera.lookAt(200.2, 1.35, 200.0);
    } else {
      // Overworld 3D
      if (!heroRoot.position.x && !heroRoot.position.z) heroRoot.position.set(state.gx + 0.5, 0, state.gy + 0.5);
      const dx = targetX - heroRoot.position.x, dz = targetZ - heroRoot.position.z, dist = Math.hypot(dx, dz);
      if (dist > 0.14) {
        const step = Math.min(6.0 * dt, dist);
        const nx = heroRoot.position.x + (dx / dist) * step, nz = heroRoot.position.z + (dz / dist) * step;
        if (!isBlocked(Math.floor(nx), Math.floor(nz))) {
          heroRoot.position.x = nx; heroRoot.position.z = nz;
          state.gx = Math.floor(nx); state.gy = Math.floor(nz);
          heroRig.group.rotation.y = Math.atan2(dx, dz);
          walkTime += dt * 11;
          heroRig.leftLeg.rotation.x = Math.sin(walkTime) * 0.65;
          heroRig.rightLeg.rotation.x = -Math.sin(walkTime) * 0.65;
          heroRig.leftArm.rotation.x = -Math.sin(walkTime) * 0.45;
          heroRig.rightArm.rotation.x = Math.sin(walkTime) * 0.4;
          if (now - lastGuard > 1200) { lastGuard = now; guard.report("move"); }
        } else { targetX = heroRoot.position.x; targetZ = heroRoot.position.z; targetRing.visible = false; }
      } else {
        targetRing.visible = false;
        heroRig.leftLeg.rotation.x *= 0.8; heroRig.rightLeg.rotation.x *= 0.8;
        if (pendingNpc) { const n = pendingNpc; pendingNpc = null; interactNpc(n); }
      }

      const flap = Math.sin(now / 150) * 0.42;
      heroRig.wingPivotL.rotation.y = 0.25 + flap;
      heroRig.wingPivotR.rotation.y = -0.25 - flap;
      heroDiamond.rotation.y += dt * 2.4;
      heroDiamond.position.y = 2.55 + Math.sin(now / 260) * 0.1;
      portalRings.forEach(r => { r.rotation.z += dt * 2.2; });

      const pxT = heroRoot.position.x - Math.sin(heroRig.group.rotation.y) * 1.4 - 0.6;
      const pzT = heroRoot.position.z - Math.cos(heroRig.group.rotation.y) * 1.4;
      state.pet.x += (pxT - state.pet.x) * Math.min(1, dt * 4.5);
      state.pet.z += (pzT - state.pet.z) * Math.min(1, dt * 4.5);
      petRoot.position.set(state.pet.x, Math.sin(now / 220) * 0.08, state.pet.z);
      petRoot.rotation.y = heroRig.group.rotation.y;
      if (petRig && petRig.wingL) { petRig.wingL.rotation.z = flap; petRig.wingR.rotation.z = -flap; }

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
    heroRoot.position.set(state.gx + 0.5, 0, state.gy + 0.5);
    targetX = state.gx + 0.5; targetZ = state.gy + 0.5;
    state.pet.x = state.gx - 0.8; state.pet.z = state.gy + 0.5;
    buildMap3D(); closeModal(); refreshHud(); saveState();
    audio.playBgm(m.bgm || "bgm_town");
    showToast(`Teleport 3D ke ${m.name}`);
  }

  function interactNpc(npc) {
    audio.playSfx("npc_merchant_1");
    if (npc.type === 3 && npc.jump) {
      openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><p>${npc.talk_detail}</p><div class="card"><div class="card-info"><b>${MAPS[npc.jump[0]]?.name || "Map " + npc.jump[0]}</b><small>Koordinat (${npc.jump[1]}, ${npc.jump[2]})</small></div><button class="btn" onclick="PVTK.tp(${npc.jump[0]},${npc.jump[1]},${npc.jump[2]})">${npc.topic || "Teleport"}</button></div>`);
    } else if (npc.type === 2) PVTK.openModal("shop", npc.shopId || 1, npc.name);
    else if (npc.type === 7) PVTK.openModal("skills", 0, npc.name);
    else openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><p>${npc.talk_detail}</p><div class="card"><div class="card-info"><b>Tantang Battle 3D</b><small>Uji pertarungan Turn-Based 3D langsung.</small></div><button class="btn red" onclick="PVTK.closeModal();PVTK.startBattle()">Battle 3D</button></div><div class="card"><div class="card-info"><b>Pulihkan HP & MP</b><small>Gratis di kota.</small></div><button class="btn sec" onclick="PVTK.heal()">Pulihkan</button></div>`);
  }

  window.PVTK = {
    closeModal, tp: teleportTo,
    rotCam: (d) => { camYaw += d; },
    zoomCam: (d) => { camDist = Math.max(8, Math.min(25, camDist + d)); },
    toggleMenu: () => { state.menuHidden = !state.menuHidden; refreshHud(); saveState(); audio.playSfx("sfx_ui_tab"); },
    toggleAudio: () => {
      audio.enabled = !audio.enabled;
      if (!audio.enabled && audio.bgm) audio.bgm.pause(); else audio.playBgm(curMap().bgm || "bgm_town");
      document.getElementById("btn-audio").textContent = audio.enabled ? "🔊" : "🔇";
    },
    quickPotion: () => { state.hp = Math.min(state.maxHp, state.hp + 8000); state.mp = Math.min(state.maxMp, state.mp + 4000); audio.playSfx("sfx_potion_hp"); refreshHud(); saveState(); showToast("Potion digunakan!"); },
    heal: () => { state.hp = state.maxHp; state.mp = state.maxMp; audio.playSfx("skill_holy_heal_1"); refreshHud(); saveState(); showToast("HP & MP Penuh!"); },
    setWing: (id) => { state.wingId = id; updateHeroWings(); saveState(); PVTK.openModal("char"); },
    setPet3d: (id) => { state.pet3dId = id; rebuildOverworldPet(); saveState(); showToast("Pet 3D diganti!"); PVTK.openModal("pet"); },
    setRing: (i) => { state.ringIdx = i; refreshHud(); saveState(); PVTK.openModal("gm"); },
    toggleSpreadNpc: () => { state.spreadNpc = !state.spreadNpc; saveState(); buildMap3D(); PVTK.openModal("gm"); showToast(state.spreadNpc ? "NPC disebar ke tiap bangunan 3D!" : "NPC pakai koordinat DB rapat."); },
    addAttr: (k) => { if (state.attrPts <= 0) return; state[k] += 5; state.attrPts--; state.atk += 15; state.cp += 250; refreshHud(); saveState(); PVTK.openModal("char"); },
    claimGear: (idx) => {
      const g = db.adminGear[idx]; if (!g) return;
      state.bag.push({ id: g.item_id, name: `${g.name} +${g.enhance_lv || 15}`, type: "gear", qty: 1, equipped: true });
      audio.playSfx("sfx_equip"); saveState(); showToast(`Dipakai: ${g.name}`);
    },
    clearCacheRedownload: async () => {
      localStorage.removeItem("pvtk_downloaded_pack_ver");
      if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); }
      location.reload();
    },

    // MULAI TURN-BASED BATTLE 3D NYATA
    startBattle: (forcedIdx = null) => {
      closeModal();
      const mapMobs = db.monsters.filter(m => +m.map_id === state.mapId);
      const pool = mapMobs.length ? mapMobs : (db.monsters.length ? db.monsters : [{ name: "Golden Boss", level: 60, hp_max: 35000, atk_max: 420, copper_reward: 5000, exp_reward: 2500 }]);
      const pick = forcedIdx !== null && db.monsters[forcedIdx] ? db.monsters[forcedIdx] : pool[Math.floor(Math.random() * pool.length)];
      const hpCap = Math.min(60000, Math.max(4500, +pick.hp_max || 18000));
      battle.enemy = {
        name: pick.name || "Golden Boss", level: +pick.level || 50,
        hp: hpCap, maxHp: hpCap, atk: Math.max(180, +pick.atk_max || 350),
        copper: +pick.copper_reward || 3500, exp: +pick.exp_reward || 1500,
      };
      battle.active = true; battle.busy = false; battle.over = false; battle.turn = "player";
      buildBattleArena3D(battle.enemy);
      root.classList.add("in-battle");
      document.getElementById("battle-ui").classList.add("active");
      audio.playBgm(hpCap >= 20000 ? "bgm_battle_boss" : "bgm_battle_normal");
      updateBattleUI(`⚔️ ${battle.enemy.name} menghadang di Arena 3D! Giliran kamu.`);
    },

    bAction: (act) => {
      if (!battle.active || battle.busy || battle.over) return;
      if (act === "flee") { audio.playSfx("sfx_ui_back"); return exitBattle3D(); }

      battle.busy = true;
      const hPos = battle.heroHome.clone().add(new THREE.Vector3(0.6, 1.3, 0));
      const ePos = battle.enemyHome.clone().add(new THREE.Vector3(0, 1.3, 0));

      if (act === "heal") {
        audio.playSfx("skill_holy_heal_1");
        state.hp = Math.min(state.maxHp, state.hp + 8000);
        spawnShockwave3D(battle.heroHome, 0x3ce078);
        spawnVfxBurst(hPos, 0x5cffad, 16);
        spawnFloatingText3D("+8000 HP", hPos.clone().add(new THREE.Vector3(0, 1.1, 0)), "#5cffad");
        updateBattleUI("💚 Pemulihan Suci! +8000 HP.");
        return setTimeout(() => runEnemyTurn3D(), 750);
      }

      const skills = {
        atk: { mp: 0, mult: 1.25, col: 0x6ceeff, size: 0.28, sfx: "cmb_hit_normal_1", label: "Tebasan Pedang Naga" },
        fire: { mp: 40, mult: 2.5, col: 0xff5a1a, size: 0.52, sfx: "skill_fire_1", label: "Api Naga Membara" },
        bolt: { mp: 55, mult: 3.1, col: 0x4ae6ff, size: 0.38, sfx: "skill_lightning_1", label: "Petir Berantai" },
        meteor: { mp: 85, mult: 4.3, col: 0xc94aff, size: 0.68, sfx: "skill_ultimate_1", label: "Badai Meteor 3D" },
      };
      const sk = skills[act] || skills.atk;
      if (state.mp < sk.mp) { battle.busy = false; return showToast("MP tidak cukup!"); }
      state.mp -= sk.mp;
      audio.playSfx(sk.sfx);
      updateBattleUI(`🔥 ${state.name} menggunakan ${sk.label}!`);

      const applyHit = () => {
        const isCrit = Math.random() < 0.35;
        const dmg = state.gmOneHit ? battle.enemy.hp : Math.floor(state.atk * sk.mult * (isCrit ? 1.5 : 1.0));
        battle.enemy.hp = Math.max(0, battle.enemy.hp - dmg);
        battle.camShake = act === "meteor" ? 0.65 : 0.36;
        if (isCrit) audio.playSfx("cmb_crit_1");
        spawnVfxBurst(ePos, sk.col, act === "meteor" ? 28 : 16);
        spawnShockwave3D(ePos, sk.col);
        spawnFloatingText3D((isCrit ? "CRIT! -" : "-") + dmg, ePos.clone().add(new THREE.Vector3(0, 1.5, 0)), isCrit ? "#ffea4a" : "#ff8c42", isCrit ? 3.0 : 2.4);
        if (battle.enemy.hp <= 0) return finishBattle(true);
        updateBattleUI(`💥 ${sk.label} mengenai ${battle.enemy.name} (-${dmg} HP)!`);
        runPetTurn3D();
      };

      if (act === "bolt") {
        spawnLightningBolt3D(ePos);
        setTimeout(applyHit, 260);
      } else if (act === "meteor") {
        const sky = ePos.clone().add(new THREE.Vector3(-4, 9.5, -2));
        spawnProjectile3D(sky, ePos, 0xff5a1a, 0.72, 480, applyHit);
      } else {
        spawnProjectile3D(hPos, ePos, sk.col, sk.size, 360, applyHit);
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
        const wingBtns = WINGS.map(w => `<button class="btn ${state.wingId === w.id ? "" : "sec"}" onclick="PVTK.setWing('${w.id}')">${w.name}</button>`).join(" ");
        const attrRow = ["str","con","agi","ilt","wis"].map(k => `<button class="btn sec" onclick="PVTK.addAttr('${k}')">${k.toUpperCase()} ${state[k]} (+)</button>`).join(" ");
        const gear = db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name} +${g.enhance_lv || 15}</b><small>${g.power_summary || "GM Gear"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Pakai</button></div>`).join("");
        openCustom("Karakter 3D, Atribut & 18 Gear", `<div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>✨ Poin: ${state.attrPts}</span><span>👑 VIP ${state.vip}</span></div><b>Atribut Server:</b><div class="tabs">${attrRow}</div><b>Sayap 3D (Tekstur APK):</b><div class="tabs">${wingBtns}</div>${gear}`);
      } else if (type === "pet") {
        const list = PET_3D_LIST.map(p => `<div class="card"><div class="card-info"><b>${p.ic} ${p.name}</b><small>${p.desc}</small></div><button class="btn ${state.pet3dId===p.id?"":"sec"}" onclick="PVTK.setPet3d('${p.id}')">${state.pet3dId===p.id?"Aktif":"Pilih"}</button></div>`).join("");
        const psk = db.petSkills.map(s => `<div class="card"><div class="card-info"><b>${s.name}</b><small>${s.description || s.category}</small></div></div>`).join("");
        openCustom("Pet & Tunggangan 3D", list + psk);
      } else if (type === "worldmap") {
        openCustom("Peta Dunia 3D (5 Map Server)", Object.values(MAPS).map(m => `<div class="card"><div class="card-info"><b>${m.name}</b><small>ID ${m.id} • ${m.cols}×${m.rows} • Tema 3D: ${m.theme}</small></div><button class="btn" onclick="PVTK.tp(${m.id})">Teleport</button></div>`).join(""));
      } else if (type === "near") {
        const mobBtns = db.monsters.map((m, i) => `<div class="card"><div class="card-info"><b>👹 ${m.name} Lv.${m.level}</b><small>HP ${m.hp_max} • Map ${m.map_id}</small></div><button class="btn red" onclick="PVTK.startBattle(${i})">Lawan 3D</button></div>`).join("");
        const npcList = npcItems.map(n => `<div class="card"><div class="card-info"><b>${n.npc.name}</b><small>Posisi 3D: (${n.gx}, ${n.gy})</small></div><button class="btn sec" onclick="PVTK.closeModal()">OK</button></div>`).join("");
        openCustom("NPC 3D & Daftar Musuh/Boss 3D", mobBtns + npcList);
      } else if (type === "bag") {
        const cat = arg || "bag", gcnt = (db.props && db.props.gear_catalog_counts) || {};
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
        openCustom("Tas & Katalog Item APK", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>${tabs}${list}`);
      } else if (type === "shop") {
        openCustom(title || "Toko Equipment", db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name}</b><small>${g.power_summary || "Item PVTK"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Ambil</button></div>`).join(""));
      } else if (type === "skills") {
        openCustom(title || "Skill Master", db.skills.map(s => `<div class="card"><div class="card-info"><b>${s.name} (MP ${s.use_mp})</b><small>${s.description || s.category}</small></div></div>`).join(""));
      } else if (type === "quest") {
        openCustom("Quest & Drop Table", db.quests.map(q => `<div class="card"><div class="card-info"><b>${q.title}</b><small>${q.description}</small></div><b>+${q.reward_copper}🪙</b></div>`).join("") + db.dropTable.map(d => `<div class="card"><div class="card-info"><b>Drop: ${d.item_name}</b><small>Tier ${d.tier} • ${d.drop_chance_pct}%</small></div></div>`).join(""));
      } else if (type === "event") {
        openCustom("Realm Events & Daily Login", db.events.map(e => `<div class="card"><div class="card-info"><b>${e.title}</b><small>Boss: ${e.boss_name} Lv.${e.boss_level} • Map ${e.map_id}</small></div><button class="btn" onclick="PVTK.tp(${e.map_id})">Masuk</button></div>`).join("") + db.daily.map(d => `<div class="card"><div class="card-info"><b>Hari ${d.day_num}: ${d.title}</b><small>${d.bonus_desc || ""}</small></div><b>+${d.copper}🪙</b></div>`).join(""));
      } else if (type === "mail") {
        openCustom("Mail Inbox", state.mails.map(m => `<div class="card"><div class="card-info"><b>${m.title}</b><small>${m.body}</small></div><b>BARU</b></div>`).join(""));
      } else if (type === "social") {
        openCustom("Social & Guild", `<div class="card"><div class="card-info"><b>Guild: GiiNG Empire 3D</b><small>Siap hubungkan WebSocket multiplayer.</small></div></div>`);
      } else if (type === "system") {
        openCustom("System, Data Pack (.pvpk) & Security AI", `
          <div class="card"><div class="card-info"><b>Engine Aktif</b><small>PVTK Web 3D v5 (Full 3D NPCs, Buildings & Turn-Based Battle)</small></div></div>
          <div class="card"><div class="card-info"><b>Data APK Lokal (.pvpk)</b><small>Versi: ${localStorage.getItem("pvtk_downloaded_pack_ver") || "Belum diunduh"}</small></div><button class="btn" onclick="PVTK.clearCacheRedownload()">Unduh Ulang</button></div>
          <div class="card"><div class="card-info"><b>Security AI</b><small>${guard.active ? "✅ AI-GUARD Localhost Aktif" : "✅ Cloudflare Edge Security Aktif"}</small></div></div>`);
      } else if (type === "chat") {
        openCustom("Chat & GM Command", `<div style="background:rgba(0,0,0,.45);padding:8px;border-radius:8px;height:150px;overflow-y:auto;margin-bottom:8px">${state.chat.slice(-15).map(c => `<div><b style="color:var(--gold)">${c.from}:</b> ${c.text}</div>`).join("")}</div><form class="chat-form" onsubmit="PVTK.sendChat(event)"><input id="chat-in" placeholder="/tp 500, /tp 3000, /heal..."><button class="btn" type="submit">Kirim</button></form>`);
      } else {
        openCustom("MOD / GM Panel", `
          <div class="stat-bar"><span>👑 ${state.name}</span><span>Engine: v5 3D</span></div>
          <div class="card"><div class="card-info"><b>Posisi NPC Kota</b><small>${state.spreadNpc ? "Terpisah rapi di depan tiap bangunan 3D" : "Koordinat DB rapat"}</small></div><button class="btn sec" onclick="PVTK.toggleSpreadNpc()">Ubah</button></div>
          <div class="card"><div class="card-info"><b>GM God Mode (Anti Mati)</b><small>Damage musuh jadi 1 di Battle 3D.</small></div><button class="btn" onclick="PVTK.toggleGod()">${state.gmGod ? "AKTIF" : "MATI"}</button></div>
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
