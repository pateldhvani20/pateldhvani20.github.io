(() => {
  const C = window.CONFIG;
  if (!C) return;

  // Apply accent color from config
  document.documentElement.style.setProperty("--accent", C.accentColor);

  // Elements
  const loader = document.getElementById("loader");
  const loaderBar = document.getElementById("loader-bar");
  const loaderPct = document.getElementById("loader-pct");
  const scrollTrack = document.getElementById("scroll-track");
  const scrollProgressEl = document.getElementById("scroll-progress");
  const scrollHint = document.getElementById("scroll-hint");
  const filmWrap = document.getElementById("film-wrap");
  const video = document.getElementById("film");

  const secIntro = document.getElementById("sec-intro");
  const secAbout = document.getElementById("sec-about");
  const secWork = document.getElementById("sec-work");
  const secSkills = document.getElementById("sec-skills");
  const secResume = document.getElementById("sec-resume");
  const secContact = document.getElementById("sec-contact");
  const resumePaper = document.getElementById("resume-paper");
  const contactFrameRect = document.getElementById("contact-frame-rect");

  // Populate DOM purely from CONFIG
  function hydrateContent() {
    document.getElementById("loader-name").textContent = C.fullName;
    document.getElementById("brand-name").textContent = C.fullName;
    document.getElementById("scroll-hint-text").textContent = C.intro.scrollHint;

    // Nav
    const navEl = document.getElementById("nav-links");
    C.nav.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-btn";
      btn.dataset.nav = item.id;
      btn.textContent = item.label;
      navEl.appendChild(btn);
    });

    // Intro
    document.getElementById("intro-greeting").textContent = C.intro.greeting;
    document.getElementById("intro-first").textContent = C.firstName;
    document.getElementById("intro-last").textContent = C.lastName;
    document.getElementById("intro-role").textContent = C.role;
    document.getElementById("intro-status").textContent = C.cityStatus;

    // About
    document.getElementById("about-eyebrow").textContent = C.about.eyebrow;
    document.getElementById("about-title").textContent = C.about.title;
    document.getElementById("about-bio").textContent = C.about.bio;
    const statsEl = document.getElementById("about-stats");
    C.about.stats.forEach((s) => {
      const div = document.createElement("div");
      div.className = "stat-item";
      const val = document.createElement("span");
      val.className = "stat-value";
      val.textContent = s.value;
      const lbl = document.createElement("span");
      lbl.className = "stat-label";
      lbl.textContent = s.label;
      div.append(val, lbl);
      statsEl.appendChild(div);
    });

    // Work
    document.getElementById("work-eyebrow").textContent = C.work.eyebrow;
    document.getElementById("work-title").textContent = C.work.title;
    const cardsEl = document.getElementById("work-cards");
    C.work.projects.forEach((proj, idx) => {
      const card = document.createElement("article");
      card.className = "work-card";

      const top = document.createElement("div");
      top.className = "work-card-top";
      const h3 = document.createElement("h3");
      h3.className = "work-card-title";
      h3.textContent = proj.name;
      const num = document.createElement("span");
      num.className = "work-card-index";
      num.textContent = `0${idx + 1}`;
      top.append(h3, num);

      const summary = document.createElement("p");
      summary.className = "work-card-summary";
      summary.textContent = proj.summary;

      const stack = document.createElement("div");
      stack.className = "work-stack";
      proj.stack.forEach((tech) => {
        const tag = document.createElement("span");
        tag.className = "stack-tag";
        tag.textContent = tech;
        stack.appendChild(tag);
      });

      card.append(top, summary, stack);
      cardsEl.appendChild(card);
    });

    // Skills
    document.getElementById("skills-eyebrow").textContent = C.skills.eyebrow;
    document.getElementById("skills-title").textContent = C.skills.title;
    const chipsEl = document.getElementById("skills-chips");
    C.skills.items.forEach((skill) => {
      const chip = document.createElement("span");
      chip.className = "skill-chip";
      chip.textContent = skill;
      chipsEl.appendChild(chip);
    });

    // Resume
    document.getElementById("resume-eyebrow").textContent = C.resume.eyebrow;
    document.getElementById("resume-title").textContent = C.resume.title;
    document.getElementById("resume-download-label").textContent = C.resume.downloadLabel;
    const dlLink = document.getElementById("resume-download");
    dlLink.href = C.media.resume;

    const expEl = document.getElementById("resume-exp");
    C.resume.experience.forEach((e) => {
      const item = document.createElement("div");
      const title = document.createElement("div");
      title.className = "paper-item-title";
      title.textContent = e.role;
      const meta = document.createElement("div");
      meta.className = "paper-item-meta";
      meta.textContent = `${e.org} · ${e.period}`;
      item.append(title, meta);
      expEl.appendChild(item);
    });

    const eduEl = document.getElementById("resume-edu");
    C.resume.education.forEach((ed) => {
      const item = document.createElement("div");
      const title = document.createElement("div");
      title.className = "paper-item-title";
      title.textContent = `${ed.degree} — ${ed.school}`;
      const meta = document.createElement("div");
      meta.className = "paper-item-meta";
      meta.textContent = `${ed.period} · ${ed.detail}`;
      item.append(title, meta);
      eduEl.appendChild(item);
    });

    // Contact
    document.getElementById("contact-eyebrow").textContent = C.contact.eyebrow;
    document.getElementById("contact-title").textContent = C.contact.title;
    document.getElementById("contact-subtitle").textContent = C.contact.subtitle;
    const emailEl = document.getElementById("contact-email");
    emailEl.textContent = C.contact.email;
    emailEl.href = `mailto:${C.contact.email}`;

    const linksEl = document.getElementById("contact-links");
    C.contact.links.forEach((lnk) => {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = lnk.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = lnk.label;
      linksEl.appendChild(a);
    });

    // Copy email
    const copyBtn = document.getElementById("copy-email");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(C.contact.email);
        copyBtn.textContent = "Copied";
      } catch {
        copyBtn.textContent = C.contact.email;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1800);
    });
  }

  hydrateContent();

  // Compute SVG rect perimeter once for stroke-dashoffset
  const framePerimeter = contactFrameRect.getTotalLength();
  contactFrameRect.style.strokeDasharray = `${framePerimeter}`;
  contactFrameRect.style.strokeDashoffset = `${framePerimeter}`;

  // Scroll segment geometry
  let timeline = [];
  let totalScrollable = 1;
  const holdRanges = {};

  function buildTimeline() {
    const vh = window.innerHeight || 900;
    let y = 0;
    timeline = C.segments.map((seg) => {
      const px = seg.h * vh;
      const entry = {
        t0: seg.t[0],
        t1: seg.t[1],
        isHold: seg.t[0] === seg.t[1],
        id: seg.id || null,
        navStop: typeof seg.navStop === "number" ? seg.navStop : 0.5,
        y0: y,
        y1: y + px,
        px
      };
      if (entry.id) {
        holdRanges[entry.id] = entry;
      }
      y += px;
      return entry;
    });
    // Total scrollable distance = sum of segments minus 1 viewport height,
    // or keep last hold comfortably reachable at bottom:
    scrollTrack.style.height = `${y + vh}px`;
    totalScrollable = Math.max(1, y);
  }

  buildTimeline();
  window.addEventListener("resize", buildTimeline);

  // Navigation smooth-scroll to each hold
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const id = el.dataset.nav;
      const seg = holdRanges[id];
      if (!seg) return;
      const targetY = id === "home" ? 0 : seg.y0 + seg.px * seg.navStop;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  });

  // Helpers
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep = (e0, e1, x) => {
    if (e0 === e1) return x >= e1 ? 1 : 0;
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function evalWindow(t, [in0, in1, out0, out1]) {
    const fadeIn = in0 === in1 ? (t >= in0 ? 1 : 0) : smoothstep(in0, in1, t);
    const fadeOut = out0 === out1 ? (t <= out0 ? 1 : 0) : 1 - smoothstep(out0, out1, t);
    return clamp(fadeIn * fadeOut, 0, 1);
  }

  function evalShiftX(t) {
    const kf = C.shiftKeyframes;
    if (t <= kf[0].t) return kf[0].x;
    if (t >= kf[kf.length - 1].t) return kf[kf.length - 1].x;
    for (let i = 0; i < kf.length - 1; i++) {
      const a = kf[i];
      const b = kf[i + 1];
      if (t >= a.t && t <= b.t) {
        const u = smoothstep(a.t, b.t, t);
        return a.x + (b.x - a.x) * u;
      }
    }
    return 0;
  }

  function setSectionAlpha(el, alpha) {
    if (alpha <= 0.005) {
      el.style.opacity = "0";
      el.classList.remove("is-visible", "is-interactive");
    } else {
      el.style.opacity = alpha.toFixed(3);
      el.classList.add("is-visible");
      if (alpha > 0.35) {
        el.classList.add("is-interactive");
      } else {
        el.classList.remove("is-interactive");
      }
    }
  }

  // Video preloading with fetch + progress -> Blob URL (fallback to plain src)
  let blobUrl = null;
  const mediaSrc = window.matchMedia(`(max-width: ${C.media.mobileBreakpoint}px)`).matches
    ? C.media.mobile
    : C.media.desktop;

  function finishLoader() {
    loaderBar.style.width = "100%";
    loaderPct.textContent = "100%";
    setTimeout(() => loader.classList.add("is-done"), 180);
  }

  async function loadFilm() {
    video.poster = C.media.poster;
    try {
      const res = await fetch(mediaSrc);
      if (!res.ok || !res.body) throw new Error("Stream unavailable");

      const total = Number(res.headers.get("Content-Length")) || 0;
      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.byteLength;
        if (total > 0) {
          const pct = Math.min(99, Math.round((received / total) * 100));
          loaderBar.style.width = `${pct}%`;
          loaderPct.textContent = `${pct}%`;
        }
      }

      const blob = new Blob(chunks, { type: "video/mp4" });
      blobUrl = URL.createObjectURL(blob);
      video.src = blobUrl;
      video.load();
      await new Promise((resolve) => {
        if (video.readyState >= 1) return resolve();
        video.addEventListener("loadedmetadata", resolve, { once: true });
      });
      video.pause();
      finishLoader();
    } catch {
      // Fallback: plain src
      video.src = mediaSrc;
      video.load();
      video.addEventListener(
        "loadedmetadata",
        () => {
          video.pause();
          finishLoader();
        },
        { once: true }
      );
      setTimeout(finishLoader, 2000);
    }
  }

  // iOS Safari unlock: play() then pause() on first touch so seeking works
  function unlockOnTouch() {
    const p = video.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        video.pause();
      }).catch(() => {});
    } else {
      video.pause();
    }
  }
  window.addEventListener("touchstart", unlockOnTouch, { once: true, passive: true });

  window.addEventListener("beforeunload", () => {
    if (blobUrl) URL.revokeObjectURL(blobUrl);
  });

  // Scroll -> Film mapping & smoothed rAF render loop
  const LERP = 0.16;
  const SEEK_THRESHOLD = 0.02;
  let currentT = 0;
  let activeSeg = timeline[0];

  const workCardEls = Array.from(document.querySelectorAll(".work-card"));
  const skillChipEls = Array.from(document.querySelectorAll(".skill-chip"));
  const navBtnEls = Array.from(document.querySelectorAll(".nav-btn"));

  function mapScrollToFilm(scrollY) {
    const y = clamp(scrollY, 0, totalScrollable);
    for (let i = 0; i < timeline.length; i++) {
      const seg = timeline[i];
      if (y <= seg.y1 || i === timeline.length - 1) {
        const localP = seg.px > 0 ? clamp((y - seg.y0) / seg.px, 0, 1) : 0;
        const targetT = seg.t0 + (seg.t1 - seg.t0) * localP;
        return { targetT, seg, localP, normScroll: y / totalScrollable };
      }
    }
    const last = timeline[timeline.length - 1];
    return { targetT: last.t1, seg: last, localP: 1, normScroll: 1 };
  }

  function updateActiveNav(t, seg) {
    let activeId = seg.id;
    if (!activeId) {
      if (t < 4.5) activeId = "home";
      else if (t < 10.5) activeId = "about";
      else if (t < 15.5) activeId = "work";
      else if (t < 19.0) activeId = "skills";
      else if (t < 20.9) activeId = "resume";
      else activeId = "contact";
    }
    navBtnEls.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === activeId);
    });
  }

  function tick() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const { targetT, seg, localP, normScroll } = mapScrollToFilm(scrollY);
    activeSeg = seg;

    // Lerp playhead
    currentT += (targetT - currentT) * LERP;
    if (Math.abs(targetT - currentT) < 0.0005) {
      currentT = targetT;
    }

    // Seek only when gap > 0.02s and video is not already seeking
    if (
      video.readyState >= 1 &&
      !video.seeking &&
      Math.abs((video.currentTime || 0) - currentT) > SEEK_THRESHOLD
    ) {
      const maxDur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 22.25;
      video.currentTime = clamp(currentT, 0, maxDur - 0.01);
    }

    // Top progress bar + scroll hint
    scrollProgressEl.style.width = `${(normScroll * 100).toFixed(2)}%`;
    scrollHint.classList.toggle("is-hidden", scrollY > 40);
    updateActiveNav(currentT, seg);

    // Desktop horizontal placement shift
    const shiftX = evalShiftX(currentT);
    filmWrap.style.setProperty("--film-shift", `${shiftX.toFixed(3)}vw`);

    // 1. Intro
    const introAlpha = evalWindow(currentT, C.windows.intro);
    setSectionAlpha(secIntro, introAlpha);

    // 2. About
    const aboutAlpha = evalWindow(currentT, C.windows.about);
    setSectionAlpha(secAbout, aboutAlpha);

    // 3. Work (staggered fly-in from laptop side during work hold)
    const workAlpha = evalWindow(currentT, C.windows.work);
    setSectionAlpha(secWork, workAlpha);
    const wHold = holdRanges.work;
    const workProgress = wHold
      ? clamp((scrollY - wHold.y0) / Math.max(1, wHold.px), 0, 1)
      : 0;
    workCardEls.forEach((card, idx) => {
      const start = idx * 0.22;
      const end = start + 0.34;
      const p = smoothstep(start, end, workProgress);
      const tx = (1 - p) * 140;
      const ry = (1 - p) * -22;
      const sc = 0.84 + 0.16 * p;
      card.style.opacity = p.toFixed(3);
      card.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) rotateY(${ry.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    });

    // 4. Skills (chips appear one by one with scale + blur while walking past 16.3..17.95s)
    const skillsAlpha = evalWindow(currentT, C.windows.skills);
    setSectionAlpha(secSkills, skillsAlpha);
    const chipStartT = 16.25;
    const chipSpan = 1.65; // finishes by 17.90s
    const nChips = skillChipEls.length;
    skillChipEls.forEach((chip, idx) => {
      const c0 = chipStartT + (idx / nChips) * (chipSpan * 0.75);
      const c1 = c0 + 0.38;
      const p = smoothstep(c0, c1, currentT);
      const sc = 0.68 + 0.32 * p;
      const blur = (1 - p) * 9;
      chip.style.opacity = p.toFixed(3);
      chip.style.transform = `scale(${sc.toFixed(3)})`;
      chip.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none";
    });

    // 5. Resume (light paper card drops from top synced to 19.5..20.5s)
    const dropP = smoothstep(19.5, 20.5, currentT);
    const resumeOut = 1 - smoothstep(20.58, 21.1, currentT);
    const resumeAlpha = clamp(smoothstep(19.5, 19.8, currentT) * resumeOut, 0, 1);
    setSectionAlpha(secResume, resumeAlpha);
    resumePaper.style.setProperty("--drop", dropP.toFixed(4));

    // 6. Contact (SVG rounded frame drawn as she waves 21.0..22.15s + glass panel)
    const frameP = smoothstep(21.0, 22.15, currentT);
    const contactAlpha = evalWindow(currentT, C.windows.contact);
    const contactVis = Math.max(contactAlpha, frameP > 0.01 ? 0.01 : 0);
    setSectionAlpha(secContact, contactVis);
    contactFrameRect.style.strokeDashoffset = `${(framePerimeter * (1 - frameP)).toFixed(2)}`;
    const contactPanel = secContact.querySelector(".panel-contact");
    if (contactPanel) {
      contactPanel.style.opacity = contactAlpha.toFixed(3);
    }

    requestAnimationFrame(tick);
  }

  loadFilm();
  requestAnimationFrame(tick);
})();
