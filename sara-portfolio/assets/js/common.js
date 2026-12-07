/* أدوات مشتركة بين الصفحة الرئيسية وصفحات المسارات */
window.UI = (function () {
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PREVIEW = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]preview/.test(location.search);
  const ph = t => PREVIEW ? `<span class="ph">${t}</span>` : "";
  const MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const fmtDate = d => { if (!d) return ""; const [y, m] = String(d).split("-"); return m ? `${MONTHS[+m - 1]} ${y}` : y; };
  const TYPES = {
    award: { label: "جائزة", icon: "🏆" },
    activity: { label: "مشاركة", icon: "✦" },
    media: { label: "ظهور إعلامي", icon: "🎙️" },
    volunteer: { label: "تطوع", icon: "🤝" }
  };
  const items = (D.items || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const track = id => (D.tracks || []).find(t => t.id === id);
  const itemsOf = id => items.filter(i => (i.tracks || []).includes(id) || (id === "volunteer" && i.type === "volunteer"));
  const trackUrl = id => `track.html?id=${encodeURIComponent(id)}`;

  const logo = (t, cls = "org-logo") => t.logo
    ? `<img class="${cls}" src="${esc(t.logo)}" alt="شعار ${esc(t.name)}" loading="lazy" decoding="async">`
    : `<span class="${cls} org-initial" style="--c:${esc(t.color || "#8A1538")}" aria-hidden="true">${esc(t.icon || t.name.trim().charAt(0))}</span>`;

  /* بطاقة خبر */
  const card = (i, opts = {}) => {
    const T = TYPES[i.type] || TYPES.activity;
    const pressN = (i.press || []).length;
    return `<article class="item t-${esc(i.type)}${opts.big ? " big" : ""}" data-id="${esc(i.id)}">
      <button class="item-open" type="button" aria-label="عرض التفاصيل: ${esc(i.title)}">
        <div class="item-media">${i.img
          ? `<img src="${esc(i.img)}" alt="" loading="lazy" decoding="async">`
          : `<span class="item-icon" aria-hidden="true">${esc(i.icon || T.icon)}</span>`}
          <span class="chip type">${T.icon} ${T.label}</span>
        </div>
        <div class="item-body">
          <time datetime="${esc(i.date)}">${esc(fmtDate(i.date))}</time>
          <h3>${esc(i.title)}</h3>
          ${i.sub ? `<p class="sub">${esc(i.sub)}</p>` : ""}
          ${opts.big ? `<p class="excerpt">${esc(i.text)}</p>` : ""}
          ${pressN ? `<span class="press-count">📰 ${pressN === 1 ? "تغطية إعلامية" : pressN === 2 ? "تغطيتان إعلاميتان" : pressN + " تغطيات إعلامية"}</span>` : ""}
        </div>
      </button>
    </article>`;
  };

  const pressList = list => !list || !list.length ? "" : `<div class="press"><h4>📰 تحدّثت عنه</h4><ul>${list.map(p => `
    <li><a href="${esc(p.url)}" target="_blank" rel="noopener"${p.lang === "en" ? ` hreflang="en"` : ""}>
      <b>${esc(p.name)}</b><span class="ptitle"${p.lang === "en" ? ` dir="ltr" lang="en"` : ""}>${esc(p.title)}</span>
      <small>${p.mention ? "ذكرت سارة بالاسم" : "تغطية الحدث"}${p.lang === "en" ? " · بالإنجليزية" : ""} ↗</small></a></li>`).join("")}</ul></div>`;

  /* نافذة التفاصيل */
  let dlg;
  const openItem = id => {
    const i = items.find(x => x.id === id); if (!i) return;
    const T = TYPES[i.type] || TYPES.activity;
    const pics = [i.img, ...(i.gallery || [])].filter(Boolean);
    const links = (i.tracks || []).map(track).filter(Boolean);
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.className = "modal"; document.body.appendChild(dlg);
      dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".modal-close")) dlg.close(); });
      dlg.addEventListener("close", () => { if (location.hash.startsWith("#n-")) history.replaceState(null, "", location.pathname + location.search); });
    }
    dlg.innerHTML = `<div class="modal-in">
      <button class="modal-close" type="button" aria-label="إغلاق">✕</button>
      ${pics.length ? `<div class="modal-pics n${Math.min(pics.length, 2)}">${pics.map(p => `<img src="${esc(p)}" alt="صورة من: ${esc(i.title)}">`).join("")}</div>` : `<div class="modal-icon" aria-hidden="true">${esc(i.icon || T.icon)}</div>`}
      <div class="modal-body">
        <span class="chip type">${T.icon} ${T.label}</span> <time datetime="${esc(i.date)}">${esc(fmtDate(i.date))}</time>
        <h3>${esc(i.title)}</h3>
        ${i.sub ? `<p class="sub">${esc(i.sub)}</p>` : ""}
        <p>${esc(i.text)}</p>
        ${links.length ? `<p class="in-tracks">${links.map(t => `<a class="chip" href="${trackUrl(t.id)}">${esc(t.name)} ←</a>`).join(" ")}</p>` : ""}
        ${pressList(i.press)}
      </div></div>`;
    dlg.showModal();
    history.replaceState(null, "", "#n-" + i.id);
  };
  document.addEventListener("click", e => { const b = e.target.closest(".item-open"); if (b) openItem(b.closest(".item").dataset.id); });
  window.addEventListener("load", () => { if (location.hash.startsWith("#n-")) openItem(location.hash.slice(3)); });

  /* شريط التنقل */
  const nav = (links, home) => `<nav class="topnav" aria-label="التنقل الرئيسي"><div class="wrap">
      <a class="brand" href="${home ? "#top" : "index.html"}">${esc(D.name)}</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="navlinks">☰<span class="sr">القائمة</span></button>
      <ul id="navlinks">${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
    </div></nav>`;
  const mountNav = (links, home) => {
    document.body.insertAdjacentHTML("afterbegin", nav(links, home));
    const btn = $(".menu-btn"), ul = $("#navlinks");
    btn.addEventListener("click", () => { const o = ul.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
    ul.addEventListener("click", e => { if (e.target.tagName === "A") { ul.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
  };
  const footer = () => {
    $("#year").textContent = new Date().getFullYear();
    $("#footName").textContent = D.name;
    $("#aiNote").textContent = D.aiNote || "";
  };
  const plural = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? `${n} ${few}` : `${n} ${many}`;

  return { D, $, esc, ph, PREVIEW, fmtDate, TYPES, items, track, itemsOf, trackUrl, logo, card, pressList, openItem, mountNav, footer, plural };
})();
