#!/usr/bin/env python3
"""PVTK Web 3D v8 Upgrader: 3D Loot Chest Drop + 3D Level-Up & Auto Stat/Skill Points"""
from pathlib import Path

ROOT = Path.home() / "pvtk_web"

# ==================== 1. PATCH style.css ====================
css_p = ROOT / "style.css"
css = css_p.read_text(encoding="utf-8")

css_add = r"""
/* v8: Level-Up Animated Banner & 3D Loot Chest Victory Bar */
#lvlup-banner {
  position:absolute; top:82px; left:50%; transform:translateX(-50%) scale(.85);
  min-width:250px; max-width:92%; padding:10px 16px; border-radius:12px;
  background:linear-gradient(135deg,rgba(48,30,6,.96),rgba(18,14,28,.96));
  border:2px solid #ffd84d; box-shadow:0 0 28px rgba(255,208,60,.65),0 10px 26px rgba(0,0,0,.85);
  text-align:center; z-index:38; pointer-events:none; opacity:0;
  transition:opacity .28s ease, transform .28s cubic-bezier(.22,1.35,.4,1);
}
#lvlup-banner.show { opacity:1; transform:translateX(-50%) scale(1); }
#lvlup-banner .lv-title { font-size:17px; font-weight:900; color:#ffe97a; letter-spacing:.6px; text-shadow:0 2px 6px rgba(0,0,0,.9); }
#lvlup-banner .lv-sub { font-size:11.5px; font-weight:800; color:#7affc6; margin-top:2px; }
#lvlup-banner .lv-stat { font-size:10.5px; color:#d8e6ff; margin-top:3px; }

#b-loot-bar {
  display:none; flex-direction:column; gap:6px;
  background:rgba(12,16,28,.94); border:1.5px solid #ffd25a;
  border-radius:11px; padding:8px; box-shadow:0 8px 24px rgba(0,0,0,.88);
}
#b-loot-bar.show { display:flex; }
.loot-row { display:flex; flex-wrap:wrap; gap:5px; justify-content:center; }
.loot-chip {
  font-size:10.5px; font-weight:800; padding:3px 7px; border-radius:6px;
  background:rgba(255,255,255,.07); border:1px solid #8c9db8; color:#eef6ff;
}
.loot-chip.t1 { border-color:#4ae68a; color:#9effc4; }
.loot-chip.t2 { border-color:#40c8ff; color:#a8e6ff; }
.loot-chip.t3 { border-color:#c85cff; color:#eabfff; }
.loot-chip.t4 { border-color:#ffd24a; color:#fff099; }
.loot-btns { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.rar-tag { font-size:9px; font-weight:900; padding:1px 4px; border-radius:4px; margin-left:4px; }
.rar-tag.t1 { background:#184a2d; color:#8affbc; }
.rar-tag.t2 { background:#123c5c; color:#80d8ff; }
.rar-tag.t3 { background:#3f1b5c; color:#e2a8ff; }
.rar-tag.t4 { background:#5c4208; color:#ffe678; }
"""
if "#lvlup-banner" not in css:
    css = css.rstrip() + "\n" + css_add
    css_p.write_text(css, encoding="utf-8")
    print("[CSS OK] Ditambahkan style v8 (banner level-up & loot bar).")
else:
    print("[CSS SKIP] Style v8 sudah terpasang.")

# ==================== 2. PATCH game3d.js ====================
js_p = ROOT / "game3d.js"
js = js_p.read_text(encoding="utf-8")

def rep(old: str, new: str, label: str):
    global js
    assert old in js, f"Anchor tidak ditemukan [{label}]. Pastikan file berasal dari v7!"
    js = js.replace(old, new, 1)

# 2.1 Save key + badge versi
rep(
    'const SAVE_KEY = "pvtk_web_3d_save_v7";',
    'const SAVE_KEY = "pvtk_web_3d_save_v8";\n  const OLD_SAVE_KEY = "pvtk_web_3d_save_v7";',
    "SAVE_KEY"
)
rep('<span class="ver-badge">v7 3D</span>', '<span class="ver-badge">v8 3D</span>', "ver-badge")

