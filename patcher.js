/* PVTK Web 3D v10 Data Patcher — Bersihkan Cache Lama & Unduh 100% Paket Data APK (.pvpk) */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const VER_KEY = "pvtk_downloaded_pack_ver";

  function fmtMB(b) { return (b / (1024 * 1024)).toFixed(2) + " MB"; }

  function mountScreen(manifest) {
    const el = document.createElement("div");
    el.id = "pvtk-patcher";
    el.style.cssText = [
      "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;",
      `background:#0b0f18 url('${BASE}assets/common/ti.png') center/cover no-repeat;`,
      "padding:22px 16px 34px;color:#fff;font-family:system-ui,sans-serif;text-align:center;"
    ].join("");
    el.innerHTML = `
      <div style="width:100%;max-width:420px;background:rgba(10,14,24,.93);border:2px solid #d4a74a;border-radius:12px;padding:15px 16px;box-shadow:0 12px 34px rgba(0,0,0,.9)">
        <div style="font-weight:900;font-size:15px;color:#ffd25a;margin-bottom:4px">PVTK Web 3D v10 — Unduh Data APK</div>
        <div id="pk-status" style="font-size:12px;color:#cfe2ff;margin-bottom:8px">${manifest.total_packs} Paket (.pvpk) • ${manifest.total_files} File Aset APK (${fmtMB(manifest.total_bytes)})</div>
        <div style="height:14px;background:#161c2b;border:1.5px solid #c9a24b;border-radius:7px;overflow:hidden;margin-bottom:6px">
          <div id="pk-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#d49818,#ffe169);transition:width .15s"></div>
        </div>
        <div id="pk-sub" style="font-size:11px;color:#95a8cc;margin-bottom:10px">Simpan data APK di perangkat agar dunia 3D langsung lancar & cepat.</div>
        <div id="pk-actions" style="display:flex;gap:8px;justify-content:center"></div>
      </div>`;
    document.body.appendChild(el);
    return el;
  }

  async function downloadAndUnpack(manifest, ui) {
    const cacheName = `pvtk-assets-${manifest.version}`;
    const cache = await caches.open(cacheName);
    const st = ui.querySelector("#pk-status"), bar = ui.querySelector("#pk-bar"), sub = ui.querySelector("#pk-sub");
    let loadedBytes = 0, unpackedFiles = 0;

    for (let i = 0; i < manifest.packs.length; i++) {
      const pk = manifest.packs[i];
      st.textContent = `Mengunduh ${i + 1}/${manifest.packs.length}: ${pk.name}.pvpk (${fmtMB(pk.bytes)})`;
      const resp = await fetch(`${BASE}${pk.url}?v=${pk.sha}`);
      if (!resp.ok) throw new Error(`Gagal unduh ${pk.name} (HTTP ${resp.status})`);
      const reader = resp.body.getReader();
      const chunks = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loadedBytes += value.byteLength;
        const pct = Math.min(94, Math.round((loadedBytes / Math.max(1, manifest.total_bytes)) * 94));
        bar.style.width = pct + "%";
        sub.textContent = `${fmtMB(loadedBytes)} / ${fmtMB(manifest.total_bytes)} (${pct}%)`;
      }
      const totalLen = chunks.reduce((s, c) => s + c.byteLength, 0);
      const buf = new Uint8Array(totalLen);
      let off = 0;
      for (const c of chunks) { buf.set(c, off); off += c.byteLength; }

      const dv = new DataView(buf.buffer);
      if (String.fromCharCode(buf[0], buf[1], buf[2], buf[3]) !== "PVPK") throw new Error("Paket PVPK rusak");
      const hdrLen = dv.getUint32(4, false);
      const index = JSON.parse(new TextDecoder().decode(buf.subarray(8, 8 + hdrLen)));
      const bodyStart = 8 + hdrLen;

      st.textContent = `Memasang ke penyimpanan lokal (${pk.name}): ${index.length} file...`;
      for (let j = 0; j < index.length; j += 45) {
        const slice = index.slice(j, j + 45);
        await Promise.all(slice.map((item) => {
          const fileBytes = buf.subarray(bodyStart + item.o, bodyStart + item.o + item.l);
          const url = new URL(`${BASE}${item.p}`, location.href).href;
          return cache.put(url, new Response(fileBytes, { headers: { "Content-Type": item.m, "Cache-Control": "public, max-age=31536000" } }));
        }));
        unpackedFiles += slice.length;
      }
    }

    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== cacheName).map((k) => caches.delete(k)));
    localStorage.setItem(VER_KEY, manifest.version);
    bar.style.width = "100%";
    st.textContent = `Selesai! ${unpackedFiles} file APK terpasang lokal.`;
    sub.textContent = "Masuk ke dunia PVTK 3D...";
  }

  function loadGame3D() {
    const s = document.createElement("script");
    s.src = `${BASE}game3d.js?v=10`;
    document.body.appendChild(s);
  }

  async function boot() {
    if (!("caches" in window)) return loadGame3D();
    try {
      // Hapus cache v1/v2 lama bila masih tersisa
      const oldKeys = await caches.keys();
      await Promise.all(oldKeys.filter((k) => k === "pvtk-web-s1" || k === "pvtk-web-v2").map((k) => caches.delete(k)));

      const r = await fetch(`${BASE}assets/data/patch_manifest.json?t=${Date.now()}`);
      if (!r.ok) return loadGame3D();
      const manifest = await r.json();
      const savedVer = localStorage.getItem(VER_KEY);
      if (savedVer === manifest.version && (await caches.has(`pvtk-assets-${manifest.version}`))) {
        return loadGame3D();
      }

      const ui = mountScreen(manifest);
      const act = ui.querySelector("#pk-actions");
      const btn = document.createElement("button");
      btn.textContent = `Unduh Data APK (${fmtMB(manifest.total_bytes)}) & Main 3D`;
      btn.style.cssText = "background:linear-gradient(180deg,#e0b048,#9e6e16);border:1px solid #ffe89e;color:#111;font-weight:900;padding:10px 16px;border-radius:8px;cursor:pointer;font-size:12.5px;width:100%";
      btn.onclick = async () => {
        act.innerHTML = "";
        try {
          await downloadAndUnpack(manifest, ui);
          setTimeout(() => { ui.remove(); loadGame3D(); }, 400);
        } catch (err) {
          ui.querySelector("#pk-status").textContent = "Gagal: " + err.message;
          act.appendChild(btn);
        }
      };
      act.appendChild(btn);
    } catch {
      loadGame3D();
    }
  }
  boot();
})();
