/* PVTK Web Data Patcher — Download & Cache Semua Paket Aset Sebelum Game Dimulai */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const VER_KEY = "pvtk_downloaded_pack_ver";

  function fmtMB(b) { return (b / (1024 * 1024)).toFixed(2) + " MB"; }

  function mountScreen(totalBytes, totalFiles) {
    const el = document.createElement("div");
    el.id = "pvtk-patcher";
    el.style.cssText = [
      "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;",
      `background:#0b0f18 url('${BASE}assets/common/ti.png') center/cover no-repeat;`,
      "padding:22px 18px 34px;color:#fff;font-family:system-ui,sans-serif;text-align:center;"
    ].join("");
    el.innerHTML = `
      <div style="width:100%;max-width:420px;background:rgba(10,14,24,.9);border:2px solid #d4a74a;border-radius:12px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.85)">
        <div style="font-weight:900;font-size:15px;color:#ffd25a;margin-bottom:4px">PVTK Web — Unduh Data Game</div>
        <div id="pk-status" style="font-size:12px;color:#cfe2ff;margin-bottom:8px">Menyiapkan ${totalFiles} aset (${fmtMB(totalBytes)})...</div>
        <div style="height:14px;background:#161c2b;border:1.5px solid #c9a24b;border-radius:7px;overflow:hidden;margin-bottom:6px">
          <div id="pk-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#d49818,#ffe169);transition:width .15s"></div>
        </div>
        <div id="pk-sub" style="font-size:11px;color:#95a8cc;margin-bottom:10px">0.00 MB / ${fmtMB(totalBytes)}</div>
        <div id="pk-actions" style="display:flex;gap:8px;justify-content:center"></div>
      </div>`;
    document.body.appendChild(el);
    return el;
  }

  async function downloadAndUnpack(manifest, ui) {
    const cacheName = `pvtk-assets-${manifest.version}`;
    const cache = await caches.open(cacheName);
    const st = ui.querySelector("#pk-status");
    const bar = ui.querySelector("#pk-bar");
    const sub = ui.querySelector("#pk-sub");
    let loadedBytes = 0;
    let unpackedFiles = 0;

    for (let i = 0; i < manifest.packs.length; i++) {
      const pk = manifest.packs[i];
      st.textContent = `Mengunduh paket ${i + 1}/${manifest.packs.length}: ${pk.name}.pvpk`;
      const resp = await fetch(`${BASE}${pk.url}?v=${pk.sha}`);
      if (!resp.ok) throw new Error(`Gagal unduh ${pk.name} (HTTP ${resp.status})`);

      const reader = resp.body.getReader();
      const chunks = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loadedBytes += value.byteLength;
        const pct = Math.min(95, Math.round((loadedBytes / Math.max(1, manifest.total_bytes)) * 95));
        bar.style.width = pct + "%";
        sub.textContent = `${fmtMB(loadedBytes)} / ${fmtMB(manifest.total_bytes)} (${pct}%)`;
      }

      // Gabungkan buffer & bongkar format PVPK ke Cache Storage lokal
      const totalLen = chunks.reduce((s, c) => s + c.byteLength, 0);
      const buf = new Uint8Array(totalLen);
      let off = 0;
      for (const c of chunks) { buf.set(c, off); off += c.byteLength; }

      const dv = new DataView(buf.buffer);
      const magic = String.fromCharCode(buf[0], buf[1], buf[2], buf[3]);
      if (magic !== "PVPK") throw new Error(`Header paket ${pk.name} tidak valid`);
      const hdrLen = dv.getUint32(4, false);
      const index = JSON.parse(new TextDecoder().decode(buf.subarray(8, 8 + hdrLen)));
      const bodyStart = 8 + hdrLen;

      st.textContent = `Memasang data lokal (${pk.name}): ${index.length} file...`;
      const BATCH = 40;
      for (let j = 0; j < index.length; j += BATCH) {
        const slice = index.slice(j, j + BATCH);
        await Promise.all(slice.map((item) => {
          const fileBytes = buf.subarray(bodyStart + item.o, bodyStart + item.o + item.l);
          const url = new URL(`${BASE}${item.p}`, location.href).href;
          return cache.put(url, new Response(fileBytes, {
            headers: { "Content-Type": item.m, "Cache-Control": "public, max-age=31536000" },
          }));
        }));
        unpackedFiles += slice.length;
      }
    }

    // Bersihkan cache versi aset lama agar memori HP tidak penuh
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("pvtk-assets-") && k !== cacheName).map((k) => caches.delete(k)));
    localStorage.setItem(VER_KEY, manifest.version);
    bar.style.width = "100%";
    st.textContent = `Selesai! ${unpackedFiles} aset tersimpan di perangkat.`;
    sub.textContent = "Memuat game...";
  }

  function loadGameScript() {
    const s = document.createElement("script");
    s.src = `${BASE}game.js?v=3`;
    document.body.appendChild(s);
  }

  async function boot() {
    if (!("caches" in window)) return loadGameScript();
    try {
      const r = await fetch(`${BASE}assets/data/patch_manifest.json?t=${Date.now()}`);
      if (!r.ok) return loadGameScript();
      const manifest = await r.json();
      const savedVer = localStorage.getItem(VER_KEY);
      const hasCache = savedVer === manifest.version && (await caches.has(`pvtk-assets-${manifest.version}`));
      if (hasCache) return loadGameScript();

      const ui = mountScreen(manifest.total_bytes, manifest.total_files);
      const act = ui.querySelector("#pk-actions");
      const startBtn = document.createElement("button");
      startBtn.textContent = `Unduh Data Game (${fmtMB(manifest.total_bytes)})`;
      startBtn.style.cssText = "background:linear-gradient(180deg,#e0b048,#9e6e16);border:1px solid #ffe89e;color:#111;font-weight:900;padding:8px 16px;border-radius:8px;cursor:pointer;font-size:13px";
      const skipBtn = document.createElement("button");
      skipBtn.textContent = "Main Langsung";
      skipBtn.style.cssText = "background:#25334e;border:1px solid #5f7db5;color:#fff;font-weight:700;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:12px";

      startBtn.onclick = async () => {
        act.innerHTML = "";
        try {
          await downloadAndUnpack(manifest, ui);
          setTimeout(() => { ui.remove(); loadGameScript(); }, 450);
        } catch (err) {
          ui.querySelector("#pk-status").textContent = "Gagal: " + err.message;
          act.appendChild(startBtn);
          act.appendChild(skipBtn);
        }
      };
      skipBtn.onclick = () => { ui.remove(); loadGameScript(); };
      act.appendChild(startBtn);
      act.appendChild(skipBtn);
    } catch {
      loadGameScript();
    }
  }

  boot();
})();