# 2.2 Banner Level-Up + Bar Peti Harta Battle
rep(
    '<div class="toast" id="toast"></div>',
    '<div id="lvlup-banner"></div>\n    <div class="toast" id="toast"></div>',
    "lvlup-banner"
)
rep(
    """          <button class="b-btn" onclick="PVTK.bAction('flee')">🏃 Kabur<small>Ke Map</small></button>
        </div>
      </div>
    </div>""",
    """          <button class="b-btn" onclick="PVTK.bAction('flee')">🏃 Kabur<small>Ke Map</small></button>
        </div>
        <div id="b-loot-bar"></div>
      </div>
    </div>""",
    "b-loot-bar"
)

# 2.3 Tambah expCurve di db & skillPts + savedChests di state
rep(
    'let db = { npcs: [], monsters: [], skills: [], petSkills: [], adminGear: [], events: [], daily: [], dropTable: [], props: null, registry: null };',
    'let db = { npcs: [], monsters: [], skills: [], petSkills: [], adminGear: [], events: [], daily: [], dropTable: [], expCurve: [], props: null, registry: null };',
    "db-expCurve"
)
rep(
    'str: 500, con: 500, agi: 500, ilt: 300, wis: 300, attrPts: 50,',
    'str: 500, con: 500, agi: 500, ilt: 300, wis: 300, attrPts: 50, skillPts: 10, savedChests: [],',
    "state-skillPts"
)

# 2.4 Group 3D khusus peti harta di overworld
rep(
    'const mobGroup = new THREE.Group();\n  scene.add(mobGroup);',
    'const mobGroup = new THREE.Group();\n  scene.add(mobGroup);\n  const lootGroup = new THREE.Group();\n  scene.add(lootGroup);',
    "lootGroup"
)

# 2.5 Muat assets/data/db/exp_curve.json
rep(
    """    const [reg, props, npcs, mobs, skills, petSk, gear, evs, daily, drops] = await Promise.all([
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
    ]);""",
    """    const [reg, props, npcs, mobs, skills, petSk, gear, evs, daily, drops, expC] = await Promise.all([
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
    ]);""",
    "loadAllData-promise"
)
rep(
    'if (Array.isArray(drops)) db.dropTable = drops;',
    'if (Array.isArray(drops)) db.dropTable = drops;\n    if (Array.isArray(expC)) db.expCurve = expC;\n    syncWorldChestsFromState();',
    "loadAllData-expCurve"
)

# 2.6 Migrasi loadSave v7 -> v8 agar progres tidak hilang
rep(
    """  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(state, parsed);
        if (!Array.isArray(state.quests) || state.quests.length < 5) state.quests = JSON.parse(JSON.stringify(DEFAULT_QUESTS));
      }
      targetX = state.gx + 0.5; targetZ = state.gy + 0.5;
    } catch {}
  }""",
    """  function loadSave() {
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
  }""",
    "loadSave"
)

# 2.7 Sistem Drop Peti Harta 3D + Level-Up 3D + Auto Stat/Skill Points
v8_core = r"""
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
"""

rep(
    '  // ==================== TURN-BASED BATTLE 3D ENGINE ====================',
    v8_core + '\n  // ==================== TURN-BASED BATTLE 3D ENGINE ====================',
    "v8-core-insert"
)

# 2.8 Tambah properti chest ke objek battle
rep(
    '    camShake: 0, camZoom: 0, heroRecoil: 0, enemyRecoil: 0, actorAnim: null,',
    '    camShake: 0, camZoom: 0, heroRecoil: 0, enemyRecoil: 0, actorAnim: null,\n    chestObj: null, pendingLoot: null, chestOpened: false, chestDropT: 0, chestOpenT: 0,',
    "battle-chest-props"
)

