/* PVTK Web Edition — Modular Core Engine v1.1 (Cloudflare Pages + XtGem Ready) */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const TILE = 32;
  const SAVE_KEY = "pvtk_web_save_v1";

  const root = document.getElementById("pvtk-app");
  if (!root) return;

  // Inject HUD + Canvas structure automatically so XtGem only needs 1 div + script tag!
  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>
    <div class="hud-top">
      <div class="char-card" onclick="PVTK.openModal('char')">
        <div class="avatar">⚔️<span class="lv-badge" id="hud-lv">99</span></div>
        <div class="bars">
          <div class="bar-row"><div class="bar-fill hp" id="bar-hp" style="width:100%"></div></div>
          <div class="bar-row"><div class="bar-fill mp" id="bar-mp" style="width:100%"></div></div>
          <div class="bar-row"><div class="bar-fill exp" id="bar-exp" style="width:85%"></div></div>
          <div class="cp-line"><span>CP: <span id="hud-cp">999999</span></span><span id="hud-name">[GM]giing</span></div>
        </div>
      </div>
      <div class="minimap-wrap">
        <div class="minimap-box" onclick="PVTK.openModal('worldmap')">
          <canvas id="pvtk-minimap" width="90" height="90"></canvas>
          <div class="coord-tag" id="hud-coord">15, 15</div>
        </div>
        <div class="map-title" id="hud-map">Sun City (Home)</div>
      </div>
    </div>
    <div class="side-left">
      <button class="fab" title="Event" onclick="PVTK.openModal('event')">🧧</button>
      <button class="fab" title="Mail" onclick="PVTK.openModal('mail')">✉️<span class="dot" id="mail-dot">1</span></button>
    </div>
    <div class="side-right">
      <button class="fab" title="Shop" onclick="PVTK.openModal('shop',1)">🏮</button>
      <button class="fab gm" title="GM Panel" onclick="PVTK.openModal('gm')">GM</button>
      <button class="fab" title="Battle" onclick="PVTK.startBattle()">⚔️</button>
    </div>
    <div class="chat-ticker" id="chat-ticker"></div>
    <div class="toast" id="toast"></div>
    <div class="hud-bottom">
      <div class="hud-grid">
        <button class="hbtn" onclick="PVTK.openModal('worldmap')"><span class="ic">🗺️</span>Map</button>
        <button class="hbtn" onclick="PVTK.openModal('quest')"><span class="ic">📜</span>Quest</button>
        <button class="hbtn" onclick="PVTK.openModal('bag')"><span class="ic">🎒</span>Item</button>
        <button class="hbtn" onclick="PVTK.openModal('skills')"><span class="ic">✨</span>Skill</button>
        <button class="hbtn" onclick="PVTK.openModal('pet')"><span class="ic">🐉</span>Pet</button>
        <button class="hbtn" onclick="PVTK.openModal('chat')"><span class="ic">💬</span>Chat</button>
      </div>
    </div>
    <div class="modal-bg" id="modal-bg" onclick="if(event.target===this)PVTK.closeModal()">
      <div class="modal">
        <div class="modal-hd"><h3 id="modal-title">Menu</h3><button class="btn-x" onclick="PVTK.closeModal()">✕</button></div>
        <div class="modal-bd" id="modal-body"></div>
      </div>
    </div>
  `;

  const MAPS = {
    1000: {
      id: 1000, name: "Sun City (Home)", viName: "Thành Thái Dương", cols: 30, rows: 30, spawn: [15, 15],
      tiles: { center: 497, road: 496, yard: 162, border: 444 },
      pillars: [[10,9],[19,9],[10,19],[19,19],[12,3],[17,3],[12,24],[17,24],[3,12],[3,17],[25,12],[25,17]],
      gridFn: (r,c,cols,rows) => (r<2||r>=rows-2||c<2||c>=cols-2) ? "border" : (r>=11&&r<=19&&c>=11&&c<=19) ? "center" : ((r>=13&&r<=17)||(c>=13&&c<=17)) ? "road" : "yard",
      monsters: [{ name:"Penjaga Batu Liar", hp:650, atk:45, exp:320, copper:450 }]
    },
    3000: {
      id: 3000, name: "Moon City (Home)", viName: "Thành Nguyệt", cols: 30, rows: 30, spawn: [15, 15],
      tiles: { center: 928, road: 691, yard: 691, border: 709 },
      pillars: [[10,10],[19,10],[10,19],[19,19]],
      gridFn: (r,c,cols,rows) => (r<2||r>=rows-2||c<2||c>=cols-2) ? "border" : (r>=11&&r<=19&&c>=11&&c<=19) ? "center" : "yard",
      monsters: [{ name:"Serigala Bulan", hp:1200, atk:85, exp:650, copper:900 }]
    },
    1: {
      id: 1, name: "East Starter Village", viName: "Thôn Tân Thủ (Đông)", cols: 24, rows: 24, spawn: [10, 10],
      tiles: { center: 803, road: 803, yard: 444, border: 444 },
      pillars: [[8,8],[15,8]],
      gridFn: (r,c) => ((r>=10&&r<=13)||(c>=10&&c<=13)) ? "road" : "yard",
      monsters: [{ name:"Slime Hutan Timur", hp:220, atk:18, exp:120, copper:180 }]
    },
    2: {
      id: 2, name: "West Starter Village", viName: "Thôn Tân Thủ (Tây)", cols: 24, rows: 24, spawn: [10, 10],
      tiles: { center: 996, road: 996, yard: 997, border: 997 },
      pillars: [[8,8],[15,8]],
      gridFn: (r,c) => ((r>=10&&r<=13)||(c>=10&&c<=13)) ? "road" : "yard",
      monsters: [{ name:"Prajurit Tengkorak", hp:420, atk:36, exp:240, copper:350 }]
    },
    500: {
      id: 500, name: "Dragon Altar (World Boss)", viName: "Long Đàn Boss", cols: 28, rows: 28, spawn: [14, 14],
      tiles: { center: 106, road: 106, yard: 106, border: 1146 },
      pillars: [[7,7],[19,7],[7,19],[19,19]],
      gridFn: (r,c,cols,rows) => (r>=6&&r<=rows-7&&c>=6&&c<=cols-7) ? "center" : "border",
      monsters: [{ name:"[WORLD BOSS] Cổ Long Cổ Đại", hp:25000, atk:420, exp:12000, copper:25000, boss:true }]
    }
  };

  let worldNpcs = [
    { map_id:1000, id:1, type:9, name:"Tuan Kota (Thành chủ)", gx:15, gy:13, sign:"!", color:"#ffd25a", welcome:"Selamat datang di Sun City! Pusat GiiNG Private World." },
    { map_id:1000, id:2, type:3, name:"Batu Teleportasi", gx:17, gy:15, sign:"🌀", color:"#ff7b54", welcome:"Menuju Arena World Boss Dragon Altar!", jump:[500,14,14] },
    { map_id:1000, id:3, type:3, name:"Gerbang Desa Timur", gx:13, gy:15, sign:"🌀", color:"#4de38f", welcome:"Teleport ke East Starter Village.", jump:[1,10,10] },
    { map_id:1000, id:4, type:3, name:"Titik Teleportasi Barat", gx:15, gy:17, sign:"🌀", color:"#6ab8ff", welcome:"Teleport ke Moon City (Barat).", jump:[3000,15,15] },
    { map_id:1000, id:5, type:2, name:"Pedagang Peralatan", gx:13, gy:13, sign:"🛒", color:"#1cfffc", welcome:"Beli perlengkapan & potion terbaik di sini!", shopId:1 },
    { map_id:1000, id:6, type:2, name:"Pedagang Senjata", gx:17, gy:13, sign:"⚒️", color:"#1cfffc", welcome:"Senjata +15 & armor legendaris tersedia!", shopId:2 },
    { map_id:1000, id:7, type:9, name:"Penjaga Gudang", gx:13, gy:17, sign:"📦", color:"#b99aff", welcome:"Kelola penyimpanan barang & tasmu." },
    { map_id:1000, id:8, type:7, name:"Guru Skill (Sư phụ)", gx:17, gy:17, sign:"✨", color:"#ff92e6", welcome:"Pelajari dan tingkatkan ilmu bela dirimu!", teacherId:1 },
    { map_id:3000, id:1, type:9, name:"Tuan Kota Barat", gx:15, gy:13, sign:"!", color:"#ffd25a", welcome:"Selamat datang di Moon City!" },
    { map_id:3000, id:2, type:3, name:"Teleport Sun City", gx:15, gy:17, sign:"🌀", color:"#6ab8ff", welcome:"Kembali ke Sun City.", jump:[1000,15,15] },
    { map_id:1, id:1, type:9, name:"Tetua Desa (Già Làng)", gx:11, gy:10, sign:"!", color:"#ffd25a", welcome:"Kalahkan monster hutan untuk hadiah!" },
    { map_id:1, id:2, type:3, name:"Gerbang Sun City", gx:13, gy:10, sign:"🌀", color:"#4de38f", welcome:"Kembali ke Sun City.", jump:[1000,15,15] },
    { map_id:2, id:1, type:9, name:"Penjaga Hutan", gx:11, gy:10, sign:"!", color:"#ffd25a", welcome:"Waspadai Prajurit Tengkorak!" },
    { map_id:2, id:2, type:3, name:"Gerbang Moon City", gx:13, gy:10, sign:"🌀", color:"#6ab8ff", welcome:"Menuju Moon City.", jump:[3000,15,15] },
    { map_id:500, id:1, type:9, name:"Penyihir Agung", gx:14, gy:12, sign:"🔥", color:"#ff6b6b", welcome:"Tantang World Boss Cổ Long!" },
    { map_id:500, id:2, type:3, name:"Batu Teleportasi Pulang", gx:14, gy:16, sign:"🌀", color:"#6ab8ff", welcome:"Kembali ke Sun City.", jump:[1000,15,15] },
  ];

  let shopItems = [
    { id:10001, shopId:1, name:"Ramuan HP Super (+5000 HP)", type:"potion", price:250, currency:"copper", healHp:5000, desc:"Pulihkan 5000 HP." },
    { id:10002, shopId:1, name:"Ramuan MP Super (+3000 MP)", type:"potion", price:200, currency:"copper", healMp:3000, desc:"Pulihkan 3000 MP." },
    { id:20001, shopId:2, name:"[GM] Pedang Naga Langit +15", type:"weapon", price:5000, currency:"copper", atk:1850, desc:"+1850 ATK." },
    { id:20002, shopId:2, name:"[GM] Zirah Kaisar Naga +15", type:"armor", price:5000, currency:"copper", def:1400, hp:8000, desc:"+1400 DEF & +8000 HP." },
    { id:20003, shopId:2, name:"[GM] Sayap Penguasa Astral +15", type:"wings", price:500, currency:"gold", atk:950, def:600, desc:"Sayap VIP 10." },
  ];

  let state = {
    name: "[GM]giing", level: 99, vip: 10,
    hp: 25000, maxHp: 25000, mp: 12000, maxMp: 12000,
    exp: 8500, maxExp: 10000, atk: 2450, def: 1650, cp: 999999,
    copper: 9999999, gold: 99999,
    mapId: 1000, gx: 15, gy: 15, px: 15*TILE, py: 15*TILE,
    gmGod: true, gmOneHit: false,
    pet: { name: "[GM] Celestial Dragon", lv: 99, grade: 4, bonusAtk: 800, px: 14*TILE, py: 15*TILE },
    bag: [
      { id:10001, name:"Ramuan HP Super (+5000 HP)", type:"potion", qty:20, healHp:5000 },
      { id:20001, name:"[GM] Pedang Naga Langit +15", type:"weapon", qty:1, equipped:true, atk:1850 },
    ],
    skills: [
      { id:1, name:"Tebasan Pembunuh Naga", lv:10, mp:40, mult:2.4, desc:"Serangan pedang api." },
      { id:2, name:"Badai Meteor", lv:10, mp:75, mult:3.5, desc:"Hujan meteor besar." },
      { id:3, name:"Petir Berantai", lv:8, mp:55, mult:2.9, desc:"Sengatan petir cepat." },
      { id:4, name:"Perisai & Pemulihan", lv:10, mp:50, heal:4500, desc:"Pulihkan HP di battle." },
    ],
    quests: [
      { id:1, title:"Penjaga Sun City", target:"Kalahkan 2 monster", need:2, prog:0, rewardCopper:25000, rewardExp:2000, claimed:false },
      { id:2, title:"Tantangan Cổ Long Boss", target:"Kalahkan World Boss di Dragon Altar", need:1, prog:0, rewardCopper:150000, rewardExp:15000, claimed:false },
    ],
    mails: [
      { id:1, title:"Hadiah Pendiri GiiNG", body:"Klaim 500.000 Copper + 10.000 Daun Emas.", copper:500000, gold:10000, claimed:false }
    ],
    chat: [{ from:"[SYSTEM]", text:"PVTK Web Private Server aktif! Tap layar untuk jalan atau klik NPC." }]
  };

  const assets = { tiles: {}, hasRealTiles: false };
  const TILE_IDS = [497, 496, 162, 444, 249, 691, 928, 709, 803, 997, 996, 106, 1146];
  function loadAssets() {
    for (const id of TILE_IDS) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => { assets.tiles[id] = img; assets.hasRealTiles = true; };
      img.src = `${BASE}assets/tiles/${id}.png`;
    }
    fetch(`${BASE}assets/data/world_data.json`)
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (!d) return;
        if (Array.isArray(d.npcs) && d.npcs.length) {
          worldNpcs = d.npcs;
          addChat("[ASSET]", `Dimuat ${d.npcs.length} NPC & ${d.items_count || 0} item asli APK!`);
        }
        if (Array.isArray(d.shop_items) && d.shop_items.length) {
          shopItems = shopItems.concat(d.shop_items.slice(0, 30));
        }
      }).catch(() => {});
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        Object.assign(state, JSON.parse(raw));
        state.px = state.gx * TILE; state.py = state.gy * TILE;
        state.pet.px = (state.gx - 1) * TILE; state.pet.py = state.gy * TILE;
      }
    } catch (e) {}
  }
  function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }

  const canvas = document.getElementById("pvtk-game");
  const ctx = canvas.getContext("2d");
  const mmCtx = document.getElementById("pvtk-minimap").getContext("2d");
  let targetPx = state.px, targetPy = state.py, pendingNpc = null, camX = 0, camY = 0;

  function resize() {
    const rect = root.getBoundingClientRect();
    canvas.width = Math.floor(rect.width);
    canvas.height = Math.floor(rect.height);
    ctx.imageSmoothingEnabled = false;
  }
  window.addEventListener("resize", resize);
  resize();

  const curMap = () => MAPS[state.mapId] || MAPS[1000];
  const mapNpcs = () => worldNpcs.filter(n => n.map_id === state.mapId);
  const isBlocked = (gx, gy) => {
    const m = curMap();
    return gx < 0 || gy < 0 || gx >= m.cols || gy >= m.rows || m.pillars.some(([px, py]) => px === gx && py === gy);
  };

  canvas.addEventListener("pointerdown", (e) => {
    const r = canvas.getBoundingClientRect();
    const wx = e.clientX - r.left + camX, wy = e.clientY - r.top + camY;
    const gx = Math.floor(wx / TILE), gy = Math.floor(wy / TILE);
    const hit = mapNpcs().find(n => Math.hypot((n.gx+.5)*TILE - wx, (n.gy+.3)*TILE - wy) < 34);
    if (hit) {
      pendingNpc = hit;
      targetPx = hit.gx * TILE;
      targetPy = isBlocked(hit.gx, hit.gy + 1) ? hit.gy * TILE : (hit.gy + 1) * TILE;
      return;
    }
    pendingNpc = null;
    if (!isBlocked(gx, gy)) { targetPx = gx * TILE; targetPy = gy * TILE; }
    else showToast("Terhalang pilar batu!");
  });

  const FALLBACK = {
    497:["#c5bd9f","#b0a788"], 496:["#b6b4ad","#9f9d95"], 162:["#9ea392","#888d7c"], 444:["#4d8c3f","#3f7a33"],
    691:["#596170","#4a5261"], 928:["#8d99ae","#7c889e"], 709:["#285785","#1f466e"], 803:["#7e8767","#6e7758"],
    997:["#7b6246","#695238"], 996:["#8c7f6c","#796c5a"], 106:["#4b4249","#3d353b"], 1146:["#c93818","#f06418"]
  };

  function update(dt) {
    const spd = 155 * dt;
    const dx = targetPx - state.px, dy = targetPy - state.py, dist = Math.hypot(dx, dy);
    if (dist > 2) {
      const nx = state.px + (dx/dist)*Math.min(spd, dist), ny = state.py + (dy/dist)*Math.min(spd, dist);
      const ngx = Math.round(nx/TILE), ngy = Math.round(ny/TILE);
      if (!isBlocked(ngx, ngy)) { state.px = nx; state.py = ny; state.gx = ngx; state.gy = ngy; }
      else { targetPx = state.px; targetPy = state.py; }
    } else if (pendingNpc) {
      const npc = pendingNpc; pendingNpc = null; interactNpc(npc);
    }
    const pdx = (state.px - TILE*0.9) - state.pet.px, pdy = (state.py + TILE*0.25) - state.pet.py, pd = Math.hypot(pdx, pdy);
    if (pd > 4) { state.pet.px += (pdx/pd)*Math.min(spd*0.92, pd); state.pet.py += (pdy/pd)*Math.min(spd*0.92, pd); }
    const m = curMap();
    camX = Math.max(0, Math.min(m.cols*TILE - canvas.width, state.px + TILE/2 - canvas.width/2));
    camY = Math.max(0, Math.min(m.rows*TILE - canvas.height, state.py + TILE/2 - canvas.height/2));
    document.getElementById("hud-coord").textContent = `${state.gx}, ${state.gy}`;
  }

  function draw() {
    const m = curMap();
    ctx.fillStyle = "#0b0f19"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const c0 = Math.max(0, Math.floor(camX/TILE)), c1 = Math.min(m.cols-1, Math.ceil((camX+canvas.width)/TILE));
    const r0 = Math.max(0, Math.floor(camY/TILE)), r1 = Math.min(m.rows-1, Math.ceil((camY+canvas.height)/TILE));

    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const tid = m.tiles[m.gridFn(r,c,m.cols,m.rows)] || 497;
        const sx = Math.floor(c*TILE - camX), sy = Math.floor(r*TILE - camY);
        const img = assets.tiles[tid];
        if (img && img.complete && img.naturalWidth >= 24) {
          const tc = Math.max(1, Math.floor(img.naturalWidth/24)), tr = Math.max(1, Math.floor(img.naturalHeight/24));
          ctx.drawImage(img, (c%tc)*24, (r%tr)*24, 24, 24, sx, sy, TILE, TILE);
        } else {
          const pal = FALLBACK[tid] || ["#7d8596","#6b7384"];
          ctx.fillStyle = pal[(r+c)%2]; ctx.fillRect(sx, sy, TILE, TILE);
          ctx.strokeStyle = "rgba(0,0,0,.15)"; ctx.strokeRect(sx+.5, sy+.5, TILE-1, TILE-1);
        }
      }
    }

    const pilImg = assets.tiles[249];
    for (const [pgx, pgy] of m.pillars) {
      const sx = Math.floor(pgx*TILE - camX), sy = Math.floor(pgy*TILE - camY);
      if (pilImg && pilImg.complete && pilImg.naturalWidth > 0) {
        ctx.drawImage(pilImg, sx, sy - (pilImg.naturalHeight - TILE), pilImg.naturalWidth*(TILE/24), pilImg.naturalHeight*(TILE/24));
      } else {
        ctx.fillStyle = "#8f959c"; ctx.fillRect(sx+4, sy-16, TILE-8, TILE+12);
        ctx.fillStyle = "#b8bec6"; ctx.fillRect(sx+2, sy-20, TILE-4, 8);
      }
    }

    const ents = mapNpcs().map(n => ({ y: n.gy*TILE, kind:"npc", data:n }));
    ents.push({ y: state.pet.py, kind:"pet" }, { y: state.py, kind:"hero" });
    ents.sort((a,b) => a.y - b.y);
    const bob = Math.sin(performance.now()/220)*2;

    for (const e of ents) {
      if (e.kind === "npc") {
        const n = e.data, sx = n.gx*TILE - camX + TILE/2, sy = n.gy*TILE - camY + TILE/2;
        ctx.fillStyle = "rgba(0,0,0,.4)"; ctx.beginPath(); ctx.ellipse(sx, sy+12, 12, 5, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = n.type===3 ? "#2b6ef2" : (n.type===2 ? "#1f9d6c" : "#8b3a62");
        ctx.beginPath(); ctx.roundRect(sx-10, sy-6, 20, 18, 6); ctx.fill();
        ctx.fillStyle = "#ffdbb5"; ctx.beginPath(); ctx.arc(sx, sy-11, 8.5, 0, Math.PI*2); ctx.fill();
        ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
        ctx.fillStyle = "#ffd25a"; ctx.fillText(n.sign || "!", sx, sy-34+bob);
        ctx.font = "bold 11px sans-serif"; ctx.lineWidth = 3; ctx.strokeStyle = "#000"; ctx.strokeText(n.name, sx, sy-22);
        ctx.fillStyle = "#1cfffc"; ctx.fillText(n.name, sx, sy-22);
      } else if (e.kind === "pet") {
        const sx = state.pet.px - camX + TILE/2, sy = state.pet.py - camY + TILE/2;
        ctx.font = "22px sans-serif"; ctx.textAlign = "center"; ctx.fillText("🐉", sx, sy+7+bob*0.7);
      } else {
        const sx = state.px - camX + TILE/2, sy = state.py - camY + TILE/2;
        ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.ellipse(sx, sy+13, 13, 5, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = "#2952a3"; ctx.beginPath(); ctx.roundRect(sx-11, sy-6, 22, 19, 6); ctx.fill();
        ctx.fillStyle = "#ffe0bd"; ctx.beginPath(); ctx.arc(sx, sy-12, 9, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = "#b8441f"; ctx.beginPath(); ctx.arc(sx, sy-15, 9, Math.PI, Math.PI*2); ctx.fill();
        ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "#000"; ctx.strokeText(state.name, sx, sy-23);
        ctx.fillStyle = "#ffe478"; ctx.fillText(state.name, sx, sy-23);
      }
    }

    mmCtx.fillStyle = "#2b2a24"; mmCtx.fillRect(0, 0, 90, 90);
    const sxm = 90/m.cols, sym = 90/m.rows;
    mmCtx.fillStyle = "#8a856f"; m.pillars.forEach(([x,y]) => mmCtx.fillRect(x*sxm, y*sym, 3, 3));
    mmCtx.fillStyle = "#1cfffc"; mapNpcs().forEach(n => mmCtx.fillRect(n.gx*sxm, n.gy*sym, 3, 3));
    mmCtx.fillStyle = "#ffe64d"; mmCtx.fillRect(state.gx*sxm-2, state.gy*sym-2, 5, 5);
  }

  let lastT = performance.now();
  function loop(now) { update(Math.min(0.05, (now-lastT)/1000)); lastT = now; draw(); requestAnimationFrame(loop); }

  function openCustom(title, html) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = html;
    document.getElementById("modal-bg").classList.add("open");
  }
  function closeModal() { document.getElementById("modal-bg").classList.remove("open"); }
  function addChat(from, text) {
    state.chat.push({ from, text }); if (state.chat.length > 40) state.chat.shift();
    document.getElementById("chat-ticker").innerHTML = state.chat.slice(-2).map(c => `<div class="chat-line"><b style="color:#ffd25a">${c.from}:</b> ${c.text}</div>`).join("");
  }
  let toastT = null;
  function showToast(msg) {
    const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2000);
  }
  function refreshHud() {
    document.getElementById("hud-lv").textContent = state.level;
    document.getElementById("hud-cp").textContent = state.cp;
    document.getElementById("hud-name").textContent = state.name;
    document.getElementById("hud-map").textContent = curMap().name;
    document.getElementById("bar-hp").style.width = `${Math.round((state.hp/state.maxHp)*100)}%`;
    document.getElementById("bar-mp").style.width = `${Math.round((state.mp/state.maxMp)*100)}%`;
    document.getElementById("bar-exp").style.width = `${Math.min(100, Math.round((state.exp/state.maxExp)*100))}%`;
    const u = state.mails.filter(m => !m.claimed).length;
    const d = document.getElementById("mail-dot"); d.style.display = u ? "flex" : "none"; d.textContent = u;
  }

  function teleportTo(mid, gx, gy) {
    const m = MAPS[mid]; if (!m) return;
    state.mapId = mid; state.gx = gx ?? m.spawn[0]; state.gy = gy ?? m.spawn[1];
    state.px = state.gx*TILE; state.py = state.gy*TILE; targetPx = state.px; targetPy = state.py;
    state.pet.px = (state.gx-1)*TILE; state.pet.py = state.gy*TILE;
    closeModal(); refreshHud(); saveState(); showToast(`Tiba di ${m.name}`);
  }
  function interactNpc(npc) {
    if (npc.type === 3 && npc.jump) {
      openCustom(npc.name, `<p>${npc.welcome}</p><div class="card"><div class="card-info"><b>${MAPS[npc.jump[0]].name}</b><small>(${npc.jump[1]}, ${npc.jump[2]})</small></div><button class="btn" onclick="PVTK.tp(${npc.jump[0]},${npc.jump[1]},${npc.jump[2]})">Teleport</button></div>`);
    } else if (npc.type === 2) { PVTK.openModal("shop", npc.shopId || 1, npc.name); }
    else if (npc.type === 7) { PVTK.openModal("skills", 0, npc.name); }
    else {
      openCustom(npc.name, `<p style="color:#ffd25a;margin-top:0">"${npc.welcome}"</p><div class="card"><div class="card-info"><b>Misi & Hadiah</b><small>Lihat quest aktif.</small></div><button class="btn" onclick="PVTK.openModal('quest')">Quest</button></div><div class="card"><div class="card-info"><b>Pulihkan HP & MP</b><small>Gratis.</small></div><button class="btn sec" onclick="PVTK.heal()">Pulihkan</button></div>`);
    }
  }

  let battle = null;
  function renderBattle() {
    const en = battle.enemy, ep = Math.max(0, Math.round(en.hp/en.maxHp*100)), pp = Math.max(0, Math.round(state.hp/state.maxHp*100));
    openCustom(`Pertarungan — ${curMap().name}`, `
      <div class="battle-arena">
        <div class="fighters">
          <div class="fighter"><div class="f-icon">⚔️🐉</div><b>${state.name}</b><div class="bar-row"><div class="bar-fill hp" style="width:${pp}%"></div></div><small>${state.hp}/${state.maxHp}</small></div>
          <b style="color:var(--red)">VS</b>
          <div class="fighter"><div class="f-icon">${en.boss?"🐲":"👹"}</div><b>${en.name}</b><div class="bar-row"><div class="bar-fill hp" style="width:${ep}%"></div></div><small>${en.hp}/${en.maxHp}</small></div>
        </div>
        <div class="battle-log">${battle.logs.map(l => `<div>${l}</div>`).join("")}</div>
        ${battle.over ? `<button class="btn" style="width:100%" onclick="PVTK.closeModal()">Selesai</button>`
          : `<div class="battle-acts"><button class="btn" onclick="PVTK.bAct('atk')">🗡️ Serang</button><button class="btn red" onclick="PVTK.bAct('sk',1)">🔥 Skill 1</button><button class="btn sec" onclick="PVTK.bAct('sk',2)">☄️ Meteor</button><button class="btn sec" onclick="PVTK.bAct('sk',4)">💚 Heal</button></div>`}
      </div>`);
  }

  window.PVTK = {
    closeModal, tp: teleportTo,
    heal: () => { state.hp = state.maxHp; state.mp = state.maxMp; refreshHud(); saveState(); showToast("HP & MP penuh!"); },
    buy: (id) => {
      const it = shopItems.find(x => x.id === id); if (!it) return;
      if (it.currency === "gold") { if (state.gold < it.price) return showToast("Emas kurang!"); state.gold -= it.price; }
      else { if (state.copper < it.price) return showToast("Copper kurang!"); state.copper -= it.price; }
      const ex = state.bag.find(b => b.id === it.id); if (ex) ex.qty++; else state.bag.push({ ...it, qty:1, equipped:false });
      saveState(); refreshHud(); showToast(`Dibeli: ${it.name}`); PVTK.openModal("shop", it.shopId || 1);
    },
    useBag: (i) => {
      const it = state.bag[i]; if (!it) return;
      if (it.type === "potion") { if (it.healHp) state.hp = Math.min(state.maxHp, state.hp+it.healHp); it.qty--; if (it.qty<=0) state.bag.splice(i,1); }
      else { state.bag.forEach(b => { if (b.type === it.type) b.equipped = false; }); it.equipped = true; }
      saveState(); refreshHud(); PVTK.openModal("bag");
    },
    upSkill: (id) => {
      const sk = state.skills.find(s => s.id === id); if (!sk) return;
      if (state.copper < sk.lv*1000) return showToast("Copper kurang!");
      state.copper -= sk.lv*1000; sk.lv++; saveState(); refreshHud(); PVTK.openModal("skills");
    },
    claimQ: (id) => {
      const q = state.quests.find(x => x.id === id); if (!q || q.claimed || q.prog < q.need) return;
      q.claimed = true; state.copper += q.rewardCopper; saveState(); refreshHud(); PVTK.openModal("quest");
    },
    claimM: (id) => {
      const m = state.mails.find(x => x.id === id); if (!m || m.claimed) return;
      m.claimed = true; state.copper += m.copper; state.gold += m.gold; saveState(); refreshHud(); PVTK.openModal("mail");
    },
    startBattle: (boss=false) => {
      const pool = curMap().monsters; const tpl = boss ? pool[pool.length-1] : pool[0];
      battle = { enemy: { ...tpl, maxHp: tpl.hp }, logs: [`⚔️ Melawan ${tpl.name}!`], over: false };
      renderBattle();
    },
    bAct: (kind, sid) => {
      if (!battle || battle.over) return;
      const en = battle.enemy;
      if (kind === "atk") { const d = state.gmOneHit ? en.hp : Math.floor(state.atk*1.1); en.hp = Math.max(0, en.hp-d); battle.logs.unshift(`🗡️ Serang: -${d} HP`); }
      else {
        const sk = state.skills.find(s => s.id === sid);
        if (sk.heal) { state.hp = Math.min(state.maxHp, state.hp+sk.heal); battle.logs.unshift(`💚 +${sk.heal} HP`); }
        else { const d = state.gmOneHit ? en.hp : Math.floor(state.atk*sk.mult); en.hp = Math.max(0, en.hp-d); battle.logs.unshift(`🔥 ${sk.name}: -${d} HP`); }
      }
      if (en.hp <= 0) {
        battle.over = true; state.copper += en.copper; state.quests[0].prog = Math.min(state.quests[0].need, state.quests[0].prog+1);
        if (en.boss) state.quests[1].prog = 1;
        battle.logs.unshift(`🏆 MENANG! +${en.copper} Copper!`); saveState(); refreshHud(); return renderBattle();
      }
      const ed = state.gmGod ? 1 : Math.max(10, en.atk); state.hp = Math.max(1, state.hp-ed);
      battle.logs.unshift(`💥 ${en.name}: -${ed} HP`); refreshHud(); renderBattle();
    },
    sendChat: (e) => {
      e.preventDefault(); const inp = document.getElementById("chat-in"), txt = (inp.value||"").trim(); if (!txt) return; inp.value = "";
      if (txt.startsWith("/tp ")) { const mid = parseInt(txt.split(" ")[1], 10); if (MAPS[mid]) return teleportTo(mid); }
      else if (txt === "/heal") PVTK.heal();
      else addChat(state.name, txt);
      PVTK.openModal("chat");
    },
    openModal: (type, arg, title) => {
      if (type === "worldmap") openCustom("Peta Dunia", Object.values(MAPS).map(m => `<div class="card"><div class="card-info"><b>${m.name}</b><small>${m.viName} • ID ${m.id}</small></div><button class="btn" onclick="PVTK.tp(${m.id})">Teleport</button></div>`).join(""));
      else if (type === "shop") openCustom(title || "Toko Item", `<div class="stat-bar"><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>` + shopItems.map(it => `<div class="card"><div class="card-info"><b>${it.name}</b><small>${it.price} ${it.currency}</small></div><button class="btn" onclick="PVTK.buy(${it.id})">Beli</button></div>`).join(""));
      else if (type === "bag") openCustom("Tas & Gear", state.bag.map((it,i) => `<div class="card"><div class="card-info"><b>${it.name} ${it.equipped?"[DIPAKAI]":""}</b><small>Qty: ${it.qty}</small></div><button class="btn sec" onclick="PVTK.useBag(${i})">Pakai</button></div>`).join(""));
      else if (type === "skills") openCustom(title || "Guru Skill", state.skills.map(s => `<div class="card"><div class="card-info"><b>${s.name} Lv.${s.lv}</b><small>${s.desc}</small></div><button class="btn" onclick="PVTK.upSkill(${s.id})">Upgrade</button></div>`).join(""));
      else if (type === "quest") openCustom("Misi (Quest)", state.quests.map(q => `<div class="card"><div class="card-info"><b>${q.title} (${q.prog}/${q.need})</b><small>${q.target}</small></div>${q.claimed?"<b>SELESAI</b>":(q.prog>=q.need?`<button class="btn" onclick="PVTK.claimQ(${q.id})">Klaim</button>`:"<small>Aktif</small>")}</div>`).join(""));
      else if (type === "pet") openCustom("Pet Aktif", `<div class="card"><div class="card-info"><b>🐉 ${state.pet.name} Lv.${state.pet.lv}</b><small>Bonus +${state.pet.bonusAtk} ATK</small></div></div>`);
      else if (type === "mail") openCustom("Mail Inbox", state.mails.map(m => `<div class="card"><div class="card-info"><b>${m.title}</b><small>${m.body}</small></div>${m.claimed?"<b>DIKLAIM</b>":`<button class="btn" onclick="PVTK.claimM(${m.id})">Klaim</button>`}</div>`).join(""));
      else if (type === "event") openCustom("Event Dunia", `<div class="card"><div class="card-info"><b>🔥 Cổ Long Boss Raid</b><small>Dragon Altar</small></div><button class="btn" onclick="PVTK.tp(500,14,14)">Ke Altar</button></div>`);
      else if (type === "chat") openCustom("Chat & GM Cmd", `<div style="background:rgba(0,0,0,.4);padding:8px;border-radius:8px;height:160px;overflow-y:auto;margin-bottom:8px">${state.chat.slice(-15).map(c=>`<div><b style="color:var(--gold)">${c.from}:</b> ${c.text}</div>`).join("")}</div><form class="chat-form" onsubmit="PVTK.sendChat(event)"><input id="chat-in" placeholder="/tp 500 atau pesan..."><button class="btn" type="submit">Kirim</button></form>`);
      else openCustom("GM Panel & Status", `<div class="stat-bar"><span>👑 ${state.name}</span><span>Base: ${BASE}</span></div><div class="card"><div class="card-info"><b>Aset APK</b><small>${assets.hasRealTiles?"✅ PNG Asli PVTK Aktif":"⚡ Fallback (ekspor lewat Termux)"}</small></div></div><div class="card"><div class="card-info"><b>GM One-Hit</b><small>1 hit kalahkan boss.</small></div><button class="btn" onclick="PVTK.toggleOH()">${state.gmOneHit?"AKTIF":"MATI"}</button></div>`);
    },
    toggleOH: () => { state.gmOneHit = !state.gmOneHit; saveState(); PVTK.openModal("gm"); }
  };

  loadSave(); loadAssets(); refreshHud();
  addChat("[SYSTEM]", "PVTK Web Private Server siap! Tap layar untuk bergerak.");
  requestAnimationFrame(loop);
})();
