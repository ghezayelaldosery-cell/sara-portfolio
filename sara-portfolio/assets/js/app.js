/* الصفحة الرئيسية */
(function () {
  const { D, $, esc, ph, items, itemsOf, trackUrl, logo, card, mountNav, footer, plural, fmtDate } = window.UI;

  mountNav([["#highlights", "أبرز الإنجازات"], ["#projects", "مشاريعي"], ["#tracks", "مساراتي"], ["#news", "الأخبار"], ["#press", "في الإعلام"], ["#contact", "تواصل"]], true);

  /* رسومات المشاريع (SVG أصلية) */
  const ART = {
    dhow: `<svg viewBox="0 0 300 200" role="img" aria-label="رسم توضيحي لمحمل شراعي"><path d="M60 64 L210 16 Q196 74 170 120 Q110 108 60 64 Z" fill="#F6EEDC" stroke="#E4D5B5" stroke-width="2"/><line x1="150" y1="128" x2="140" y2="26" stroke="#5E3A1A" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="64" x2="210" y2="16" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/><path d="M226 98 L262 92 L254 130 L222 130 Z" fill="#B07A45" stroke="#5E3A1A" stroke-width="2"/><path d="M90 160 L250 160 L262 150 L262 96 L246 96 L238 124 C190 132 130 134 72 126 Q60 114 44 92 Q52 120 64 142 Q72 156 90 160 Z" fill="#8B5A2B" stroke="#5E3A1A" stroke-width="2"/><path d="M0 156 q20 -7 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0 Z" fill="#1B6E86"/><path d="M0 166 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0 Z" fill="#0E4D64"/></svg>`,
    map: `<svg viewBox="0 0 300 200" role="img" aria-label="رسم توضيحي لدوائر تمثل سكان البلديات"><path d="M150 14 Q168 18 176 36 Q186 52 182 76 Q190 96 186 118 Q190 140 176 162 Q160 186 140 186 Q118 184 114 162 Q104 140 110 118 Q104 96 112 76 Q116 46 132 26 Q140 14 150 14 Z" fill="#F6EEDF" stroke="#C9B48F" stroke-width="2" stroke-dasharray="5 3"/><g fill="#1F7A80" fill-opacity=".85" stroke="#fff" stroke-width="2"><circle cx="172" cy="118" r="26"/><circle cx="134" cy="138" r="22"/><circle cx="162" cy="160" r="12"/><circle cx="122" cy="98" r="9"/><circle cx="154" cy="92" r="9"/><circle cx="160" cy="62" r="8"/><circle cx="170" cy="82" r="7"/><circle cx="146" cy="32" r="3.5"/></g><g fill="#8A1538"><rect x="214" y="120" width="14" height="50" rx="3"/><rect x="234" y="96" width="14" height="74" rx="3"/><rect x="254" y="140" width="14" height="30" rx="3"/></g></svg>`
  };

  /* الواجهة */
  document.title = `${D.name} | أعمالي`;
  $("#name").textContent = D.name;
  $("#nameEn").textContent = D.nameEn || "";
  $("#title").textContent = D.title;
  $("#bio").innerHTML = D.bio ? esc(D.bio) : ph("اكتبي نبذة قصيرة في data.js (bio)");
  $("#avatar").innerHTML = D.photo ? `<img src="${esc(D.photo)}" alt="صورة ${esc(D.name)}">` : esc(D.name.trim().charAt(0));

  const awards = items.filter(i => i.type === "award").length;
  const orgs = D.tracks.filter(t => t.kind === "org").length;
  const press = items.reduce((n, i) => n + (i.press || []).length, 0);
  const stats = [[awards, "جوائز وتكريمات"], [D.projects.length, "مشاريع"], [orgs, "جهات تمثّلها"], [press, "تغطيات إعلامية"]];
  $("#heroStats").innerHTML = stats.map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join("");

  /* أبرز الإنجازات */
  const hi = items.filter(i => i.highlight).slice(0, 4);
  $("#hiList").innerHTML = hi.map(i => card(i, { big: true })).join("");

  /* المشاريع — بطاقات موحّدة */
  $("#projectList").innerHTML = D.projects.map(p => `
    <article class="project">
      <div class="art ${esc(p.art)}">${p.video
        ? `<button class="play" type="button" data-video="${esc(p.video)}" aria-label="تشغيل فيديو: ${esc(p.title)}"><img src="${esc(p.poster || "")}" alt=""><span aria-hidden="true">▶</span></button>`
        : (ART[p.art] || "")}</div>
      <div class="body">
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
        <h3>${esc(p.title)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        <p class="ptext">${esc(p.text)}</p>
        ${p.credits ? `<p class="credits">${esc(p.credits)}</p>` : ""}
        ${p.note ? `<p class="credits">🔇 ${esc(p.note)}</p>` : ""}
        <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.url ? `<a class="btn btn-teal" href="${esc(p.url)}" target="_blank" rel="noopener">جرّب الموقع ←</a>`
          : p.video ? "" : (ph("ضعي رابط الموقع في data.js") || `<span class="soon">قريبًا</span>`)}
      </div>
    </article>`).join("");
  document.addEventListener("click", e => {
    const b = e.target.closest(".play"); if (!b) return;
    b.outerHTML = `<video controls muted autoplay playsinline poster="${esc(b.querySelector("img").getAttribute("src"))}"><source src="${esc(b.dataset.video)}" type="video/mp4"></video>`;
  });

  /* المسارات */
  $("#trackList").innerHTML = D.tracks.map(t => {
    const n = itemsOf(t.id).length + D.projects.filter(p => p.track === t.id).length;
    return `<li class="track${t.featured ? " featured" : ""}" style="--c:${esc(t.color || "#1F7A80")}">
      <a href="${trackUrl(t.id)}">
        ${logo(t)}
        <div><span class="r">${esc(t.role)}</span><span class="o">${esc(t.name)}</span>
        <span class="n">${n ? plural(n, "مشاركة واحدة", "مشاركتان", "مشاركات", "مشاركة") : "صفحة الجهة"} ←</span></div>
      </a></li>`;
  }).join("");

  /* الأخبار + الفلترة */
  const filters = [["all", "الكل"], ["award", "🏆 جوائز"], ["activity", "✦ مشاركات"], ["media", "🎙️ إعلام"], ["volunteer", "🤝 تطوع"]];
  $("#filters").innerHTML = filters.map(([k, l], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`).join("");
  const renderNews = f => {
    const list = f === "all" ? items : items.filter(i => i.type === f || (f === "volunteer" && (i.tracks || []).includes("volunteer")));
    $("#newsList").innerHTML = list.map(i => card(i)).join("");
  };
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $("#filters").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderNews(b.dataset.f);
  });
  renderNews("all");

  /* في الإعلام */
  const pressRows = items.flatMap(i => (i.press || []).map(p => ({ ...p, item: i })));
  if (pressRows.length) {
    $("#pressList").innerHTML = pressRows.map(p => `<li>
      <a class="pr-link" href="${esc(p.url)}" target="_blank" rel="noopener">
        <b>${esc(p.name)}</b><span${p.lang === "en" ? ` dir="ltr" lang="en"` : ""}>${esc(p.title)}</span>
        <small>${p.mention ? "ذكرت سارة بالاسم" : "تغطية الحدث"}${p.lang === "en" ? " · بالإنجليزية" : ""} ↗</small></a>
      <button class="pr-item" type="button" data-id="${esc(p.item.id)}">عن: ${esc(p.item.title)} · ${esc(fmtDate(p.item.date))}</button></li>`).join("");
    $("#pressList").addEventListener("click", e => { const b = e.target.closest(".pr-item"); if (b) window.UI.openItem(b.dataset.id); });
  } else $("#press").hidden = true;

  /* التواصل */
  $("#contactList").innerHTML = `<a class="btn btn-primary" href="${esc(D.links.instagram)}" target="_blank" rel="noopener">انستقرام @saraaldosari.qa</a>` +
    (D.links.email ? `<a class="btn btn-teal" href="mailto:${esc(D.links.email)}">البريد الإلكتروني</a>` : "");
  footer();
})();