# 2.9 Reset peti & tombol saat startBattleWithFieldMob & exitBattle3D
rep(
    """    battle.sourceMob = mobObj;
    battle.enemy = { name: t.name, level: t.level, hp: t.hp_max, maxHp: t.hp_max, atk: t.atk_max, copper: t.copper_reward, exp: t.exp_reward };
    battle.active = true; battle.busy = false; battle.over = false; battle.turn = "player"; battle.actorAnim = null;
    buildBattleArena3D(battle.enemy, mobObj.isBoss);""",
    """    battle.sourceMob = mobObj;
    battle.chestObj = null; battle.pendingLoot = null; battle.chestOpened = false; battle.chestDropT = 0; battle.chestOpenT = 0;
    document.getElementById("b-cmds").style.display = "grid";
    const lb = document.getElementById("b-loot-bar"); if (lb) { lb.classList.remove("show"); lb.innerHTML = ""; }
    battle.enemy = { name: t.name, level: t.level, hp: t.hp_max, maxHp: t.hp_max, atk: t.atk_max, copper: t.copper_reward, exp: t.exp_reward };
    battle.active = true; battle.busy = false; battle.over = false; battle.turn = "player"; battle.actorAnim = null;
    buildBattleArena3D(battle.enemy, mobObj.isBoss);""",
    "startBattle-reset"
)

rep(
    """  function exitBattle3D() {
    battle.active = false; battle.busy = false; battle.over = false; battle.actorAnim = null; battle.sourceMob = null;
    safeGraceUntil = performance.now() + 3500;""",
    """  function exitBattle3D() {
    if (battle.chestObj) { battleGroup.remove(battle.chestObj.group); battle.chestObj = null; }
    battle.pendingLoot = null; battle.chestOpened = false;
    document.getElementById("b-cmds").style.display = "grid";
    const lb = document.getElementById("b-loot-bar"); if (lb) { lb.classList.remove("show"); lb.innerHTML = ""; }
    battle.active = false; battle.busy = false; battle.over = false; battle.actorAnim = null; battle.sourceMob = null;
    safeGraceUntil = performance.now() + 3500;""",
    "exitBattle-reset"
)

# 2.10 Ganti finishBattle(won) agar memicu Drop Peti 3D + Level-Up 3D
rep(
    """  function finishBattle(won) {
    battle.over = true; battle.busy = false; battle.actorAnim = null;
    if (won) {
      state.copper += battle.enemy.copper; state.exp = Math.min(state.maxExp, state.exp + battle.enemy.exp);
      audio.playSfx("cmb_victory");
      spawnDomeExplosion3D(battle.enemyWorld.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd25a);
      spawnVfxBurst(battle.enemyWorld.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd25a, 28);
      if (battle.enemyRig) battle.enemyRig.group.visible = false;

      // Hapus musuh dari map & jadwalkan respawn (atau selesaikan progres quest!)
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
      updateBattleUI(`🏆 MENANG! +${battle.enemy.copper.toLocaleString()} Copper & +${battle.enemy.exp} EXP!`);
      saveState(); refreshHud(); guard.report("battle_win");
    } else {
      state.hp = Math.max(1000, Math.floor(state.maxHp * 0.5));
      audio.playSfx("cmb_defeat");
      updateBattleUI("💀 Kalah! Kembali ke map untuk pemulihan...");
    }
    setTimeout(() => exitBattle3D(), 1850);
  }""",
    """  function finishBattle(won) {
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
  }""",
    "finishBattle"
)

# 2.11 Kontrol tap peti harta 3D di Overworld
rep(
    'let targetX = state.gx + 0.5, targetZ = state.gy + 0.5, pendingNpc = null, pendingMob = null;',
    'let targetX = state.gx + 0.5, targetZ = state.gy + 0.5, pendingNpc = null, pendingMob = null, pendingChest = null;',
    "pendingChest-decl"
)
rep(
    '    // 1. Tap Musuh 3D di Map -> jalan mendekat & masuk Battle 3D!',
    """    // 0. Tap Peti Harta 3D di Map -> jalan mendekat & buka peti!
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

    // 1. Tap Musuh 3D di Map -> jalan mendekat & masuk Battle 3D!""",
    "tap-chest"
)
rep(
    '      const pt = gHits[0].point; pendingNpc = null; pendingMob = null;',
    '      const pt = gHits[0].point; pendingNpc = null; pendingMob = null; pendingChest = null;',
    "tap-ground-reset"
)

