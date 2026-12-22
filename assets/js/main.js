/* Renders the page from window.SITE (see content.js). */
(function () {
  const S = window.SITE;
  const showDraft = !!S.showDraftMarkers;
  const draftTag = (d) => (d && showDraft ? '<span class="draft" title="Placeholder — verify before publishing">verify</span>' : "");
  const $ = (sel) => document.querySelector(sel);

  const ICONS = {
    location: '<path d="M8 0a5.5 5.5 0 0 0-5.5 5.5C2.5 9.6 8 16 8 16s5.5-6.4 5.5-10.5A5.5 5.5 0 0 0 8 0zm0 7.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2z"/>',
    mail: '<path d="M1 3h14v10H1z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.5 3.6 8 8.6l6.5-5" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    github: '<path d="M8 .2a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.4c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.6 7.6 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.8-3.6 4 .3.3.6.8.6 1.5v2.2c0 .2.1.5.6.4A8 8 0 0 0 8 .2z"/>',
    x: '<path fill-rule="evenodd" d="M12.6 1.5h2.3l-5 5.7 5.9 7.8h-4.6l-3.6-4.7-4.1 4.7H1.2l5.3-6.1L.9 1.5h4.7l3.3 4.3 3.7-4.3zm-.8 12.1h1.3L4.7 2.8H3.3l8.5 10.8z"/>',
    scholar: '<path d="M8 1 0 6l8 5 6.4-4v4.5H16V6z"/><path d="M3 9.2V12c0 1.4 2.2 2.6 5 2.6s5-1.2 5-2.6V9.2L8 12.3z"/>',
    linkedin: '<rect x="1" y="1" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 6.5h1.8V12H4zM4.9 3.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM7.2 6.5H9v.8c.3-.5 1-1 2-1 1.6 0 2 1 2 2.4V12h-1.8V9.1c0-.7-.1-1.3-.9-1.3S9 8.4 9 9.1V12H7.2z"/>',
    cv: '<path d="M3 1h7l3 3v11H3z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5 7h6M5 9.5h6M5 12h4" stroke="currentColor" stroke-width="1.2"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  // ---------- sidebar ----------
  const p = S.profile;
  const links = p.links
    .filter((l) => l.url || l.text || (l.draft && showDraft))
    .map((l) => {
      const label = l.url ? `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>` : `<span>${l.text || l.label}</span>`;
      return `<li>${icon(l.icon)}${label}${draftTag(l.draft && !l.url)}</li>`;
    })
    .join("");
  const sidebar = $("#sidebar");
  sidebar.classList.toggle("no-avatar", !p.avatar);
  sidebar.innerHTML = `
    ${p.avatar ? `<img class="avatar" src="${p.avatar}" alt="${p.name}">` : ""}
    <div class="author-name">${p.name}</div>
    <div class="author-affil">${p.affiliation}</div>
    <p class="author-bio">${p.tagline}</p>
    <ul class="author-links">
      ${links}
    </ul>`;

  // ---------- main content ----------
  const sections = [];

  if (showDraft) {
    sections.push(`<div class="draft-banner">Draft mode: items tagged <span class="draft" style="margin:0">verify</span> are placeholders or unconfirmed details. Edit <code>assets/js/content.js</code>, then set <code>showDraftMarkers: false</code>.</div>`);
  }

  sections.push(`
    <section class="section" id="about">
      <h2>Hi there!</h2>
      ${S.about.map((t) => `<p>${t}</p>`).join("")}
      ${(S.logos || []).length ? `<div class="logos">${S.logos.map((l) => `
        <a class="logo" href="${l.url}" target="_blank" rel="noopener" title="${l.alt}">
          <img src="${l.src}" alt="${l.alt}" style="height:${l.height || 40}px">
          ${l.caption ? `<span class="logo-caption">${l.caption}</span>` : ""}
        </a>`).join("")}</div>` : ""}
    </section>`);

  sections.push(`
    <section class="section" id="blog">
      <h2>Blog Posts</h2>
      ${(S.blog && S.blog.length)
        ? `<ul class="blog-list">${S.blog.map((post) => `
          <li class="blog-item">
            <div class="blog-date">${post.date || ""}${draftTag(post.draft)}</div>
            <div class="blog-body">
              <div class="blog-title">${post.url ? `<a href="${post.url}">${post.title}</a>` : post.title}</div>
              ${post.summary ? `<p class="blog-summary">${post.summary}</p>` : ""}
              ${(post.tags && post.tags.length) ? `<div class="tags">${post.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>` : ""}
            </div>
          </li>`).join("")}</ul>`
        : `<p class="lead-note blog-empty">${S.blogNote || "Posts coming soon."}</p>`}
    </section>`);

  const card = (x, isPaper) => `
    <div class="paper-box">
      <div class="paper-box-image">
        <div class="badge">${isPaper ? x.venue : x.badge}</div>
        ${x.video
          ? `<video src="${x.video}"${x.image ? ` poster="${x.image}"` : ""} autoplay muted loop playsinline preload="metadata" aria-label="${x.title}"></video>`
          : `<img src="${x.image}" alt="${x.title}" loading="lazy">`}
      </div>
      <div class="paper-box-text">
        <p class="title">${x.url ? `<a href="${x.url}">${x.title}</a>` : x.title}${draftTag(x.draft)}</p>
        ${isPaper
          ? `<p class="meta">${x.authors}</p>`
          : `<p class="meta"><span class="status ${x.status}">${x.status}</span>${x.kind} · ${x.context}</p>`}
        ${x.links && x.links.length ? `<p class="plinks">${x.links.map((l) => `[<a href="${l.url}">${l.label}</a>]`).join(" ")}</p>` : ""}
        <ul>${x.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>
    </div>`;

  sections.push(`
    <section class="section" id="education">
      <h2>Education &amp; Experience</h2>
      <ul class="timeline">
        ${S.education.map((e) => `
          <li>
            <div class="when">${e.when}${draftTag(e.draft)}</div>
            <div class="what"><b>${e.title}</b><br><span class="where">${e.where}</span>${e.note ? `<br><span class="note">${e.note}</span>` : ""}</div>
          </li>`).join("")}
      </ul>
    </section>`);

  if (S.publications.length) {
    sections.push(`
      <section class="section" id="publications">
        <h2>Publications</h2>
        ${S.publications.map((x) => card(x, true)).join("")}
      </section>`);
  } else {
    const navItem = document.querySelector('[data-section="publications"]');
    if (navItem) navItem.remove();
  }

  sections.push(`
    <section class="section" id="projects">
      <h2>Projects</h2>
      <p class="lead-note">Ongoing research, course projects, and engineering work.</p>
      ${S.projects.map((x) => card(x, false)).join("")}
    </section>`);

  if (S.interests && S.interests.length) {
    sections.push(`
      <section class="section" id="interests">
        <h2>Other Interests</h2>
        <ul class="interests">
          ${S.interests.map((i) => `
            <li>
              <div class="interest-head">
                ${i.emoji ? `<span class="interest-icon" aria-hidden="true">${i.emoji}</span>` : ""}
                <div><b>${i.title}.</b> ${i.text}</div>
              </div>
              ${(i.images && i.images.length) ? `<div class="interest-gallery">${i.images.map((img) => `
                <a class="interest-photo" href="${img.src}" target="_blank" rel="noopener">
                  <img src="${img.src}" alt="${img.alt || i.title}" loading="lazy"${img.pos ? ` style="object-position:${img.pos}"` : ""}>
                </a>`).join("")}</div>` : ""}
            </li>`).join("")}
        </ul>
      </section>`);
  }

  $("#content").innerHTML = sections.join("");
  $("#footer").innerHTML = `© ${new Date().getFullYear()} ${p.name} · ${S.footer} · Design inspired by <a href="https://github.com/RayeRen/acad-homepage.github.io">AcadHomepage</a>.`;

  // ---------- nav: mobile toggle + active section ----------
  const toggle = $(".nav-toggle"), menu = $(".nav-links");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", (e) => { if (e.target.tagName === "A") menu.classList.remove("open"); });

  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll(".section[id]").forEach((s) => obs.observe(s));
})();
