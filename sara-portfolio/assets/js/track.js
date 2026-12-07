/* صفحة مسار / جهة */
(function () {
  const { D, $, esc, ph, itemsOf, track, trackUrl, logo, card, mountNav, footer, fmtDate } = window.UI;
  const id = new URLSearchParams(location.search).get("id");
  const t = track(id) || D.tracks[0];
  mountNav([["index.html", "الرئيسية"], ["#t-stats", "بالأرقام"], ["#t-news", "المشاركات"], ["index.html#tracks", "كل المسارات"]], false);

  document.title = `${t.name} | ${D.name}`;
  document.documentElement.style.setProperty("--c", t.color || "#1F7A80");
  const list = itemsOf(t.id);
  const projects = D.projects.filter(p => p.track === t.id);

  /* الرأس */
  $("#tHead").innerHTML = `${logo(t, "org-logo xl")}
    <p class="t-role">${esc(t.kind === "path" ? "مسار" : t.role)}</p>
    <h1>${esc(t.name)}</h1>
    ${t.nameEn ? `<p class="name-en" lang="en" dir="ltr">${esc(t.nameEn)}</p>` : ""}
    ${t.about ? `<p class="t-about">${esc(t.about)}</p>` : ph("اكتبي تعريفًا بالجهة في data.js (about)")}`;

  /* الإحصائيات: محسوبة تلقائيًا + يدوية */
  const dates = list.map(i => i.date).filter(Boolean).sort();
  const years = dates.length ? new Set(dates.map(d => d.slice(0, 4))).size : 0;
  const press = list.reduce((n, i) => n + (i.press || []).length, 0);
  const auto = [
    [list.length + projects.length, t.kind === "path" ? "محطة" : "مشاركة"],
    dates.length ? [fmtDate(dates[0]), "أول مشاركة"] : null,
    years ? [years, years === 1 ? "سنة نشاط" : "سنوات نشاط"] : null,
    list.filter(i => i.type === "award").length ? [list.filter(i => i.type === "award").length, "جوائز"] : null,
    (t.partners || []).length ? [t.partners.length, "شركاء"] : null,
    press ? [press, "تغطيات إعلامية"] : null
  ].filter(Boolean);
  const manual = (t.stats || []).filter(s => s.value).map(s => [s.value, s.label]);
  $("#statList").innerHTML = [...manual, ...auto].map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join("")
    + (PREVIEW_HINT());
  function PREVIEW_HINT() { return window.UI.PREVIEW && !(t.stats || []).length ? `<li class="phli">${ph("أضيفي أرقامًا يدوية في data.js (stats) مثل: عدد الورش، المستفيدين، ساعات التطوع")}</li>` : ""; }

  /* الأهداف والشركاء */
  let extra = "";
  if ((t.goals || []).length) extra += `<div class="panel"><h3>🎯 الأهداف</h3><ol class="goals">${t.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ol></div>`;
  if ((t.partners || []).length) extra += `<div class="panel"><h3>🤝 الشركاء والداعمون</h3><ul class="partners">${t.partners.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`;
  if (extra) $("#tExtra").innerHTML = extra; else $("#tExtraSec").hidden = true;

  /* المسيرة (من الأقدم للأحدث) */
  const asc = list.slice().reverse();
  if (asc.length > 1) {
    $("#journey").innerHTML = asc.map(i => `<li${i.milestone ? ` class="ms"` : ""}><time datetime="${esc(i.date)}">${esc(fmtDate(i.date))}</time>
      <button type="button" class="jbtn" data-id="${esc(i.id)}">${i.milestone ? `<em>${esc(i.milestone)}</em> ` : ""}${esc(i.title)}</button></li>`).join("");
    $("#journey").addEventListener("click", e => { const b = e.target.closest(".jbtn"); if (b) window.UI.openItem(b.dataset.id); });
  } else $("#journeySec").hidden = true;

  /* المشاركات */
  const projHtml = projects.map(p => `<article class="item item-project"><div class="item-open as-div">
      <div class="item-media">${p.poster ? `<img src="${esc(p.poster)}" alt="" loading="lazy">` : `<span class="item-icon">🎬</span>`}<span class="chip type">🎬 مشروع</span></div>
      <div class="item-body"><h3>${esc(p.title)}</h3><p class="sub">${esc(p.tagline)}</p><a class="chip" href="index.html#projects">عرض المشروع ←</a></div></div></article>`).join("");
  $("#tList").innerHTML = projHtml + list.map(i => card(i)).join("")
    || `<p class="empty">${ph("اربطي أخبارًا بهذه الصفحة بإضافة \"" + esc(t.id) + "\" في tracks داخل items") || "تُضاف المشاركات قريبًا."}</p>`;

  /* مسارات أخرى */
  $("#otherList").innerHTML = D.tracks.filter(x => x.id !== t.id).map(x => `<li><a href="${trackUrl(x.id)}">${logo(x, "org-logo sm")}<span>${esc(x.name)}</span></a></li>`).join("");
  footer();
})();
