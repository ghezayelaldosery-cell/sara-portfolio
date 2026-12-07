/* أعمال سارة — بناء الصفحة من data.js */
(function () {
  const D = window.PORTFOLIO, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // إطارات التذكير تظهر فقط عند فتح الملفات على الجهاز، لا بعد النشر
  const PREVIEW = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]preview/.test(location.search);
  const ph = t => PREVIEW ? `<span class="ph">${t}</span>` : "";

  /* رسومات المشاريع (SVG أصلية) */
  const ART = {
    dhow: `<svg viewBox="0 0 300 200" role="img" aria-label="رسم توضيحي لمحمل شراعي"><path d="M60 64 L210 16 Q196 74 170 120 Q110 108 60 64 Z" fill="#F6EEDC" stroke="#E4D5B5" stroke-width="2"/><line x1="150" y1="128" x2="140" y2="26" stroke="#5E3A1A" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="64" x2="210" y2="16" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/><path d="M226 98 L262 92 L254 130 L222 130 Z" fill="#B07A45" stroke="#5E3A1A" stroke-width="2"/><path d="M90 160 L250 160 L262 150 L262 96 L246 96 L238 124 C190 132 130 134 72 126 Q60 114 44 92 Q52 120 64 142 Q72 156 90 160 Z" fill="#8B5A2B" stroke="#5E3A1A" stroke-width="2"/><path d="M0 156 q20 -7 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0 Z" fill="#1B6E86"/><path d="M0 166 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0 Z" fill="#0E4D64"/></svg>`,
    map: `<svg viewBox="0 0 300 200" role="img" aria-label="رسم توضيحي لدوائر تمثل سكان البلديات"><path d="M150 14 Q168 18 176 36 Q186 52 182 76 Q190 96 186 118 Q190 140 176 162 Q160 186 140 186 Q118 184 114 162 Q104 140 110 118 Q104 96 112 76 Q116 46 132 26 Q140 14 150 14 Z" fill="#F6EEDF" stroke="#C9B48F" stroke-width="2" stroke-dasharray="5 3"/><g fill="#1F7A80" fill-opacity=".85" stroke="#fff" stroke-width="2"><circle cx="172" cy="118" r="26"/><circle cx="134" cy="138" r="22"/><circle cx="162" cy="160" r="12"/><circle cx="122" cy="98" r="9"/><circle cx="154" cy="92" r="9"/><circle cx="160" cy="62" r="8"/><circle cx="170" cy="82" r="7"/><circle cx="146" cy="32" r="3.5"/></g><g fill="#8A1538"><rect x="214" y="120" width="14" height="50" rx="3"/><rect x="234" y="96" width="14" height="74" rx="3"/><rect x="254" y="140" width="14" height="30" rx="3"/></g></svg>`
  };

  /* الرأس */
  document.title = `${D.name} | أعمالي`;
  $("#name").textContent = D.name; $("#footName").textContent = D.name;
  $("#nameEn").textContent = D.nameEn || "";
  $("#title").textContent = D.title;
  $("#bio").innerHTML = D.bio ? esc(D.bio) : ph("اكتبي نبذة قصيرة في data.js (bio)");
  $("#avatar").innerHTML = D.photo ? `<img src="${esc(D.photo)}" alt="">` : esc(D.name.trim().charAt(0));
  if (D.photo) { $("#avatar").removeAttribute("aria-hidden"); $("#avatar img").alt = "صورة " + D.name; }
  $("#igBtn").href = D.links.instagram;
  $("#year").textContent = new Date().getFullYear();
  $("#aiNote").textContent = D.aiNote || "";

  /* المشاريع */
  $("#projectList").innerHTML = D.projects.map(p => `
    <article class="project${p.video ? " has-video" : ""}">
      <div class="art ${p.art}">${p.video
        ? `<video controls muted preload="metadata" playsinline poster="${esc(p.poster || "")}" aria-label="فيديو: ${esc(p.title)}"><source src="${esc(p.video)}" type="video/mp4">متصفحك لا يدعم تشغيل الفيديو.</video>`
        : (ART[p.art] || "")}</div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
        <p style="margin:.4rem 0 0">${esc(p.text)}</p>
        ${p.credits ? `<p class="credits">${esc(p.credits)}</p>` : ""}
        ${p.note ? `<p class="credits">🔇 ${esc(p.note)}</p>` : ""}
        <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.url ? `<a class="btn btn-teal" href="${esc(p.url)}" target="_blank" rel="noopener">جرّب الموقع ←</a>` : ph("ضعي رابط الموقع في data.js ليظهر زر «جرّب الموقع»")}
      </div>
    </article>`).join("");

  /* الأدوار */
  $("#roleList").innerHTML = D.roles.map(r => `<li>${r.logo ? `<img class="org-logo" src="${esc(r.logo)}" alt="شعار ${esc(r.org)}" loading="lazy">` : `<span class="org-logo org-initial" aria-hidden="true">${esc(r.org.trim().charAt(0))}</span>`}<div><span class="r">${esc(r.role)}</span><span class="o">${esc(r.org)}</span>${r.handle ? `<a href="https://www.instagram.com/${esc(r.handle)}/" target="_blank" rel="noopener">@${esc(r.handle)}</a>` : ""}</div></li>`).join("");

  /* الإنجازات */
  const MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const fmtDate = d => { if (!d) return ""; const [y, m] = String(d).split("-"); return m ? `${MONTHS[+m - 1]} ${y}` : y; };
  const groups = [["award", "جوائز وتكريمات", "🏆"], ["activity", "مشاركات وظهور إعلامي", "✦"]];
  const achs = (D.achievements || []).slice().sort((x, y) => String(y.date).localeCompare(String(x.date)));
  if (achs.length) {
    $("#achList").outerHTML = groups.map(([t, label, ic]) => {
      const items = achs.filter(a => (a.type || "award") === t); if (!items.length) return "";
      return `<div class="ach-group ach-${t}"><h3><span aria-hidden="true">${ic}</span> ${label} <small>(${items.length})</small></h3>
        <ol class="timeline">${items.map(a => `<li>
          <time datetime="${esc(a.date || "")}">${esc(fmtDate(a.date))}</time>
          <b>${esc(a.title)}</b>
          ${a.org ? `<span class="org">${esc(a.org)}</span>` : ""}
          ${a.detail ? `<p>${esc(a.detail)}</p>` : ""}
          ${a.url ? `<a class="post-link" href="${esc(a.url)}" target="_blank" rel="noopener">عرض المنشور ↗</a>` : ""}
        </li>`).join("")}</ol></div>`;
    }).join("");
  } else if (PREVIEW) {
    $("#achList").outerHTML = `<p>${ph("أضيفي الإنجازات في data.js (achievements)")}</p>`;
  } else {
    $("#achievements").hidden = true;
  }

  /* التواصل */
  $("#contactList").innerHTML = `<a class="btn btn-primary" href="${esc(D.links.instagram)}" target="_blank" rel="noopener">انستقرام @saraaldosari.qa</a>` +
    (D.links.email ? `<a class="btn btn-teal" href="mailto:${esc(D.links.email)}">البريد الإلكتروني</a>` : "");
})();
