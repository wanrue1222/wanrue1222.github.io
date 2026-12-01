/* =====================================================================
   media.js: the media component (photos, video, maps, outside links).
   Data: window.MEDIA in js/media-data.js.

   WHERE MEDIA APPEARS
     1. The gallery (index.html #gallery): <div data-gallery></div> is filled
        with every complete item that has a "group", in three groups:
        BEFORE, DURING, AFTER. Photos open in a lightbox when clicked.
        The surrounding <section> hides if no item is complete.
     2. Anywhere else: <div data-media="history-1982,sale-1983" hidden></div>
        The element stays hidden unless at least one listed item is complete.
     3. sources.html: <ul data-media-sources> lists every complete item; its
        section (data-media-sources-section) stays hidden if there are none.
   Items whose required fields are empty (or still say "TODO") are skipped
   with a console warning, so the page always looks finished.

   Rules enforced here:
   - images and posters only from assets/img/, video only from assets/video/
     (files you add yourself; never hotlinked from news sites)
   - video never autoplays: poster + content note + "Play video" button first;
     after the click it plays muted, with controls, preload="none"
   - YouTube: click-to-load facade on youtube-nocookie.com, never autoplay
   - maps only from https://www.google.com/maps/embed
   ===================================================================== */
(() => {
  const ROOT_PATH = document.body.dataset.root || "";
  const ITEMS = window.MEDIA || [];
  const BY_ID = Object.fromEntries(ITEMS.map(m => [m.id, m]));

  const REQUIRED = {
    image:   ["src", "alt", "caption", "credit", "licence", "sourceUrl"],
    video:   ["src", "poster", "alt", "caption", "credit", "licence", "sourceUrl", "contentNote"],
    link:    ["url", "caption", "credit"],
    youtube: ["youtubeId", "caption", "credit", "sourceUrl"],
    map:     ["embedSrc", "caption", "credit"],
  };

  // Each licence links to its deed. Add a line here for any other licence.
  const LICENCE_URLS = {
    "CC0":          "https://creativecommons.org/publicdomain/zero/1.0/",
    "CC BY 4.0":    "https://creativecommons.org/licenses/by/4.0/",
    "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
    "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  };

  const GROUPS = [
    { key: "before", label: "Before" },
    { key: "during", label: "During" },
    { key: "after",  label: "After" },
  ];

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isHttps = u => /^https:\/\/[^\s"'<>]+$/.test(u || "");
  const IMG_PATH = /^assets\/img\/[^/][^"'<>]*$/;
  const VIDEO_PATH = /^assets\/video\/[^/][^"'<>]*$/;

  // Warn once per item, not once per place it appears
  const warned = new Set();
  function warn(id, why) {
    if (warned.has(id)) return;
    warned.add(id);
    console.warn(`[media] "${id}" is not shown: ${why}. Edit js/media-data.js.`);
  }

  // Returns the item if it is complete and safe to show, otherwise null (+ warning)
  function ready(id) {
    const m = BY_ID[id];
    if (!m) { warn(id, "no item with this id"); return null; }
    const req = REQUIRED[m.type];
    if (!req) { warn(id, `unknown type "${m.type}"`); return null; }
    const missing = req.filter(k => !String(m[k] ?? "").trim());
    if (missing.length) { warn(id, `missing ${missing.join(", ")}`); return null; }
    const todo = req.filter(k => /TODO/.test(String(m[k])));
    if (todo.length) { warn(id, `${todo.join(", ")} still say TODO`); return null; }
    if (m.type === "image" && !IMG_PATH.test(m.src)) { warn(id, "images must be files in assets/img/"); return null; }
    if (m.type === "video" && !VIDEO_PATH.test(m.src)) { warn(id, "videos must be files in assets/video/"); return null; }
    if (m.type === "video" && !IMG_PATH.test(m.poster)) { warn(id, "the poster must be a file in assets/img/"); return null; }
    if (m.type === "youtube" && !/^[\w-]{11}$/.test(m.youtubeId)) { warn(id, "youtubeId should be the 11-character video id"); return null; }
    if (m.type === "map" && !/^https:\/\/www\.google\.com\/maps\/embed\?/.test(m.embedSrc)) { warn(id, "embedSrc must start with https://www.google.com/maps/embed?"); return null; }
    for (const k of ["url", "sourceUrl"]) if (m[k] && !isHttps(m[k])) { warn(id, `${k} must be an https:// link`); return null; }
    return m;
  }

  const newTab = `<span class="sr-only"> (opens in a new tab)</span>`;

  // "Photo: WiNG · CC BY-SA 3.0 · Wikimedia Commons ↗"
  function creditHTML(m, kind) {
    const deed = LICENCE_URLS[m.licence];
    const licence = deed
      ? `<a href="${esc(deed)}" target="_blank" rel="noopener license">${esc(m.licence)}${newTab}</a>`
      : esc(m.licence);
    const where = /^https:\/\/commons\.wikimedia\.org\//.test(m.sourceUrl) ? "Wikimedia Commons" : "Source";
    return `<span class="media__credit">${kind}: ${esc(m.credit)} · ${licence} · <a href="${esc(m.sourceUrl)}" target="_blank" rel="noopener">${where} ↗${newTab}</a></span>`;
  }

  // ---- one item → HTML ----
  function html(m) {
    switch (m.type) {
      case "image":
        return `
          <figure class="media media--image" data-id="${esc(m.id)}">
            <button type="button" class="media__zoom" aria-haspopup="dialog" aria-label="Enlarge photo: ${esc(m.caption)}">
              <img src="${esc(ROOT_PATH + m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async">
            </button>
            <figcaption>${esc(m.caption)}
              ${creditHTML(m, "Photo")}
            </figcaption>
          </figure>`;

      case "video":
        return `
          <figure class="media media--video" data-id="${esc(m.id)}">
            <div class="media-video">
              <img class="media-video__poster" src="${esc(ROOT_PATH + m.poster)}" alt="" loading="lazy" decoding="async">
              <div class="media-video__facade">
                <p class="media-video__note">${esc(m.contentNote)}</p>
                <button type="button" class="media-video__play">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>
                  Play video<span class="sr-only">: ${esc(m.caption)}</span>
                </button>
              </div>
            </div>
            <figcaption>${esc(m.caption)}
              ${creditHTML(m, "Video")}
            </figcaption>
          </figure>`;

      case "youtube":
        return `
          <figure class="media media--youtube" data-yt="${esc(m.youtubeId)}" data-title="${esc(m.caption)}">
            <div class="media-yt">
              <div class="media-yt__facade">
                ${m.contentNote ? `<p class="media-yt__note">${esc(m.contentNote)}</p>` : ""}
                <button type="button" class="media-yt__play">
                  <svg viewBox="0 0 68 48" width="68" height="48" aria-hidden="true" focusable="false"><rect width="68" height="48" rx="12"/><path d="M27 15l18 9-18 9z"/></svg>
                  <span class="sr-only">Load video: ${esc(m.caption)}</span>
                </button>
                <p class="media-yt__caption" aria-hidden="true">${esc(m.caption)}</p>
              </div>
            </div>
            <figcaption><span class="media-yt__cap-after" hidden>${esc(m.caption)} </span>
              <span class="media__credit">Video: ${esc(m.credit)}, <a href="${esc(m.sourceUrl)}" target="_blank" rel="noopener">source${newTab}</a></span>
            </figcaption>
          </figure>`;

      case "map":
        return `
          <figure class="media media--map">
            <iframe src="${esc(m.embedSrc)}" title="Map: ${esc(m.caption)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            <figcaption>${esc(m.caption)} <span class="media__credit">Map: ${esc(m.credit)}</span></figcaption>
          </figure>`;

      case "link":
        return `
          <a class="media media--link" href="${esc(m.url)}" target="_blank" rel="noopener">
            <span class="media-link__caption">${esc(m.caption)}</span>
            <span class="media__credit">${esc(m.credit)}</span>
            <span class="media-link__go">View at source ↗${newTab}</span>
          </a>`;
    }
    return "";
  }

  // ---- fill every [data-media] slot ----
  function mountAll(scope = document) {
    scope.querySelectorAll("[data-media]").forEach(slot => {
      const items = slot.dataset.media.split(",").map(s => s.trim()).filter(Boolean).map(ready).filter(Boolean);
      slot.innerHTML = items.map(html).join("");
      slot.hidden = items.length === 0;
    });
  }

  // ---- the gallery: three groups, photos first, then video ----
  function mountGallery() {
    document.querySelectorAll("[data-gallery]").forEach(box => {
      let total = 0;
      box.innerHTML = GROUPS.map(g => {
        const items = ITEMS.filter(m => m.group === g.key).map(m => ready(m.id)).filter(Boolean)
          .sort((a, b) => (a.type === "video") - (b.type === "video"));
        total += items.length;
        if (!items.length) return "";
        return `
          <div class="gallery__group" role="group" aria-labelledby="gallery-${g.key}">
            <h3 class="gallery__label" id="gallery-${g.key}">${g.label}</h3>
            ${items.map(html).join("")}
          </div>`;
      }).join("");
      const section = box.closest("section") || box;
      section.hidden = total === 0;
    });
  }

  // ---- lightbox (native <dialog>: traps focus, Esc closes, background inert) ----
  let lightbox = null, opener = null;
  function getLightbox() {
    if (lightbox) return lightbox;
    lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-labelledby", "lightbox-caption");
    lightbox.innerHTML = `
      <button type="button" class="lightbox__close" aria-label="Close photo">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
      <figure class="lightbox__figure">
        <img class="lightbox__img" alt="">
        <figcaption><span id="lightbox-caption" class="lightbox__caption"></span><span class="lightbox__credit"></span></figcaption>
      </figure>`;
    document.body.appendChild(lightbox);
    lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
    // a click on the dark area around the figure closes it
    lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
    // Esc closes the dialog natively; tidy up after any kind of close
    lightbox.addEventListener("close", afterClose);
    return lightbox;
  }
  function afterClose() {
    document.body.classList.remove("no-scroll");
    if (opener) opener.focus();   // focus returns to the photo that opened it
    opener = null;
  }
  function closeLightbox() {
    if (!lightbox || !lightbox.open) return;
    const back = opener;
    lightbox.close();
    afterClose();
    opener = back;               // the async "close" event focuses it once more
  }
  function openLightbox(btn) {
    const m = BY_ID[btn.closest("[data-id]").dataset.id];
    if (!m) return;
    const box = getLightbox();
    const img = box.querySelector(".lightbox__img");
    img.src = ROOT_PATH + m.src;
    img.alt = m.alt;
    box.querySelector(".lightbox__caption").textContent = m.caption;
    box.querySelector(".lightbox__credit").innerHTML = creditHTML(m, "Photo");
    opener = btn;
    btn.focus();                 // so the dialog's own focus restore also lands here
    document.body.classList.add("no-scroll");
    box.showModal();
    box.querySelector(".lightbox__close").focus();
  }

  // ---- clicks: lightbox, video, YouTube facade ----
  document.addEventListener("click", e => {
    const zoom = e.target.closest(".media__zoom");
    if (zoom) { openLightbox(zoom); return; }

    // Video: replace the poster with a <video> only after "Play video"
    const play = e.target.closest(".media-video__play");
    if (play) {
      const fig = play.closest(".media--video");
      const m = BY_ID[fig.dataset.id];
      if (!m || !VIDEO_PATH.test(m.src)) return;
      const box = fig.querySelector(".media-video");
      const video = document.createElement("video");
      video.src = ROOT_PATH + m.src;
      video.poster = ROOT_PATH + m.poster;
      video.controls = true;
      video.muted = true;            // muted by default; the viewer can unmute
      video.preload = "none";
      video.playsInline = true;
      video.setAttribute("aria-label", m.alt);
      box.replaceChildren(video);
      box.classList.add("is-playing");
      video.focus();
      video.play().catch(() => {});  // the click is the user's choice to play
      return;
    }

    const btn = e.target.closest(".media-yt__play");
    if (!btn) return;
    const fig = btn.closest(".media--youtube");
    const id = fig.dataset.yt;
    if (!/^[\w-]{11}$/.test(id)) return;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;   // no autoplay: the viewer presses play in the player
    frame.title = fig.dataset.title || "Video";
    frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const box = fig.querySelector(".media-yt");
    box.replaceChildren(frame);
    const after = fig.querySelector(".media-yt__cap-after");
    if (after) after.hidden = false;   // caption moves under the player
    frame.focus();
  });

  // ---- sources.html: "Photos and video" ----
  function fillSources() {
    const list = document.querySelector("[data-media-sources]");
    if (!list) return;
    const items = ITEMS.map(m => ready(m.id)).filter(Boolean);
    list.innerHTML = items.map(m => {
      const link = m.sourceUrl || m.url || "";
      const deed = LICENCE_URLS[m.licence];
      const parts = [
        `${esc(m.credit)}.`,
        m.date ? `${esc(m.date)}.` : "",
        `“${esc(m.caption.replace(/\.$/, ""))}.”`,
        m.licence ? (deed ? `<a href="${esc(deed)}" target="_blank" rel="noopener license">${esc(m.licence)}</a>.` : `${esc(m.licence)}.`) : "",
        link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(link)}</a>.` : "",
        "Accessed November 2026.",
      ].filter(Boolean);
      return `<li id="media-${esc(m.id)}">${parts.join(" ")}</li>`;
    }).join("");
    const section = list.closest("[data-media-sources-section]");
    if (section) section.hidden = items.length === 0;
  }

  window.Media = { ready, html, mountAll };

  const start = () => { mountGallery(); mountAll(); fillSources(); };
  // Scripts sit at the end of <body>; DOMContentLoaded fires after every
  // page script (main.js, housing.js) has built its HTML.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
