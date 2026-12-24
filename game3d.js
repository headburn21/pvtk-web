/* PVTK Web 3D Edition v4 — Three.js 3D World, APK Assets, .SPR Assembler, Full Server Engine & AI Guard */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const SAVE_KEY = "pvtk_web_3d_save_v4";
  const IS_LOCAL = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  const root = document.getElementById("pvtk-app");
  if (!root) return;

  if (!window.THREE) {
    root.innerHTML = `<div style="padding:24px;color:#ffd25a;font-family:sans-serif"><h3>Gagal memuat Three.js 3D</h3><p>Pastikan file <code>three.min.js</code> sudah diunduh di Termux dan di-push ke Cloudflare Workers.</p></div>`;
    return;
  }

  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>
    <div class="hud-top">
      <div class="hud-left-pack">
        <div class="status-row">
          <div class="avatar-wrap" onclick="PVTK.openModal('char')" title="Karakter, Model 3D & Gear">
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
          <div class="pet-slot" onclick="PVTK.openModal('pet')" title="Pet & Tunggangan 3D">
            <canvas id="hud-pet-cv" width="48" height="48"></canvas>
            <span class="pet-lv" id="hud-pet-lv">99</span>
          </div>
          <div class="bar-stack pet-bars">
            <div class="apk-bar"><div class="apk-fill hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" style="width:70%"></div></div>
          </div>
        </div>
        <div class="cp-row">
          <canvas id="hud-cp-cv" width="136" height="20"></canvas>
          <span class="ver-badge">v4 3D</span>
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

    <div class="side-left">
      <button class="apk-fab" title="Event & Daily" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="11"></canvas></button>
      <button class="apk-fab" id="btn-audio" title="Audio APK (.ogg)" onclick="PVTK.toggleAudio()">🔊</button>
    </div>
    <div class="side-right">
      <button class="apk-fab" title="Toko & Gear" onclick="PVTK.openModal('shop',1)"><canvas class="ic-cv" data-atlas="206" data-fid="18"></canvas></button>
      <button class="apk-fab modbtn" title="MOD / GM Panel" onclick="PVTK.openModal('gm')">MOD</button>
      <button class="apk-fab" title="Battle Arena" onclick="PVTK.startBattle()"><canvas class="ic-cv" data-atlas="206" data-fid="8"></canvas></button>
    </div>

    <div class="cam-bar" title="Kontrol Kamera 3D">
      <button class="cam-btn" onclick="PVTK.rotCam(-0.45)">↺</button>
      <button class="cam-btn" onclick="PVTK.rotCam(0.45)">↻</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(-2.2)">+</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(2.2)">−</button>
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
        <button class="abtn" onclick="PVTK.openModal('chat')"><canvas class="ic-cv" data-atlas="206" data-fid="17" data-full="1"></canvas><span class="lbl">Chat</span></button>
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

  document.getElementById("hud-ring").style.backgroundImage = `url("${BASE}assets/common/216.png")`;
  document.getElementById("hud-face").style.backgroundImage = `url("${BASE}assets/common/115.png")`;
  document.querySelectorAll(".apk-fill").forEach(el => { el.style.backgroundImage = `url("${BASE}assets/common/505.png")`; });

  // 5 Map Eksak dari pvtk_server_v4_8.py (get_map_layout) + Atmosfer 3D
  const MAPS = {
    1000: {
      id: 1000, name: "Sun City (Home)", bgm: "bgm_town", cols: 30, rows: 30, spawn: [15, 15],
      sky: 0x6ba7e0, fog: 0x89b7df, sun: 0xfff0cc, amb: 0x7a8ca8, theme: "city",
      tilesets: [[497, 2, 1], [496, 2, 1], [162, 2, 2], [444, 2, 2]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 3 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 0 : ((r >= 13 && r <= 17) || (c >= 13 && c <= 17)) ? 1 : 2,
      props: [[10,9,249],[19,9,249],[10,19,249],[19,19,249],[12,3,249],[17,3,249],[12,24,249],[17,24,249],[3,12,249],[3,17,249],[25,12,249],[25,17,249]],
    },
    3000: {
      id: 3000, name: "Moon City (Home)", bgm: "bgm_snow", cols: 30, rows: 30, spawn: [15, 15],
      sky: 0x16223d, fog: 0x1e2e52, sun: 0xb5d6ff, amb: 0x526b96, theme: "moon",
      tilesets: [[691, 2, 2], [928, 2, 1], [709, 2, 1]],
      gridFn: (r, c, cols, rows) => (r < 2 || r >= rows - 2 || c < 2 || c >= cols - 2) ? 2 : (r >= 11 && r <= 19 && c >= 11 && c <= 19) ? 1 : 0,
      props: [[10,10,249],[19,10,249],[10,19,249],[19,19,249]],
    },
    1: {
      id: 1, name: "East Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [10, 10],
      sky: 0x77b8e8, fog: 0x9ac8e8, sun: 0xfff4d6, amb: 0x7f9c88, theme: "forest",
      tilesets: [[444, 2, 2], [803, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[8,8,249],[15,8,249]],
    },
    2: {
      id: 2, name: "West Starter Village", bgm: "bgm_field", cols: 24, rows: 24, spawn: [10, 10],
      sky: 0xc2936b, fog: 0xb38764, sun: 0xffd5a6, amb: 0x8a7560, theme: "desert",
      tilesets: [[997, 2, 2], [996, 2, 2]],
      gridFn: (r, c) => ((r >= 10 && r <= 13) || (c >= 10 && c <= 13)) ? 1 : 0,
      props: [[8,8,249],[15,8,249]],
    },
    500: {
      id: 500, name: "Dragon Altar (Boss Raid)", bgm: "bgm_dungeon", cols: 28, rows: 28, spawn: [14, 14],
      sky: 0x2b0b0b, fog: 0x45120d, sun: 0xff6e3b, amb: 0x7a3428, theme: "lava",
      tilesets: [[106, 3, 3], [1146, 3, 3]],
      gridFn: (r, c, cols, rows) => (r >= 6 && r <= rows - 7 && c >= 6 && c <= cols - 7) ? 0 : 1,
      props: [[7,7,249],[19,7,249],[7,19,249],[19,19,249]],
    },
  };

  const WINGS = [
    { id: "red", name: "Sayap Naga Merah", file: "assets/ani/14169.png", color: 0xd92626 },
    { id: "ice", name: "Sayap Es Astral", file: "assets/ani/18117.png", color: 0x38c2ff },
    { id: "gold", name: "Sayap Emas VIP", file: "assets/ani/18123.png", color: 0xffcc33 },
    { id: "none", name: "Tanpa Sayap", file: "", color: 0xffffff },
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

  // Security AI Localhost + Edge Session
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
    heroMode: "3d", heroSprId: "547", wingId: "red", petPackId: "30", menuHidden: false,
    hp: 25000, maxHp: 25000, mp: 12000, maxMp: 12000,
    exp: 8500, maxExp: 10000, atk: 2450, def: 1650, cp: 999999,
    str: 500, con: 500, agi: 500, ilt: 300, wis: 300, attrPts: 50,
    copper: 9999999, gold: 99999,
    mapId: 1000, gx: 15, gy: 15,
    gmGod: true, gmOneHit: false,
    pet: { name: "[GM] Celestial Dragon", lv: 99, bonusAtk: 850, x: 13.8, z: 15.5 },
    bag: [
      { id: 10001, name: "Super HP Potion (+8000)", type: "potion", qty: 30, healHp: 8000 },
      { id: 20001, name: "[GM] Pedang Naga +15", type: "weapon", qty: 1, equipped: true },
    ],
    mails: [{ id: 1, title: "Hadiah Pendiri GiiNG", body: "500.000 Copper + 10.000 Daun Emas + Box Pet.", copper: 500000, gold: 10000, claimed: false }],
    chat: [{ from: "[SYSTEM]", text: "PVTK 3D v4 aktif! Tap tanah untuk jalan, geser layar untuk putar kamera 3D." }],
  };

  const imgCache = {};
  function getImg(rel) {
    if (!rel) return null;
    if (!imgCache[rel]) {
      const im = new Image(); im.crossOrigin = "anonymous"; im.src = `${BASE}${rel}`;
      imgCache[rel] = im;
    }
    return imgCache[rel];
  }
  async function fetchJson(rel) {
    try { const r = await fetch(`${BASE}${rel}`); return r.ok ? await r.json() : null; } catch { return null; }
  }

  // Parser .spr Biner untuk NPC & Opsional Hero
  function drawSpr(targetCtx, sprId, cx, cy, tick, scale = 1.45, flipX = false) {
    if (!db.spr || !db.spr.sprites) return false;
    const sp = db.spr.sprites[String(sprId)];
    if (!sp || !sp.frames || !sp.frames.length) return false;
    const parts = sp.frames[Math.floor(tick / 160) % sp.frames.length];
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

  function makeLabelSprite(text, color = "#4affff") {
    const cv = document.createElement("canvas");
    cv.width = 256; cv.height = 48;
    const c = cv.getContext("2d");
    c.font = "bold 22px system-ui,sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.lineWidth = 6; c.strokeStyle = "#000"; c.strokeText(text, 128, 24);
    c.fillStyle = color; c.fillText(text, 128, 24);
    const tex = new THREE.CanvasTexture(cv);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(2.9, 0.54, 1);
    return sp;
  }

  // ==================== THREE.JS 3D SCENE SETUP ====================
  const canvas = document.getElementById("pvtk-game");
  const mmCtx = document.getElementById("pvtk-minimap").getContext("2d");
  const petHudCtx = document.getElementById("hud-pet-cv").getContext("2d");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.5, 220);

  const ambLight = new THREE.AmbientLight(0x8899bb, 0.85);
  scene.add(ambLight);
  const sunLight = new THREE.DirectionalLight(0xfff0cc, 1.05);
  sunLight.position.set(24, 34, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.left = -22; sunLight.shadow.camera.right = 22;
  sunLight.shadow.camera.top = 22; sunLight.shadow.camera.bottom = -22;
  scene.add(sunLight);

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin("anonymous");
  function loadTex(rel, pixel = true) {
    const t = texLoader.load(`${BASE}${rel}`);
    if (pixel) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; }
    return t;
  }

  // Target marker 3D di tanah saat tap
  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.42, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd25a, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.position.y = 0.04;
  targetRing.visible = false;
  scene.add(targetRing);

  // ==================== 3D HERO BUILDER (Articulated 3D + Flapping APK Wings + .SPR Toggle) ====================
  const heroRoot = new THREE.Group();
  scene.add(heroRoot);

  const hero3DModel = new THREE.Group();
  heroRoot.add(hero3DModel);

  // Kaki, Armor Tubuh, Kepala, Bahu Emas, Pedang Naga 3D
  const legMat = new THREE.MeshStandardMaterial({ color: 0x1d2b4f, roughness: 0.6 });
  const armorMat = new THREE.MeshStandardMaterial({ color: 0x2a56a8, metalness: 0.45, roughness: 0.35 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffc845, metalness: 0.75, roughness: 0.25 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd6b0, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x9e351c, roughness: 0.7 });

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.22), legMat);
  leftLeg.position.set(-0.14, 0.25, 0); leftLeg.castShadow = true;
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.22), legMat);
  rightLeg.position.set(0.14, 0.25, 0); rightLeg.castShadow = true;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.34), armorMat);
  torso.position.set(0, 0.84, 0); torso.castShadow = true;
  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 0.38), goldMat);
  chestPlate.position.set(0, 0.98, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), skinMat);
  head.position.set(0, 1.4, 0); head.castShadow = true;
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.46), hairMat);
  hair.position.set(0, 1.56, -0.02);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), armorMat);
  leftArm.position.set(-0.39, 0.86, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), armorMat);
  rightArm.position.set(0.39, 0.86, 0);

  // Pedang Naga 3D bercahaya di tangan kanan
  const swordGroup = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.16), new THREE.MeshStandardMaterial({ color: 0x6ceeff, emissive: 0x1a78b8, metalness: 0.8, roughness: 0.15 }));
  blade.position.y = 0.55;
  const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.12), goldMat);
  swordGroup.add(blade, hilt);
  swordGroup.position.set(0, -0.22, 0.28);
  swordGroup.rotation.x = Math.PI / 3;
  rightArm.add(swordGroup);

  hero3DModel.add(leftLeg, rightLeg, torso, chestPlate, head, hair, leftArm, rightArm);

  // Sayap 3D Bertekstur Asli APK di punggung hero
  const wingGeo = new THREE.PlaneGeometry(1.15, 1.15);
  const wingMatL = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, alphaTest: 0.15 });
  const wingMatR = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, alphaTest: 0.15 });
  const wingL = new THREE.Mesh(wingGeo, wingMatL);
  const wingR = new THREE.Mesh(wingGeo, wingMatR);
  const wingPivotL = new THREE.Group(); wingPivotL.position.set(-0.18, 1.05, -0.22); wingL.position.set(-0.52, 0.1, 0); wingPivotL.add(wingL);
  const wingPivotR = new THREE.Group(); wingPivotR.position.set(0.18, 1.05, -0.22); wingR.position.set(0.52, 0.1, 0); wingR.scale.x = -1; wingPivotR.add(wingR);
  hero3DModel.add(wingPivotL, wingPivotR);

  function updateHeroWings() {
    const w = WINGS.find(x => x.id === state.wingId) || WINGS[0];
    const vis = !!w.file;
    wingPivotL.visible = vis; wingPivotR.visible = vis;
    if (vis) {
      const t = loadTex(w.file, true);
      t.repeat.set(0.5, 0.5); t.offset.set(0, 0.5);
      wingMatL.map = t; wingMatL.needsUpdate = true;
      wingMatR.map = t; wingMatR.needsUpdate = true;
    }
  }

  // Alternatif Mode Sprite .SPR HD-2D Billboard untuk Hero
  const heroSprCv = document.createElement("canvas");
  heroSprCv.width = 128; heroSprCv.height = 128;
  const heroSprTex = new THREE.CanvasTexture(heroSprCv);
  heroSprTex.magFilter = THREE.NearestFilter; heroSprTex.minFilter = THREE.NearestFilter;
  const heroSprBillboard = new THREE.Sprite(new THREE.SpriteMaterial({ map: heroSprTex, transparent: true }));
  heroSprBillboard.scale.set(2.2, 2.2, 1);
  heroSprBillboard.position.y = 1.0;
  heroSprBillboard.visible = false;
  heroRoot.add(heroSprBillboard);

  // Berlian Emas 3D berputar di atas kepala Hero (ciri khas PVTK)
  const heroDiamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0x805000, metalness: 0.7, roughness: 0.2 })
  );
  heroDiamond.position.y = 2.55;
  heroRoot.add(heroDiamond);

  const heroLabel = makeLabelSprite(state.name, "#ffe878");
  heroLabel.position.y = 2.18;
  heroRoot.add(heroLabel);

  // ==================== 3D PET (Utuh dari ani_packs/30-39 + Aura 3D) ====================
  const petRoot = new THREE.Group();
  scene.add(petRoot);
  const petCv = document.createElement("canvas"); petCv.width = 96; petCv.height = 96;
  const petTex = new THREE.CanvasTexture(petCv);
  petTex.magFilter = THREE.NearestFilter; petTex.minFilter = THREE.NearestFilter;
  const petSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: petTex, transparent: true }));
  petSprite.scale.set(1.55, 1.55, 1);
  petSprite.position.y = 0.72;
  const petAura = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.48, 20),
    new THREE.MeshBasicMaterial({ color: 0x4affff, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })
  );
  petAura.rotation.x = -Math.PI / 2; petAura.position.y = 0.03;
  petRoot.add(petSprite, petAura);

  // ==================== PEMBANGUN DUNIA 3D PER MAP ====================
  let groundMesh = null;
  let npcMeshes = [];
  let portalRings = [];
  let groundTexCanvas = null;
  let groundTexture = null;

  function clearWorld() {
    while (worldGroup.children.length) worldGroup.remove(worldGroup.children[0]);
    npcMeshes = [];
    portalRings = [];
  }

  function addTree3D(x, z, desert = false) {
    const g = new THREE.Group();
    if (desert) {
      const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.3, 8), new THREE.MeshStandardMaterial({ color: 0x3b8c3b }));
      c1.position.y = 0.65; c1.castShadow = true; g.add(c1);
    } else {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 1.1, 7), new THREE.MeshStandardMaterial({ color: 0x6b4423 }));
      trunk.position.y = 0.55; trunk.castShadow = true;
      const leaves1 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.4, 7), new THREE.MeshStandardMaterial({ color: 0x2c7d34 }));
      leaves1.position.y = 1.65; leaves1.castShadow = true;
      const leaves2 = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.1, 7), new THREE.MeshStandardMaterial({ color: 0x3ba144 }));
      leaves2.position.y = 2.35; leaves2.castShadow = true;
      g.add(trunk, leaves1, leaves2);
    }
    g.position.set(x, 0, z);
    worldGroup.add(g);
  }

  function addPavilion3D(x, z, roofColor = 0xa82828) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 3.2), new THREE.MeshStandardMaterial({ color: 0x9c927d }));
    base.position.y = 0.22; base.receiveShadow = true; base.castShadow = true;
    g.add(base);
    const colMat = new THREE.MeshStandardMaterial({ color: 0x8f221d });
    [[-2.2, -1.1], [2.2, -1.1], [-2.2, 1.1], [2.2, 1.1]].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.8, 8), colMat);
      col.position.set(px, 1.8, pz); col.castShadow = true; g.add(col);
    });
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.2, 1.6, 4), new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.5 }));
    roof.position.y = 3.85; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
    g.add(roof);
    g.position.set(x, 0, z);
    worldGroup.add(g);
  }

  function paintGroundTexture(m) {
    if (!groundTexCanvas) return;
    const c = groundTexCanvas.getContext("2d");
    c.imageSmoothingEnabled = false;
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

  function buildMap3D() {
    clearWorld();
    const m = curMap();
    scene.background = new THREE.Color(m.sky);
    scene.fog = new THREE.FogExp2(m.fog, 0.018);
    sunLight.color.setHex(m.sun);
    ambLight.color.setHex(m.amb);

    // 1. Lantai 3D bertekstur ubin asli APK (exact pvtk_server_v4_8.py)
    groundTexCanvas = document.createElement("canvas");
    groundTexCanvas.width = m.cols * 24; groundTexCanvas.height = m.rows * 24;
    groundTexture = new THREE.CanvasTexture(groundTexCanvas);
    groundTexture.magFilter = THREE.NearestFilter;
    groundTexture.minFilter = THREE.LinearMipmapLinearFilter;
    paintGroundTexture(m);

    // Reload ground texture begitu gambar tile selesai load
    m.tilesets.forEach(([iid]) => {
      const im = getImg(`assets/tiles/${iid}.png`);
      if (im && !im.complete) im.addEventListener("load", () => paintGroundTexture(m));
    });

    groundMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(m.cols, m.rows),
      new THREE.MeshStandardMaterial({ map: groundTexture, roughness: 0.92, metalness: 0.05 })
    );
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.set(m.cols / 2, 0, m.rows / 2);
    groundMesh.receiveShadow = true;
    worldGroup.add(groundMesh);

    // Bingkai tebing luar 3D di sekeliling peta
    const borderMat = new THREE.MeshStandardMaterial({ color: m.theme === "lava" ? 0x3b130d : 0x3c4048, roughness: 0.95 });
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(m.cols + 1.4, 1.2, m.rows + 1.4), borderMat);
    skirt.position.set(m.cols / 2, -0.62, m.rows / 2);
    worldGroup.add(skirt);

    // 2. Pilar Batu 3D Bervolume (bertekstur 249.png dari APK)
    const pilTex = loadTex("assets/tiles/249.png", true);
    const pilMat = new THREE.MeshStandardMaterial({ map: pilTex, roughness: 0.85 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xbcb6a4, roughness: 0.7 });
    for (const [pgx, pgy] of m.props) {
      const pGrp = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 1.1), capMat); base.position.y = 0.17; base.castShadow = true;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.3, 0.82), pilMat); body.position.y = 1.45; body.castShadow = true; body.receiveShadow = true;
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.28, 1.08), capMat); top.position.y = 2.7; top.castShadow = true;
      pGrp.add(base, body, top);
      pGrp.position.set(pgx + 0.5, 0, pgy + 0.5);
      worldGroup.add(pGrp);
    }

    // 3. Arsitektur Bangunan & Pohon 3D sesuai tema map
    if (m.theme === "city") {
      addPavilion3D(15, 6.2, 0xb52b27);
      for (let i = 2; i < m.cols - 2; i += 4) { addTree3D(i, 1.2); addTree3D(i, m.rows - 1.2); }
      for (let j = 4; j < m.rows - 4; j += 5) { addTree3D(1.2, j); addTree3D(m.cols - 1.2, j); }
    } else if (m.theme === "moon") {
      addPavilion3D(15, 6.2, 0x2b509c);
    } else if (m.theme === "forest" || m.theme === "desert") {
      for (let i = 2; i < m.cols - 2; i += 3) {
        addTree3D(i, 1.8, m.theme === "desert");
        addTree3D(i, m.rows - 1.8, m.theme === "desert");
      }
    } else if (m.theme === "lava") {
      const altar = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0x3b2c32, emissive: 0x260804 }));
      altar.position.set(14.5, 0.22, 14.5); altar.receiveShadow = true;
      worldGroup.add(altar);
    }

    // 4. Spawn Semua NPC Map ini sebagai Entitas 3D + Portal Bercahaya
    mapNpcs().forEach(n => {
      const grp = new THREE.Group();
      grp.position.set(n.gx + 0.5, 0, n.gy + 0.5);

      const nCv = document.createElement("canvas"); nCv.width = 128; nCv.height = 128;
      const nTex = new THREE.CanvasTexture(nCv);
      nTex.magFilter = THREE.NearestFilter; nTex.minFilter = THREE.NearestFilter;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nTex, transparent: true }));
      sp.scale.set(2.05, 2.05, 1); sp.position.y = 1.05;
      grp.add(sp);

      // Alas 3D (Portal Energi 3D untuk npc_type === 3, atau lingkaran emas untuk NPC kota)
      if (n.type === 3) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.62, 0.08, 10, 24),
          new THREE.MeshBasicMaterial({ color: 0x38d9ff })
        );
        ring.rotation.x = Math.PI / 2; ring.position.y = 0.08;
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.55, 0.55, 2.6, 16, 1, true),
          new THREE.MeshBasicMaterial({ color: 0x28b8ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
        );
        beam.position.y = 1.3;
        grp.add(ring, beam);
        portalRings.push(ring);
      } else {
        const pad = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.52, 0.08, 16),
          new THREE.MeshStandardMaterial({ color: n.type === 2 ? 0x26b874 : 0xd4a74a, roughness: 0.5 })
        );
        pad.position.y = 0.04;
        grp.add(pad);
      }

      const lbl = makeLabelSprite(n.name, n.type === 3 ? "#7aff9e" : "#4affff");
      lbl.position.y = 2.3;
      grp.add(lbl);

      // Hitbox tak terlihat agar mudah di-tap dengan raycaster 3D
      const hitBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 1.1), new THREE.MeshBasicMaterial({ visible: false }));
      hitBox.position.y = 1.1;
      hitBox.userData = { npc: n };
      grp.add(hitBox);

      worldGroup.add(grp);
      npcMeshes.push({ npc: n, group: grp, hitBox, canvas: nCv, tex: nTex, sprId: resolveNpcSpr(n.icon1, n.id) });
    });
  }

  // ==================== KONTROL 3D (TAP JALAN + GESER PUTAR KAMERA) ====================
  let camYaw = 0, camPitch = 0.72, camDist = 13.5;
  let targetX = state.gx + 0.5, targetZ = state.gy + 0.5, pendingNpc = null;
  let dragStart = null, dragging = false, walkTime = 0;
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  canvas.addEventListener("pointerdown", (e) => {
    audio.playBgm(curMap().bgm || "bgm_town");
    dragStart = { x: e.clientX, y: e.clientY, yaw: camYaw, pitch: camPitch };
    dragging = false;
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragStart) return;
    const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 10) dragging = true;
    if (dragging) {
      camYaw = dragStart.yaw - dx * 0.0075;
      camPitch = Math.max(0.32, Math.min(1.25, dragStart.pitch + dy * 0.0055));
    }
  });

  canvas.addEventListener("pointerup", (e) => {
    const wasDrag = dragging;
    dragStart = null; dragging = false;
    if (wasDrag || !groundMesh) return;

    const r = canvas.getBoundingClientRect();
    ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);

    // 1. Cek apakah men-tap NPC 3D
    const npcHits = raycaster.intersectObjects(npcMeshes.map(x => x.hitBox), false);
    if (npcHits.length) {
      const npc = npcHits[0].object.userData.npc;
      audio.playSfx("sfx_ui_select");
      pendingNpc = npc;
      targetX = npc.gx + 0.5;
      targetZ = npc.gy + 1.5;
      targetRing.position.set(targetX, 0.05, targetZ);
      targetRing.visible = true;
      return;
    }

    // 2. Cek tap di tanah 3D
    const gHits = raycaster.intersectObject(groundMesh, false);
    if (gHits.length) {
      const pt = gHits[0].point;
      const gx = Math.floor(pt.x), gy = Math.floor(pt.z);
      pendingNpc = null;
      if (!isBlocked(gx, gy)) {
        targetX = Math.max(1.2, Math.min(curMap().cols - 1.2, pt.x));
        targetZ = Math.max(1.2, Math.min(curMap().rows - 1.2, pt.z));
        targetRing.position.set(targetX, 0.05, targetZ);
        targetRing.visible = true;
      } else {
        showToast("Terhalang pilar batu 3D!");
      }
    }
  });

  function resize() {
    const rect = root.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width)), h = Math.max(320, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  const curMap = () => MAPS[state.mapId] || MAPS[1000];
  const mapNpcs = () => db.npcs.filter(n => n.map_id === state.mapId);
  const isBlocked = (gx, gy) => {
    const m = curMap();
    return gx < 1 || gy < 1 || gx >= m.cols - 1 || gy >= m.rows - 1 || m.props.some(([px, py]) => px === gx && py === gy);
  };

  function resolveNpcSpr(icon1, npcId) {
    if (db.spr && db.spr.sprites[String(icon1)]) return String(icon1);
    const pool = ["541", "542", "543", "545", "547", "641", "642", "643"].filter(id => db.spr && db.spr.sprites[id]);
    return pool.length ? pool[npcId % pool.length] : state.heroSprId;
  }

  function getPetFrameImg(tick) {
    const arr = db.props && db.props.pet_packs && db.props.pet_packs[state.petPackId];
    if (!arr || !arr.length) return null;
    return getImg(arr[Math.floor(tick / 150) % arr.length]);
  }

  // Paint HUD Atlas Icons (common/206.png) & Pixel CP (237 + 238)
  function paintHudAtlasIcons() {
    if (!db.props || !db.props.hud_frames || !db.props.hud_frames["206"]) return;
    const frames206 = db.props.hud_frames["206"];
    const im = getImg("assets/common/206.png");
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
    if (im.complete && im.naturalWidth > 0) run();
    else im.addEventListener("load", run);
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

    db.spr = spr; db.props = props;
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
    buildMap3D();
    paintHudAtlasIcons();
    renderPixelCp();
    addChat("[3D ENGINE]", `Siap! 5 Map 3D, ${db.npcs.length} NPC, ${Object.keys(props?.pet_packs || {}).length} Pet utuh, & 130 audio APK.`);
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) Object.assign(state, JSON.parse(raw));
      targetX = state.gx + 0.5; targetZ = state.gy + 0.5;
    } catch {}
  }
  function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch {} }

  // ==================== LOOP 60 FPS 3D ====================
  let lastT = performance.now(), lastSpriteTick = 0, lastGuard = 0;

  function loop(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    // 1. Gerak Hero 3D
    const hx = heroRoot.position.x || (state.gx + 0.5);
    const hz = heroRoot.position.z || (state.gy + 0.5);
    if (!heroRoot.position.x && !heroRoot.position.z) heroRoot.position.set(state.gx + 0.5, 0, state.gy + 0.5);

    const dx = targetX - heroRoot.position.x, dz = targetZ - heroRoot.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.12) {
      const step = Math.min(5.6 * dt, dist);
      const nx = heroRoot.position.x + (dx / dist) * step;
      const nz = heroRoot.position.z + (dz / dist) * step;
      if (!isBlocked(Math.floor(nx), Math.floor(nz))) {
        heroRoot.position.x = nx; heroRoot.position.z = nz;
        state.gx = Math.floor(nx); state.gy = Math.floor(nz);
        hero3DModel.rotation.y = Math.atan2(dx, dz);
        walkTime += dt * 11;
        leftLeg.rotation.x = Math.sin(walkTime) * 0.65;
        rightLeg.rotation.x = -Math.sin(walkTime) * 0.65;
        leftArm.rotation.x = -Math.sin(walkTime) * 0.5;
        rightArm.rotation.x = Math.sin(walkTime) * 0.45;
        if (now - lastGuard > 1200) { lastGuard = now; guard.report("move"); }
      } else {
        targetX = heroRoot.position.x; targetZ = heroRoot.position.z; targetRing.visible = false;
      }
    } else {
      targetRing.visible = false;
      leftLeg.rotation.x *= 0.8; rightLeg.rotation.x *= 0.8;
      if (pendingNpc) { const n = pendingNpc; pendingNpc = null; interactNpc(n); }
    }

    // 2. Animasi Sayap 3D, Berlian 3D, Portal 3D, & Pet Mengikuti
    const flap = Math.sin(now / 155) * 0.42;
    wingPivotL.rotation.y = 0.25 + flap;
    wingPivotR.rotation.y = -0.25 - flap;
    heroDiamond.rotation.y += dt * 2.4;
    heroDiamond.position.y = 2.55 + Math.sin(now / 260) * 0.1;
    hero3DModel.visible = state.heroMode === "3d";
    heroSprBillboard.visible = state.heroMode !== "3d";
    portalRings.forEach(r => { r.rotation.z += dt * 2.2; });

    const pxTarget = heroRoot.position.x - Math.sin(hero3DModel.rotation.y) * 1.25 - 0.55;
    const pzTarget = heroRoot.position.z - Math.cos(hero3DModel.rotation.y) * 1.25;
    state.pet.x += (pxTarget - state.pet.x) * Math.min(1, dt * 4.5);
    state.pet.z += (pzTarget - state.pet.z) * Math.min(1, dt * 4.5);
    petRoot.position.set(state.pet.x, Math.sin(now / 220) * 0.08, state.pet.z);

    // 3. Kamera 3D Orbit mengikuti Hero
    const cx = heroRoot.position.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
    const cy = 1.4 + Math.sin(camPitch) * camDist;
    const cz = heroRoot.position.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
    camera.position.set(cx, cy, cz);
    camera.lookAt(heroRoot.position.x, 1.0, heroRoot.position.z);

    // 4. Refresh Tekstur Sprite Animasi (.spr NPC + Pet Utuh ani_packs) setiap 120ms
    if (now - lastSpriteTick > 120) {
      lastSpriteTick = now;
      if (state.heroMode !== "3d") {
        const c = heroSprCv.getContext("2d"); c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, 128, 128);
        drawSpr(c, state.heroSprId, 64, 114, now, 1.8, false);
        heroSprTex.needsUpdate = true;
      }
      npcMeshes.forEach(item => {
        const c = item.canvas.getContext("2d"); c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, 128, 128);
        drawSpr(c, item.sprId, 64, 114, now + item.npc.id * 90, 1.75, false);
        item.tex.needsUpdate = true;
      });
      const petIm = getPetFrameImg(now);
      if (petIm && petIm.complete && petIm.naturalWidth > 0) {
        const pc = petCv.getContext("2d"); pc.imageSmoothingEnabled = false;
        pc.clearRect(0, 0, 96, 96);
        const sc = Math.min(86 / Math.max(petIm.naturalWidth, petIm.naturalHeight), 1.6);
        const dw = petIm.naturalWidth * sc, dh = petIm.naturalHeight * sc;
        pc.drawImage(petIm, (96 - dw) / 2, (96 - dh) / 2, dw, dh);
        petTex.needsUpdate = true;

        petHudCtx.imageSmoothingEnabled = false;
        petHudCtx.clearRect(0, 0, 48, 48);
        const sc2 = Math.min(42 / Math.max(petIm.naturalWidth, petIm.naturalHeight), 1.2);
        petHudCtx.drawImage(petIm, (48 - petIm.naturalWidth * sc2) / 2, (48 - petIm.naturalHeight * sc2) / 2, petIm.naturalWidth * sc2, petIm.naturalHeight * sc2);
      }

      // Minimap & Koordinat
      const m = curMap();
      document.getElementById("hud-coord").textContent = `${state.gx} ${state.gy}`;
      mmCtx.fillStyle = "#8a7d65"; mmCtx.fillRect(0, 0, 84, 80);
      mmCtx.fillStyle = "#a89b80"; mmCtx.fillRect(6, 6, 72, 68);
      const sxm = 84 / m.cols, sym = 80 / m.rows;
      mmCtx.fillStyle = "#4d4536"; m.props.forEach(([x, y]) => mmCtx.fillRect(x * sxm, y * sym, 3, 3));
      mmCtx.fillStyle = "#ff9900"; mapNpcs().forEach(n => mmCtx.fillRect(n.gx * sxm - 1, n.gy * sym - 1, 3, 3));
      mmCtx.fillStyle = "#29d8ff"; mmCtx.fillRect(state.gx * sxm - 2, state.gy * sym - 2, 5, 5);
    }

    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  // ==================== UI, ENGINE GAMEPLAY & MODALS ====================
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
    state.pet.x = state.gx - 0.5; state.pet.z = state.gy + 0.5;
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
    else openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><p>${npc.talk_detail}</p><div class="card"><div class="card-info"><b>Misi & Hadiah</b><small>Lihat quest server.</small></div><button class="btn" onclick="PVTK.openModal('quest')">Quest</button></div><div class="card"><div class="card-info"><b>Pulihkan HP & MP</b><small>Gratis.</small></div><button class="btn sec" onclick="PVTK.heal()">Pulihkan</button></div>`);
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
    rotCam: (delta) => { camYaw += delta; },
    zoomCam: (delta) => { camDist = Math.max(7.5, Math.min(24, camDist + delta)); },
    toggleMenu: () => { state.menuHidden = !state.menuHidden; refreshHud(); saveState(); audio.playSfx("sfx_ui_tab"); },
    toggleAudio: () => {
      audio.enabled = !audio.enabled;
      if (!audio.enabled && audio.bgm) audio.bgm.pause(); else audio.playBgm(curMap().bgm || "bgm_town");
      document.getElementById("btn-audio").textContent = audio.enabled ? "🔊" : "🔇";
    },
    quickPotion: () => { state.hp = Math.min(state.maxHp, state.hp + 8000); state.mp = Math.min(state.maxMp, state.mp + 4000); audio.playSfx("sfx_potion_hp"); refreshHud(); saveState(); showToast("Potion digunakan!"); },
    heal: () => { state.hp = state.maxHp; state.mp = state.maxMp; audio.playSfx("skill_holy_heal_1"); refreshHud(); saveState(); showToast("HP & MP Penuh!"); },
    setHeroMode: (m) => { state.heroMode = m; saveState(); PVTK.openModal("char"); },
    setFace: (i) => { state.faceIdx = i; refreshHud(); saveState(); PVTK.openModal("char"); },
    setRing: (i) => { state.ringIdx = i; refreshHud(); saveState(); PVTK.openModal("gm"); },
    setHeroSpr: (id) => { state.heroSprId = String(id); state.heroMode = "spr"; saveState(); PVTK.openModal("char"); },
    setWing: (id) => { state.wingId = id; updateHeroWings(); saveState(); PVTK.openModal("char"); },
    setPetPack: (id) => { state.petPackId = String(id); saveState(); showToast(`Pet/Tunggangan #${id} aktif!`); PVTK.openModal("pet"); },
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
        const modeBtns = `<button class="btn ${state.heroMode==="3d"?"":"sec"}" onclick="PVTK.setHeroMode('3d')">Model 3D Penuh</button> <button class="btn ${state.heroMode==="spr"?"":"sec"}" onclick="PVTK.setHeroMode('spr')">Mode .SPR APK</button>`;
        const wingBtns = WINGS.map(w => `<button class="btn ${state.wingId === w.id ? "" : "sec"}" onclick="PVTK.setWing('${w.id}')">${w.name}</button>`).join(" ");
        const attrRow = ["str","con","agi","ilt","wis"].map(k => `<button class="btn sec" onclick="PVTK.addAttr('${k}')">${k.toUpperCase()} ${state[k]} (+)</button>`).join(" ");
        const gear = db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name} +${g.enhance_lv || 15}</b><small>${g.power_summary || "GM Gear"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Pakai</button></div>`).join("");
        openCustom("Karakter 3D, Atribut & 18 Gear", `<div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>✨ Poin: ${state.attrPts}</span><span>👑 VIP ${state.vip}</span></div><div class="tabs">${modeBtns}</div><b>Atribut Server (OP_ACTOR_ADDATTR):</b><div class="tabs">${attrRow}</div><b>Sayap 3D (Tekstur APK):</b><div class="tabs">${wingBtns}</div>${gear}`);
      } else if (type === "pet") {
        const packs = Object.entries((db.props && db.props.pet_packs) || {});
        const cells = packs.map(([id, arr]) => `<div class="skin-cell ${state.petPackId === id ? "active" : ""}" onclick="PVTK.setPetPack('${id}')"><img src="${BASE}${arr[0]}"><br><small>Pet/Mount #${id} (${arr.length}f)</small></div>`).join("");
        const psk = db.petSkills.map(s => `<div class="card"><div class="card-info"><b>${s.name}</b><small>${s.description || s.category}</small></div></div>`).join("");
        openCustom("Pet & Tunggangan 3D (Utuh APK)", `<div class="skin-grid">${cells}</div>${psk}`);
      } else if (type === "worldmap") {
        openCustom("Peta Dunia 3D (5 Map Server)", Object.values(MAPS).map(m => `<div class="card"><div class="card-info"><b>${m.name}</b><small>ID ${m.id} • ${m.cols}×${m.rows} • Tema 3D: ${m.theme}</small></div><button class="btn" onclick="PVTK.tp(${m.id})">Teleport</button></div>`).join(""));
      } else if (type === "near") {
        openCustom("NPC 3D di Map Ini", mapNpcs().map(n => `<div class="card"><div class="card-info"><b>${n.name}</b><small>(${n.gx}, ${n.gy}) • icon1: ${n.icon1}</small></div><button class="btn sec" onclick="PVTK.closeModal()">OK</button></div>`).join(""));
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
        openCustom("Tas & Katalog Item APK", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>${tabs}${list}`);
      } else if (type === "shop") {
        openCustom(title || "Toko Equipment", db.adminGear.map((g, i) => `<div class="card"><div class="card-info"><b>${g.name}</b><small>${g.power_summary || "Item PVTK"}</small></div><button class="btn" onclick="PVTK.claimGear(${i})">Ambil</button></div>`).join(""));
      } else if (type === "skills") {
        openCustom(title || "Skill Master", db.skills.map(s => `<div class="card"><div class="card-info"><b>${s.name} (MP ${s.use_mp})</b><small>${s.description || s.category}</small></div></div>`).join(""));
      } else if (type === "quest") {
        openCustom("Quest & Drop Table", db.quests.map(q => `<div class="card"><div class="card-info"><b>${q.title}</b><small>${q.description}</small></div><b>+${q.reward_copper}🪙</b></div>`).join("") + db.dropTable.map(d => `<div class="card"><div class="card-info"><b>Drop: ${d.item_name}</b><small>Tier ${d.tier} • ${d.drop_chance_pct}%</small></div></div>`).join(""));
      } else if (type === "event") {
        openCustom("Realm Events & Daily Login", db.events.map(e => `<div class="card"><div class="card-info"><b>${e.title}</b><small>Boss: ${e.boss_name} Lv.${e.boss_level} • Map ${e.map_id}</small></div><button class="btn" onclick="PVTK.tp(${e.map_id},${e.npc_gx||14},${e.npc_gy||14})">Masuk</button></div>`).join("") + db.daily.map(d => `<div class="card"><div class="card-info"><b>Hari ${d.day_num}: ${d.title}</b><small>${d.bonus_desc || ""}</small></div><b>+${d.copper}🪙</b></div>`).join(""));
      } else if (type === "mail") {
        openCustom("Mail Inbox", state.mails.map(m => `<div class="card"><div class="card-info"><b>${m.title}</b><small>${m.body}</small></div><b>BARU</b></div>`).join(""));
      } else if (type === "social") {
        openCustom("Social & Guild", `<div class="card"><div class="card-info"><b>Guild: GiiNG Empire 3D</b><small>Siap hubungkan WebSocket multiplayer.</small></div></div>`);
      } else if (type === "system") {
        openCustom("System, Data Pack (.pvpk) & Security AI", `
          <div class="card"><div class="card-info"><b>Engine Aktif</b><small>PVTK Web 3D Edition v4 (Three.js WebGL)</small></div></div>
          <div class="card"><div class="card-info"><b>Data APK Lokal (.pvpk)</b><small>Versi: ${localStorage.getItem("pvtk_downloaded_pack_ver") || "Belum diunduh"}</small></div><button class="btn" onclick="PVTK.clearCacheRedownload()">Reset & Unduh Ulang</button></div>
          <div class="card"><div class="card-info"><b>Security AI</b><small>${guard.active ? "✅ AI-GUARD Localhost Aktif" : "✅ Cloudflare Edge Security Aktif"}</small></div></div>`);
      } else if (type === "chat") {
        openCustom("Chat & GM Command", `<div style="background:rgba(0,0,0,.45);padding:8px;border-radius:8px;height:150px;overflow-y:auto;margin-bottom:8px">${state.chat.slice(-15).map(c => `<div><b style="color:var(--gold)">${c.from}:</b> ${c.text}</div>`).join("")}</div><form class="chat-form" onsubmit="PVTK.sendChat(event)"><input id="chat-in" placeholder="/tp 500, /tp 3000, /heal..."><button class="btn" type="submit">Kirim</button></form>`);
      } else {
        openCustom("MOD / GM Panel", `<div class="stat-bar"><span>👑 ${state.name}</span><span>Engine: v4 3D</span></div><div class="card"><div class="card-info"><b>GM One-Hit</b><small>1 serangan kalahkan boss.</small></div><button class="btn" onclick="PVTK.toggleOH()">${state.gmOneHit ? "AKTIF" : "MATI"}</button></div><div class="card"><div class="card-info"><b>Bingkai Avatar (216.png)</b><small>Ganti 3 bingkai asli.</small></div><button class="btn sec" onclick="PVTK.setRing((${state.ringIdx}+1)%3)">Ganti</button></div>`);
      }
    },
    toggleOH: () => { state.gmOneHit = !state.gmOneHit; saveState(); PVTK.openModal("gm"); },
  };

  loadSave();
  loadAllData();
  guard.init();
  refreshHud();
  requestAnimationFrame(loop);
})();