# 2.12 Tampilkan ulang peti yang tersimpan saat buildMap3D()
rep(
    '    spawnFieldMonsters3D();\n  }',
    '    spawnFieldMonsters3D();\n    refreshWorldChestsVisibility();\n  }',
    "buildMap3D-chests"
)

# 2.13 VFX physics baru (coin, lvl_pillar, lvl_orb) + animasi peti battle/overworld + hero level-up pose + minimap peti
rep(
    '      else if (v.kind === "fade") { v.obj.scale.x = 1 - p * 0.5; }',
    """      else if (v.kind === "fade") { v.obj.scale.x = 1 - p * 0.5; }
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
      }""",
    "vfx-loop-kinds"
)

rep(
    '      if (battle.enemyRig && battle.enemyRig.wingL) {',
    """      if (heroLvlAnimT > 0 && battle.heroRig) {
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
      if (battle.enemyRig && battle.enemyRig.wingL) {""",
    "battle-chest-anim"
)

rep(
    '      if (pendingMob && pendingMob.alive) {',
    """      if (pendingChest && pendingChest.openState === "closed" && pendingChest.mapId === state.mapId) {
        targetX = pendingChest.x; targetZ = pendingChest.z;
      }
      if (pendingMob && pendingMob.alive) {""",
    "overworld-pendingChest-target"
)

rep(
    '        if (pendingMob && pendingMob.alive && dist < 1.65) {',
    """        if (pendingChest && pendingChest.openState === "closed" && dist < 1.65) {
          const ch = pendingChest; pendingChest = null; targetRing.visible = false;
          openWorldChest3D(ch);
        } else if (pendingMob && pendingMob.alive && dist < 1.65) {""",
    "overworld-pendingChest-open"
)

rep(
    '        const flap = Math.sin(now / 150) * 0.42;\n        heroRig.wingPivotL.rotation.y = 0.25 + flap;\n        heroRig.wingPivotR.rotation.y = -0.25 - flap;',
    """        if (heroLvlAnimT > 0) {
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
        heroRig.wingPivotR.rotation.y = -0.25 - flap;""",
    "overworld-hero-lvl-anim"
)

rep(
    '      heroDiamond.rotation.y += dt * 2.4; heroDiamond.position.y = 2.48 + Math.sin(tSec * 3.5) * 0.09;',
    """      // Animasi & Proximity Pickup Peti Harta 3D di Overworld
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

      heroDiamond.rotation.y += dt * 2.4; heroDiamond.position.y = 2.48 + Math.sin(tSec * 3.5) * 0.09;""",
    "overworld-chest-loop"
)

rep(
    '        mmCtx.fillStyle = "#29d8ff"; mmCtx.fillRect(state.gx * sxm - 2, state.gy * sym - 2, 5, 5);',
    """        worldChests.filter(c => c.mapId === state.mapId && c.openState === "closed").forEach(c => {
          mmCtx.fillStyle = "#ffe84d"; mmCtx.fillRect(c.x * sxm - 2.5, c.z * sym - 2.5, 5, 5);
          mmCtx.fillStyle = "#fff"; mmCtx.fillRect(c.x * sxm - 1, c.z * sym - 1, 2, 2);
        });
        mmCtx.fillStyle = "#29d8ff"; mmCtx.fillRect(state.gx * sxm - 2, state.gy * sym - 2, 5, 5);""",
    "minimap-chests"
)

# 2.14 Reset pendingChest saat teleport
rep(
    '    pendingMob = null; pendingNpc = null; safeGraceUntil = performance.now() + 2500;',
    '    pendingMob = null; pendingNpc = null; pendingChest = null; safeGraceUntil = performance.now() + 2500;',
    "teleport-reset-chest"
)

