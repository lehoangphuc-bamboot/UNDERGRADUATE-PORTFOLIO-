/* =========================================================================
   app.js — hiển thị nội dung từ content.js, chuyển ngôn ngữ, menu,
   trình xem ảnh, hộp chi tiết dự án.
   ========================================================================= */
(function () {
  "use strict";

  var C = window.CONTENT;
  var lang = "vi";
  try { lang = localStorage.getItem("lang") || "vi"; } catch (e) { /* ignore */ }
  if (lang !== "en") lang = "vi";

  /* ---------- Chữ cố định của giao diện ---------- */
  var UI = {
    vi: {
      skip: "Bỏ qua đến nội dung chính",
      "nav.about": "Giới thiệu", "nav.projects": "Dự án", "nav.awards": "Giải thưởng", "nav.skills": "Kĩ năng",
      "nav.education": "Học vấn", "nav.experience": "Kinh nghiệm", "nav.testimonials": "Đánh giá",
      "nav.activities": "Hoạt động", "nav.contact": "Liên hệ",
      "hero.hello": "Xin chào, tôi là", "hero.cta1": "Xem dự án nổi bật", "hero.cta2": "Liên hệ với tôi",
      "hero.badge1": "Giải Nhất KNNN 2024", "hero.badge2": "Bài báo khoa học năm 3",
      "about.kicker": "Về tôi", "about.title": "Từ cây dược liệu đến giải pháp cho sức khỏe cộng đồng",
      "projects.kicker": "Dự án nổi bật", "projects.title": "Nghiên cứu khoa học & Khởi nghiệp",
      "projects.lead": "Mỗi dự án đều bắt đầu từ một vấn đề thật trong nông nghiệp và kết thúc bằng số liệu, sản phẩm hoặc giải thưởng cụ thể.",
      "projects.all": "Tất cả", "projects.research": "Nghiên cứu khoa học", "projects.startup": "Khởi nghiệp",
      "awards.kicker": "Giải thưởng & Vinh danh", "awards.title": "Ghi nhận qua từng năm", "awards.moments": "Khoảnh khắc vinh danh",
      "skills.kicker": "Kĩ năng", "skills.title": "Chuyên môn vững, kĩ năng mềm đa dạng",
      "skills.expertise": "Chuyên môn — Kĩ sư cây trồng", "skills.tools": "Công cụ",
      "edu.kicker": "Học vấn", "edu.title": "Học vấn, học bổng & chứng chỉ",
      "edu.scholarships": "Học bổng doanh nghiệp & trong trường", "edu.certificates": "Chứng chỉ",
      "exp.kicker": "Kinh nghiệm", "exp.title": "Làm việc & hoạt động ngoại khóa", "exp.work": "Kinh nghiệm làm việc", "exp.extra": "Ngoại khóa",
      "testi.kicker": "Đánh giá", "testi.title": "Mọi người nói gì về tôi",
      "act.kicker": "Hoạt động khác", "act.title": "Thiện nguyện & cộng đồng",
      "contact.kicker": "Liên hệ", "contact.title": "Cùng tạo ra giá trị từ nông nghiệp",
      "contact.lead": "Tôi luôn sẵn sàng cho các cơ hội nghiên cứu, thực tập và hợp tác phát triển sản phẩm từ cây dược liệu.",
      "footer.top": "Lên đầu trang ↑",
      philosophy: "Triết lí sống", motto: "Châm ngôn",
      research: "Nghiên cứu khoa học", startup: "Khởi nghiệp", details: "Xem chi tiết",
      role: "Vai trò", objective: "Mục tiêu", process: "Quy trình thực hiện", result: "Kết quả", gallery: "Hình ảnh & minh chứng", links: "Tài liệu",
      evidence: "Xem minh chứng", photos: "ảnh", close: "Đóng", readMore: "Xem thêm", readLess: "Thu gọn",
      school: "Trường", gpaLabel: "GPA / 4.0", gpaProof: "Bảng điểm", email: "Email", phone: "Điện thoại", linkedin: "LinkedIn",
    },
    en: {
      skip: "Skip to main content",
      "nav.about": "About", "nav.projects": "Projects", "nav.awards": "Awards", "nav.skills": "Skills",
      "nav.education": "Education", "nav.experience": "Experience", "nav.testimonials": "Feedback",
      "nav.activities": "Activities", "nav.contact": "Contact",
      "hero.hello": "Hello, I'm", "hero.cta1": "See featured projects", "hero.cta2": "Get in touch",
      "hero.badge1": "1st Prize Agri Start-up 2024", "hero.badge2": "Published in 3rd year",
      "about.kicker": "About me", "about.title": "From medicinal plants to solutions for community health",
      "projects.kicker": "Featured projects", "projects.title": "Research & Start-ups",
      "projects.lead": "Every project starts from a real agricultural problem and ends with concrete data, a product or an award.",
      "projects.all": "All", "projects.research": "Research", "projects.startup": "Start-ups",
      "awards.kicker": "Awards & Honors", "awards.title": "Recognition over the years", "awards.moments": "Honoring moments",
      "skills.kicker": "Skills", "skills.title": "Solid expertise, versatile soft skills",
      "skills.expertise": "Expertise — Crop engineer", "skills.tools": "Tools",
      "edu.kicker": "Education", "edu.title": "Education, scholarships & certificates",
      "edu.scholarships": "Corporate & university scholarships", "edu.certificates": "Certificates",
      "exp.kicker": "Experience", "exp.title": "Work & extracurricular", "exp.work": "Work experience", "exp.extra": "Extracurricular",
      "testi.kicker": "Feedback", "testi.title": "What people say",
      "act.kicker": "Other activities", "act.title": "Volunteering & community",
      "contact.kicker": "Contact", "contact.title": "Let's create value from agriculture",
      "contact.lead": "I'm open to research, internship and product-development opportunities in medicinal plants.",
      "footer.top": "Back to top ↑",
      philosophy: "Philosophy", motto: "Motto",
      research: "Research", startup: "Start-up", details: "View details",
      role: "Role", objective: "Objective", process: "Process", result: "Result", gallery: "Photos & evidence", links: "Documents",
      evidence: "View evidence", photos: "photos", close: "Close", readMore: "Read more", readLess: "Show less",
      school: "University", gpaLabel: "GPA / 4.0", gpaProof: "Transcript", email: "Email", phone: "Phone", linkedin: "LinkedIn",
    },
  };

  /* ---------- Tiện ích ---------- */
  function t(v) { if (v == null) return ""; if (typeof v === "string") return v; return v[lang] || v.vi || ""; }
  function ui(k) { return UI[lang][k] || UI.vi[k] || k; }
  function thumb(slug) { return "images/thumb/" + slug + ".webp"; }
  function full(slug) { return "images/full/" + slug + ".webp"; }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function image(slug, alt, cls) {
    var i = el("img", cls);
    i.src = thumb(slug); i.alt = alt || ""; i.loading = "lazy"; i.decoding = "async";
    return i;
  }
  function linkBtn(l) {
    var a = el("a", "link-btn", t(l));
    a.href = l.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  }
  function evidenceBtn(images, label) {
    var b = el("button", "evidence-btn", "📷 " + (label || ui("evidence")) + " (" + images.length + ")");
    b.type = "button";
    b.addEventListener("click", function () { openLightbox(images, 0); });
    return b;
  }
  function thumbBtn(images, idx) {
    var im = images[idx];
    var b = el("button", "thumb"); b.type = "button";
    b.setAttribute("aria-label", t(im.caption));
    b.appendChild(image(im.slug, t(im.caption)));
    if (t(im.caption)) b.appendChild(el("span", "thumb-cap", t(im.caption)));
    b.addEventListener("click", function () { openLightbox(images, idx); });
    return b;
  }
  function thumbGrid(container, images) {
    container.innerHTML = "";
    images.forEach(function (_, i) { container.appendChild(thumbBtn(images, i)); });
  }

  /* ---------- Hero & About ---------- */
  function renderHero() {
    var p = C.profile;
    $("hero-eyebrow").textContent = t(p.eyebrow);
    $("hero-name").textContent = p.name;
    $("hero-headline").textContent = t(p.headline);
    var portrait = $("hero-portrait");
    if (!portrait.src) portrait.src = full(p.portrait);
    var m = $("hero-mottos"); m.innerHTML = "";
    [[ui("philosophy"), p.philosophy], [ui("motto"), p.motto]].forEach(function (pair) {
      var d = el("span", "motto-pill");
      d.appendChild(el("small", null, pair[0]));
      d.appendChild(el("b", null, t(pair[1])));
      m.appendChild(d);
    });
    var s = $("hero-stats"); s.innerHTML = "";
    p.stats.forEach(function (st) {
      var li = el("li");
      li.appendChild(el("b", null, st.value));
      li.appendChild(el("span", null, t(st.label)));
      s.appendChild(li);
    });
    var ap = $("about-photo");
    if (!ap.src) { ap.src = full(p.aboutPhoto); }
    ap.alt = p.name;
    $("about-story").textContent = t(p.story);
    var v = $("about-values"); v.innerHTML = "";
    [[ui("philosophy"), p.philosophy], [ui("motto"), p.motto]].forEach(function (pair) {
      var d = el("div", "value-card");
      d.appendChild(el("small", null, pair[0]));
      d.appendChild(el("b", null, t(pair[1])));
      v.appendChild(d);
    });
  }

  /* ---------- Dự án ---------- */
  var currentFilter = "all";
  function renderProjects() {
    var g = $("project-grid"); g.innerHTML = "";
    C.projects.forEach(function (p, idx) {
      var card = el("button", "project-card reveal in"); card.type = "button";
      card.dataset.group = p.group;
      card.hidden = currentFilter !== "all" && currentFilter !== p.group;
      var cover = el("div", "project-cover");
      cover.appendChild(image(p.cover, t(p.name)));
      cover.appendChild(el("span", "project-tag" + (p.group === "startup" ? " project-tag--startup" : ""), (p.group === "startup" ? "🚀 " : "🔬 ") + ui(p.group)));
      card.appendChild(cover);
      var body = el("div", "project-body");
      body.appendChild(el("h3", "project-name", t(p.name).split(" (")[0]));
      body.appendChild(el("p", "project-sub", t(p.subtitle)));
      if (p.awards && p.awards.length) body.appendChild(el("span", "award-chip", "🏆 " + t(p.awards[0])));
      var mr = el("div", "metric-row");
      p.metrics.slice(0, 3).forEach(function (mt) {
        var d = el("div", "metric");
        d.appendChild(el("b", null, t(mt.value)));
        d.appendChild(el("span", null, t(mt.label)));
        mr.appendChild(d);
      });
      body.appendChild(mr);
      body.appendChild(el("span", "project-more", ui("details")));
      card.appendChild(body);
      card.addEventListener("click", function () { openProject(idx); });
      g.appendChild(card);
    });
  }
  function initFilter() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll("#project-filter button"));
    tabs.forEach(function (b) {
      b.addEventListener("click", function () {
        currentFilter = b.dataset.filter;
        tabs.forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
        document.querySelectorAll(".project-card").forEach(function (c) {
          c.hidden = currentFilter !== "all" && currentFilter !== c.dataset.group;
        });
      });
    });
  }

  var modal = $("project-modal");
  var modalIndex = -1;
  function openProject(idx) {
    modalIndex = idx;
    var p = C.projects[idx];
    var body = $("modal-body"); body.innerHTML = "";

    var hero = el("div", "modal-hero");
    hero.appendChild(image(p.cover, t(p.name)));
    hero.querySelector("img").src = full(p.cover);
    var ht = el("div", "modal-hero-text");
    var h = el("h2", null, t(p.name)); h.id = "modal-title";
    ht.appendChild(h); ht.appendChild(el("p", null, t(p.subtitle)));
    hero.appendChild(ht);
    var close = el("button", "modal-close", "✕"); close.type = "button";
    close.setAttribute("aria-label", ui("close"));
    close.addEventListener("click", closeProject);
    hero.appendChild(close);
    body.appendChild(hero);

    var c = el("div", "modal-content");
    var meta = el("div", "modal-meta");
    meta.appendChild(el("span", "role-chip", "👤 " + t(p.role)));
    (p.awards || []).forEach(function (a) { meta.appendChild(el("span", "award-chip", "🏆 " + t(a))); });
    c.appendChild(meta);

    var mr = el("div", "metric-row");
    p.metrics.forEach(function (mt) {
      var d = el("div", "metric"); d.appendChild(el("b", null, t(mt.value))); d.appendChild(el("span", null, t(mt.label))); mr.appendChild(d);
    });
    c.appendChild(mr);

    function block(title, node) { var s = el("section"); s.appendChild(el("h3", null, title)); s.appendChild(node); c.appendChild(s); return s; }
    if (p.objective) block(ui("objective"), el("p", null, t(p.objective)));
    if (p.intro || (p.steps && p.steps.length)) {
      var wrap = el("div");
      if (p.intro) wrap.appendChild(el("p", "steps-intro", t(p.intro)));
      if (p.steps && p.steps.length) {
        var ol = el("ol", "steps");
        p.steps.forEach(function (st) { ol.appendChild(el("li", null, t(st))); });
        wrap.appendChild(ol);
      }
      block(ui("process"), wrap);
    }
    if (p.result) { var rb = el("div", "result-box"); rb.appendChild(el("p", null, t(p.result))); block(ui("result"), rb); }
    if (p.images && p.images.length) { var tg = el("div", "thumb-grid"); thumbGrid(tg, p.images); block(ui("gallery"), tg); }
    if (p.links && p.links.length) { var lr = el("div", "link-row"); p.links.forEach(function (l) { lr.appendChild(linkBtn(l)); }); block(ui("links"), lr); }
    body.appendChild(c);

    if (!modal.open) {
      if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
      document.body.classList.add("no-scroll");
    }
    body.scrollTop = 0;
    close.focus({ preventScroll: true });
  }
  function closeProject() {
    if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open");
  }
  modal.addEventListener("close", function () { modalIndex = -1; document.body.classList.remove("no-scroll"); });
  modal.addEventListener("click", function (e) { if (e.target === modal) closeProject(); });

  /* ---------- Giải thưởng ---------- */
  function renderAwards() {
    var wrap = $("award-list"); wrap.innerHTML = "";
    var years = [];
    C.awards.forEach(function (a) { if (years.indexOf(a.year) === -1) years.push(a.year); });
    var allImages = C.awards.map(function (a) { return a.image; });
    years.forEach(function (y) {
      var row = el("div", "award-year reveal");
      row.appendChild(el("div", "award-year-label", y));
      var grid = el("div", "award-grid");
      C.awards.forEach(function (a, i) {
        if (a.year !== y) return;
        var b = el("button", "award-card"); b.type = "button";
        b.appendChild(image(a.image.slug, t(a.title)));
        var txt = el("div");
        var tv = a.title.vi;
        var medal = /Nhất/.test(tv) ? "🥇 " : /Nhì/.test(tv) ? "🥈 " : /Giải Ba/.test(tv) ? "🥉 " : "🏅 ";
        txt.appendChild(el("b", null, medal + t(a.title)));
        txt.appendChild(el("span", null, t(a.project)));
        b.appendChild(txt);
        b.addEventListener("click", function () { openLightbox(allImages, i); });
        grid.appendChild(b);
      });
      row.appendChild(grid);
      wrap.appendChild(row);
    });
    var strip = $("honor-strip"); thumbGrid(strip, C.honorPhotos);
  }

  /* ---------- Kĩ năng ---------- */
  function renderSkills() {
    var s = C.skills;
    var ex = $("skill-expertise"); ex.innerHTML = "";
    s.expertise.forEach(function (x) { ex.appendChild(el("li", null, t(x))); });
    var tl = $("skill-tools"); tl.innerHTML = "";
    s.tools.forEach(function (x) {
      var li = el("li"); li.appendChild(image(x.slug, x.name)); li.appendChild(el("span", null, x.name)); tl.appendChild(li);
    });
    var sg = $("skill-soft"); sg.innerHTML = "";
    s.soft.forEach(function (x) {
      var card = el("div", "soft-card reveal in");
      card.appendChild(el("div", "soft-icon", x.icon));
      card.appendChild(el("h4", null, t(x)));
      if (x.desc) card.appendChild(el("p", null, t(x.desc)));
      var act = el("div", "soft-actions");
      if (x.images && x.images.length) act.appendChild(evidenceBtn(x.images));
      (x.links || []).forEach(function (l) { act.appendChild(linkBtn(l)); });
      card.appendChild(act);
      sg.appendChild(card);
    });
  }

  /* ---------- Học vấn ---------- */
  function renderEducation() {
    var e = C.education;
    var m = $("edu-main"); m.innerHTML = "";
    m.appendChild(el("div", "edu-school", t(e.school)));
    m.appendChild(el("div", "edu-major", t(e.major)));
    var g = el("div", "gpa"); g.appendChild(el("b", null, e.gpa)); g.appendChild(el("span", null, ui("gpaLabel"))); m.appendChild(g);
    var bar = el("div", "gpa-bar"); var fill = el("i"); fill.style.width = (parseFloat(e.gpa) / 4 * 100) + "%"; bar.appendChild(fill); m.appendChild(bar);
    m.appendChild(linkBtn({ vi: ui("gpaProof"), en: ui("gpaProof"), url: e.gpaLink }));
    thumbGrid($("edu-scholarships"), e.scholarships);
    thumbGrid($("edu-certificates"), e.certificates);
  }

  /* ---------- Kinh nghiệm ---------- */
  function renderTimeline(id, items) {
    var ol = $(id); ol.innerHTML = "";
    items.forEach(function (x) {
      var li = el("li", "tl-item");
      li.appendChild(el("span", "tl-year", x.year));
      li.appendChild(el("div", "tl-org", t(x.org)));
      if (x.role) li.appendChild(el("div", "tl-role", t(x.role)));
      var act = el("div", "tl-actions");
      if (x.images && x.images.length) act.appendChild(evidenceBtn(x.images));
      if (x.link) act.appendChild(linkBtn(x.link));
      if (act.childNodes.length) li.appendChild(act);
      ol.appendChild(li);
    });
  }
  function renderExperience() {
    renderTimeline("exp-work", C.experience.work);
    renderTimeline("exp-extra", C.experience.extra);
    $("exp-note").textContent = "ℹ️ " + t(C.experience.workNote);
  }

  /* ---------- Đánh giá ---------- */
  function renderTestimonials() {
    var g = $("testi-grid"); g.innerHTML = "";
    C.testimonials.forEach(function (x, i) {
      var card = el("article", "testi-card" + (i === 0 ? " testi-card--featured" : ""));
      card.appendChild(el("span", "testi-group", t(x.group)));
      var p = el("p", "testi-text", t(x.content));
      card.appendChild(p);
      if (t(x.content).length > 320) {
        p.classList.add("clamped");
        var more = el("button", "testi-more", ui("readMore") + " ↓"); more.type = "button";
        more.addEventListener("click", function () {
          var c = p.classList.toggle("clamped");
          more.textContent = c ? ui("readMore") + " ↓" : ui("readLess") + " ↑";
        });
        card.appendChild(more);
      }
      var foot = el("div", "testi-foot");
      if (x.verify) foot.appendChild(el("span", "testi-verify", "☎ " + t(x.verify)));
      if (x.link) foot.appendChild(linkBtn(x.link));
      if (x.images && x.images.length) foot.appendChild(evidenceBtn(x.images));
      if (foot.childNodes.length) card.appendChild(foot);
      var au = el("div", "testi-author");
      var name = t(x.author);
      var initials = name.replace(/^(ThS|MSc\.)\s*/, "").split(" ").pop().charAt(0);
      au.appendChild(el("span", "avatar", initials));
      var who = el("div"); who.appendChild(el("b", null, name)); who.appendChild(el("small", null, t(x.role)));
      au.appendChild(who);
      card.appendChild(au);
      g.appendChild(card);
    });
  }

  /* ---------- Hoạt động ---------- */
  function renderActivities() {
    var g = $("activity-grid"); g.innerHTML = "";
    C.activities.forEach(function (x) {
      var b = el("button", "activity-card reveal in"); b.type = "button";
      b.appendChild(image(x.cover, t(x)));
      var info = el("div", "activity-info");
      info.appendChild(el("b", null, t(x)));
      info.appendChild(el("span", null, "📷 " + x.images.length + " " + (lang === "en" && x.images.length === 1 ? "photo" : ui("photos"))));
      b.appendChild(info);
      b.addEventListener("click", function () { openLightbox(x.images, 0); });
      g.appendChild(b);
    });
    var l = $("activity-links"); l.innerHTML = "";
    C.activityLinks.forEach(function (x) { l.appendChild(linkBtn(x)); });
  }

  /* ---------- Liên hệ ---------- */
  function contactItem(icon, label, value, href, external) {
    var a = el("a", "contact-item"); a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    var ic = el("span", "contact-icon", icon); ic.setAttribute("aria-hidden", "true");
    a.appendChild(ic);
    var d = el("div"); d.appendChild(el("small", null, label)); d.appendChild(el("b", null, value));
    a.appendChild(d);
    return a;
  }
  function renderContact() {
    var c = C.contact; var l = $("contact-list"); l.innerHTML = "";
    c.emails.forEach(function (m) { l.appendChild(contactItem("✉", ui("email"), m, "mailto:" + m)); });
    l.appendChild(contactItem("☎", ui("phone"), c.phoneDisplay || c.phone, "tel:" + c.phone));
    l.appendChild(contactItem("in", ui("linkedin"), "Lê Hoàng Phúc", c.linkedin, true));
  }

  /* ---------- Trình xem ảnh ---------- */
  var lb = $("lightbox"), lbImg = $("lb-img"), lbCap = $("lb-caption"), lbCount = $("lb-count");
  var lbList = [], lbIdx = 0, lbLastFocus = null;
  function showLb() {
    var im = lbList[lbIdx];
    lbImg.src = full(im.slug); lbImg.alt = t(im.caption);
    lbCap.textContent = t(im.caption);
    lbCount.textContent = (lbIdx + 1) + " / " + lbList.length;
    lb.classList.toggle("single", lbList.length < 2);
    // tải trước ảnh kế tiếp
    if (lbList.length > 1) { var n = new Image(); n.src = full(lbList[(lbIdx + 1) % lbList.length].slug); }
  }
  function openLightbox(list, idx) {
    lbList = list; lbIdx = idx || 0; lbLastFocus = document.activeElement;
    showLb(); lb.hidden = false; document.body.classList.add("no-scroll");
    lb.querySelector(".lb-close").focus();
  }
  function closeLightbox() {
    lb.hidden = true; lbImg.removeAttribute("src");
    if (!modal.open) document.body.classList.remove("no-scroll");
    if (lbLastFocus) lbLastFocus.focus({ preventScroll: true });
  }
  function stepLb(d) { if (lbList.length < 2) return; lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); }
  lb.addEventListener("click", function (e) {
    var a = e.target.closest("[data-lb]");
    if (a) { var k = a.dataset.lb; if (k === "close") closeLightbox(); else stepLb(k === "next" ? 1 : -1); return; }
    if (e.target === lb || e.target.classList.contains("lb-figure")) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeLightbox(); }
    else if (e.key === "ArrowRight") stepLb(1);
    else if (e.key === "ArrowLeft") stepLb(-1);
  }, true);
  var tx = null, ty = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) stepLb(dx < 0 ? 1 : -1);
    else if (dy > 90) closeLightbox();
    tx = ty = null;
  }, { passive: true });

  /* ---------- Ngôn ngữ ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = ui(n.getAttribute("data-i18n")); });
    document.querySelectorAll(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  }
  function renderAll() {
    applyStatic();
    renderHero(); renderProjects(); renderAwards(); renderSkills(); renderEducation();
    renderExperience(); renderTestimonials(); renderActivities(); renderContact();
    observeReveal();
    if (modal.open && modalIndex > -1) openProject(modalIndex);
  }
  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
      renderAll();
    });
  });

  /* ---------- Header, menu, mục đang xem ---------- */
  var header = document.querySelector(".site-header");
  var nav = $("nav"), toggle = document.querySelector(".menu-toggle");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function setMenu(open) { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Hiệu ứng xuất hiện ---------- */
  var revealObs = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }) : null;
  function observeReveal() {
    document.querySelectorAll(".reveal:not(.in)").forEach(function (n) { if (revealObs) revealObs.observe(n); else n.classList.add("in"); });
  }

  $("year").textContent = new Date().getFullYear();
  renderAll();
})();
