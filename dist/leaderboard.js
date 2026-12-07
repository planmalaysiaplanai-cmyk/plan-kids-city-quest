(() => {
  const params = new URLSearchParams(window.location.search);
  const api = params.get("api");
  const eventId = params.get("event");
  const controlBar = document.querySelector("header .controls");
  if (!controlBar) return;

  const style = document.createElement("style");
  style.textContent = `
    .leaderboard-trigger{background:#5e44c6;color:#fff;border-color:#5e44c6}
    .leaderboard-modal{position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:20px;background:rgba(18,18,48,.58)}
    .leaderboard-modal[hidden]{display:none}
    .leaderboard-card{width:min(620px,100%);max-height:min(760px,90vh);overflow:auto;border-radius:24px;padding:24px;background:#fff;color:#25224c;box-shadow:0 22px 80px rgba(0,0,0,.28)}
    .leaderboard-heading{display:flex;align-items:start;justify-content:space-between;gap:16px;margin-bottom:14px}
    .leaderboard-heading h2{margin:0;font-size:1.55rem}.leaderboard-heading p{margin:.35rem 0 0;color:#625e81}
    .leaderboard-close{border:0;border-radius:10px;padding:.55rem .8rem;background:#eeeafb;color:#332d67;font-weight:800;cursor:pointer}
    .leaderboard-tabs{display:flex;gap:8px;margin:16px 0 4px}.leaderboard-tab{flex:1;border:1px solid #dcd8ef;border-radius:12px;padding:11px 10px;background:#f7f6fc;color:#4b4671;font-weight:800;cursor:pointer}.leaderboard-tab.active{background:#5e44c6;border-color:#5e44c6;color:#fff}
    .leaderboard-status{margin:20px 0;padding:16px;border-radius:14px;background:#f1effa;line-height:1.45}
    .leaderboard-list{display:grid;gap:10px}.leaderboard-row{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:12px;padding:13px 14px;border-radius:14px;background:#f7f7fc}
    .leaderboard-rank{font-weight:900;font-size:1.15rem;color:#5e44c6}.leaderboard-name{font-weight:800}.leaderboard-meta{margin-top:3px;font-size:.85rem;color:#625e81}.leaderboard-score{font-weight:900;color:#d05282;text-align:right}
  `;
  document.head.append(style);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "sound leaderboard-trigger";
  button.textContent = "🏆 Leaderboard";
  controlBar.append(button);

  const modal = document.createElement("section");
  modal.className = "leaderboard-modal";
  modal.hidden = true;
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "leaderboard-title");
  modal.innerHTML = `<div class="leaderboard-card"><div class="leaderboard-heading"><div><h2 id="leaderboard-title">🏆 Leaderboard</h2><p id="leaderboard-subtitle">Rekod terbaik pemain</p></div><button class="leaderboard-close" type="button">Tutup</button></div><div class="leaderboard-tabs" role="tablist" aria-label="Kategori umur"><button class="leaderboard-tab active" type="button" role="tab" aria-selected="true" data-age="Ages 6–7">Umur 6–7</button><button class="leaderboard-tab" type="button" role="tab" aria-selected="false" data-age="Ages 8–9">Umur 8–9</button></div><div id="leaderboard-content" class="leaderboard-status" aria-live="polite">Memuatkan rekod pemenang…</div></div>`;
  document.body.append(modal);

  const content = modal.querySelector("#leaderboard-content");
  const subtitle = modal.querySelector("#leaderboard-subtitle");
  const tabs = [...modal.querySelectorAll(".leaderboard-tab")];
  let allResults = [];
  let activeSession = null;
  let selectedAge = "Ages 6–7";
  const close = () => { modal.hidden = true; button.focus(); };
  modal.querySelector(".leaderboard-close").addEventListener("click", close);
  modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
  window.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modal.hidden) close(); });

  function showMessage(message) {
    content.className = "leaderboard-status";
    content.textContent = message;
  }

  function renderSelectedAge() {
    const filtered = allResults.filter((result) => result.ageGroup === selectedAge);
    if (filtered.length === 0) {
      showMessage(`Belum ada keputusan untuk kategori ${selectedAge}. Jadilah pemain pertama!`);
      return;
    }
    render(filtered.map((result, index) => ({ ...result, rank: index + 1 })));
  }

  function render(results) {
    content.className = "leaderboard-list";
    content.replaceChildren();
    results.forEach((result, index) => {
      const row = document.createElement("article");
      row.className = "leaderboard-row";
      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = `#${result.rank || index + 1}`;
      const detail = document.createElement("div");
      const name = document.createElement("div");
      name.className = "leaderboard-name";
      name.textContent = result.nickname || "Pemain";
      const meta = document.createElement("div");
      meta.className = "leaderboard-meta";
      meta.textContent = `${result.mission || "City Quest"} • ${result.ageGroup || ""}`;
      detail.append(name, meta);
      const score = document.createElement("div");
      score.className = "leaderboard-score";
      score.textContent = `${result.score}/${result.total}`;
      row.append(rank, detail, score);
      content.append(row);
    });
  }

  button.addEventListener("click", async () => {
    modal.hidden = false;
    if (!api || !eventId) {
      subtitle.textContent = "Sesi pertandingan aktif";
      showMessage("Memuatkan rekod pemenang…");
      try {
        activeSession = window.fetchActiveSession9 ? await window.fetchActiveSession9() : null;
        if (!activeSession) { allResults = []; return showMessage("Tiada sesi pertandingan sedang berlangsung."); }
        subtitle.textContent = activeSession.name;
        const data = await window.fetchSupabaseLeaderboard9(activeSession.id);
        allResults = data.map((result) => ({ ...result, ageGroup: result.age_group }));
        if (!allResults.length) return showMessage("Belum ada keputusan. Jadilah pemain pertama!");
        renderSelectedAge();
      } catch (_error) {
        showMessage("Papan kedudukan tidak dapat dimuatkan sekarang. Sila cuba lagi sebentar.");
      }
      return;
    }
    subtitle.textContent = `Acara: ${eventId}`;
    showMessage("Memuatkan rekod pemenang…");
    try {
      const response = await fetch(`${api.replace(/\/$/, "")}/v1/leaderboard?eventId=${encodeURIComponent(eventId)}`);
      if (!response.ok) throw new Error("Tidak dapat membaca rekod");
      const data = await response.json();
      if (!Array.isArray(data.results) || data.results.length === 0) {
        allResults = [];
        showMessage("Belum ada keputusan untuk acara ini. Jadilah pemain pertama yang melengkapkan kuiz!");
        return;
      }
      allResults = data.results;
      renderSelectedAge();
    } catch (_error) {
      showMessage("Papan kedudukan tidak dapat dimuatkan sekarang. Sila cuba lagi sebentar.");
    }
  });

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    selectedAge = tab.dataset.age;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    if (allResults.length) renderSelectedAge();
  }));
})();