# 2.15 Perbarui claimQuest agar memicu Level-Up 3D + tambah fungsi buka peti / auto stat / use item / tes GM
rep(
    """    claimQuest: (qid) => {
      const q = state.quests.find(x => x.id === qid); if (!q || q.claimed || q.prog < q.need) return;
      q.claimed = true; state.copper += q.rewardCopper; state.exp = Math.min(state.maxExp, state.exp + q.rewardExp);
      audio.playSfx("sfx_quest_complete"); saveState(); refreshHud(); showToast(`Hadiah Quest +${q.rewardCopper.toLocaleString()} Copper!`); PVTK.openModal("quest");
    },""",
    """    claimQuest: (qid) => {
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
    },""",
    "pvtk-methods-v8"
)

# 2.16 Perbarui Modal Char, Bag & GM
rep(
    'openCustom("Karakter Utama 3D, Role & 18 Gear", `<div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>✨ Poin: ${state.attrPts}</span><span>👑 VIP ${state.vip}</span></div><b>Model Role 3D:</b><div class="tabs">${roleBtns}</div><b>Atribut:</b><div class="tabs">${attrRow}</div><b>Sayap 3D:</b><div class="tabs">${wingBtns}</div>${gear}`);',
    'openCustom("Karakter Utama 3D, Role & 18 Gear", `<div class="stat-bar"><span>Lv.${state.level}/200</span><span>EXP ${state.exp.toLocaleString()}/${state.maxExp.toLocaleString()}</span><span>✨ Stat: ${state.attrPts}</span><span>📘 Skill: ${state.skillPts||0}</span></div><div class="stat-bar"><span>⚔️ ATK ${state.atk}</span><span>🛡️ DEF ${state.def}</span><span>👑 VIP ${state.vip}</span></div><b>Model Role 3D:</b><div class="tabs">${roleBtns}</div><b>Atribut (<button class="btn" style="padding:2px 7px;font-size:10px" onclick="PVTK.autoDistributeStats()">Bagi Rata</button>):</b><div class="tabs">${attrRow}</div><b>Sayap 3D:</b><div class="tabs">${wingBtns}</div>${gear}`);',
    "modal-char"
)

rep(
    '          ? state.bag.map(it => `<div class="card"><div class="card-info"><b>${it.name} ${it.equipped ? "[DIPAKAI]" : ""}</b><small>Qty: ${it.qty}</small></div></div>`).join("")',
    '          ? state.bag.map((it, idx) => `<div class="card"><div class="card-info"><b>${it.name}${it.tier ? `<span class="rar-tag t${it.tier}">${(RARITY_CFG[it.tier]||RARITY_CFG[1]).label}</span>` : ""} ${it.equipped ? "[DIPAKAI]" : ""}</b><small>Qty: ${it.qty}</small></div><button class="btn sec" onclick="PVTK.useBagItem(${idx})">Pakai</button></div>`).join("")',
    "modal-bag"
)

rep(
    '<div class="stat-bar"><span>👑 ${state.name}</span><span>Engine: v7 3D</span></div>',
    '<div class="stat-bar"><span>👑 ${state.name}</span><span>Engine: v8 3D</span></div>' +
    '<div class="card"><div class="card-info"><b>✨ Tes Level-Up 3D</b><small>Picu pilar cahaya, orb rune, SFX & auto poin stat/skill.</small></div><button class="btn" onclick="PVTK.debugGainExp()">Level-Up</button></div>' +
    '<div class="card"><div class="card-info"><b>🎁 Tes Drop Peti Harta 3D</b><small>Jatuhkan peti Legendaris di samping karakter.</small></div><button class="btn" onclick="PVTK.debugSpawnChest()">Drop Peti</button></div>',
    "modal-gm"
)

js_p.write_text(js, encoding="utf-8")
print("[GAME3D v8 OK] Drop peti harta 3D, animasi level-up & poin stat/skill otomatis berhasil dipasang!")
