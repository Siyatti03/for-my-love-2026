function $(id) { return document.getElementById(id); }

function setText(id, text) {
  const el = $(id);
  if (el) el.textContent = text ?? "";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderNavActive() {
  const page = document.body.getAttribute("data-page");
  document.querySelectorAll(".navlinks a").forEach(a => {
    const key = a.getAttribute("data-key");
    if (key && key === page) a.classList.add("active");
  });
}

function renderBrand() {
  const el = $("brandName");
  if (!el) return;
  el.innerHTML = `${escapeHtml(SITE.coupleName || "For You")} <span class="miniHeart">💗</span>`;
}

function renderGallery() {
  const wrap = $("gallery");
  if (!wrap) return;
  wrap.innerHTML = (SITE.photos || []).map(p => `
    <div class="photo" style="cursor: pointer; transform: rotate(${Math.random() * 16 - 8}deg);" onclick='openLightbox("${escapeHtml(p.src)}")'>
      <img src="${p.src}" alt="${escapeHtml(p.alt || "Photo")}" />
      ${p.caption ? `<div class="caption">💞 ${escapeHtml(p.caption)}</div>` : ""}
    </div>
  `).join("");
}

function ensureLightbox() {
  let box = document.getElementById("galleryLightbox");
  if (box) return box;

  box = document.createElement("div");
  box.id = "galleryLightbox";
  box.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(10px);
    align-items: center;
    justify-content: center;
    padding: 20px;
    opacity: 0;
    transition: opacity 0.3s ease;
  `;

  box.innerHTML = `
    <img id="lightboxImg" src="" style="max-width: 100%; max-height: 90vh; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.5); transform: scale(0.95); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);" />
    <button onclick="closeLightbox()" style="position: absolute; top: 20px; right: 20px; background: rgba(255,255,255,0.2); border: none; color: white; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 20px; display: flex; align-items: center; justify-content: center;">&times;</button>
  `;

  box.addEventListener("click", (e) => {
    if (e.target === box) closeLightbox();
  });

  document.body.appendChild(box);
  return box;
}

window.openLightbox = function (src) {
  const box = ensureLightbox();
  document.getElementById("lightboxImg").src = src;
  box.style.display = "flex";

  // Trigger animation
  requestAnimationFrame(() => {
    box.style.opacity = "1";
    document.getElementById("lightboxImg").style.transform = "scale(1)";
  });
};

window.closeLightbox = function () {
  const box = document.getElementById("galleryLightbox");
  if (!box) return;

  box.style.opacity = "0";
  document.getElementById("lightboxImg").style.transform = "scale(0.95)";

  setTimeout(() => {
    box.style.display = "none";
  }, 300);
};

function renderNotes() {
  const wrap = $("notesWall");
  if (!wrap) return;
  wrap.innerHTML = (SITE.reasonsWall || []).map(n => `
    <div class="note">${escapeHtml(n)}</div>
  `).join("");
}



function renderPlaylist() {
  const wrap = $("playlist");
  if (!wrap) return;
  wrap.innerHTML = (SITE.playlist || []).map(s => {
    let audioHtml = "";

    if (s.audio) {
      audioHtml = `<div style="margin-top: 16px;">
        <audio controls style="width: 100%; border-radius: 8px;">
          <source src="${s.audio}" type="audio/mpeg">
          Your browser does not support the audio element.
        </audio>
      </div>`;
    }

    return `
    <div class="item">
      <div class="itemTop">
        <div class="itemTitle">🎶 ${escapeHtml(s.song)} — ${escapeHtml(s.artist)}</div>
        ${s.link && !s.audio ? `<a class="btn" href="${s.link}" target="_blank" rel="noopener">Open</a>` : ""}
      </div>
      ${s.note ? `<div class="small" style="margin-top:8px;">${escapeHtml(s.note)}</div>` : ""}
      ${s.audio ? audioHtml : ""}
    </div>
    `;
  }).join("");
}

function renderOpenWhen() {
  const wrap = $("openWhen");
  if (!wrap) return;
  wrap.innerHTML = (SITE.openWhen || []).map(x => `
    <details>
      <summary>💌 ${escapeHtml(x.title)}</summary>
      <p>${escapeHtml(x.body)}</p>
    </details>
  `).join("");
}

function renderGlossary() {
  const wrap = $("glossary");
  if (!wrap) return;
  wrap.innerHTML = (SITE.glossary || []).map(g => `
    <div class="item">
      <div class="itemTitle">💞 ${escapeHtml(g.term)}</div>
      <div class="small" style="margin-top:6px;">${escapeHtml(g.meaning)}</div>
    </div>
  `).join("");
}

function setupSurprise() {
  const btn = $("surpriseBtn");
  const out = $("surpriseText");
  if (!btn || !out) return;

  btn.addEventListener("click", () => {
    const msgs = SITE.surpriseMessages || [];
    const msg = msgs[Math.floor(Math.random() * msgs.length)] || "I love you 💗";
    out.textContent = msg;

    spawnHearts(18);
    openModal("A little note for you 💗", msg);
  });
}

/* Convert landing tiles into real buttons that navigate */
function setupTileButtons() {
  document.querySelectorAll("[data-go]").forEach(btn => {
    btn.addEventListener("click", () => {
      const url = btn.getAttribute("data-go");
      if (url) window.location.href = url;
    });
  });
}

function ensureHeartsLayer() {
  let layer = document.querySelector(".hearts");
  if (layer) return layer;
  layer = document.createElement("div");
  layer.className = "hearts";
  document.body.appendChild(layer);
  return layer;
}

function spawnHearts(count = 10) {
  const layer = ensureHeartsLayer();
  const hearts = ["🤍", "🤎", "🫶", "💕", "💌", "✨", "🎀", "💘", "💝", "💗", "🧸", "🕊️"];
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    const left = Math.random() * 100;
    const dur = 2.8 + Math.random() * 2.2;
    const delay = Math.random() * 0.25;
    h.style.left = `${left}vw`;
    h.style.bottom = `-10vh`;
    h.style.animationDuration = `${dur}s`;
    h.style.animationDelay = `${delay}s`;
    h.style.fontSize = `${16 + Math.floor(Math.random() * 18)}px`;
    layer.appendChild(h);

    setTimeout(() => h.remove(), (dur + delay) * 1000);
  }
}

function ensureModal() {
  let overlay = document.querySelector(".modalOverlay");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.className = "modalOverlay";
  overlay.innerHTML = `
    <div class="modal">
      <h2 id="modalTitle"></h2>
      <p id="modalBody" class="small"></p>
      <div class="modalActions">
        <button class="btn" id="modalClose">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  overlay.querySelector("#modalClose").addEventListener("click", closeModal);

  return overlay;
}

function openModal(title, body) {
  const overlay = ensureModal();
  overlay.style.display = "flex";
  setText("modalTitle", title);
  setText("modalBody", body);
}

function closeModal() {
  const overlay = document.querySelector(".modalOverlay");
  if (overlay) overlay.style.display = "none";
}

function init() {
  renderBrand();

  setText("heroTitle", SITE.heroTitle);
  setText("heroMessage", SITE.heroMessage);
  setText("accentNote", SITE.accentNote);

  renderNavActive();
  renderGallery();
  renderNotes();

  renderPlaylist();
  renderOpenWhen();
  renderGlossary();

  setupSurprise();
  setupTileButtons();


}

document.addEventListener("DOMContentLoaded", init);

function setupCalendarPopup() {
  const overlay = document.getElementById("calOverlay");
  const closeBtn = document.getElementById("calClose");
  const okayBtn = document.getElementById("calOkay");

  if (!overlay) return;

  const open = () => {
    overlay.style.display = "flex";
    overlay.setAttribute("aria-hidden", "false");
  };

  const close = () => {
    overlay.style.display = "none";
    overlay.setAttribute("aria-hidden", "true");
  };

  // close actions
  closeBtn?.addEventListener("click", close);
  okayBtn?.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });

  // only auto-open on the HOME page
  const page = document.body.getAttribute("data-page");
  if (page === "home") {
    // tiny delay so page renders first
    setTimeout(open, 350);
  }
}