(() => {
  const CONTACT_EMAIL = "oxtiicvibxs7078@gmail.com";
  const GITHUB_USER = "Oxtiicvibxs";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  // Copy email buttons
  document.getElementById("copy-email-hero").addEventListener("click", () => {
    copyText(CONTACT_EMAIL, "Copied oxtiicvibxs7078@gmail.com");
  });

  document.getElementById("copy-email-comm").addEventListener("click", () => {
    copyText(CONTACT_EMAIL, "Copied oxtiicvibxs7078@gmail.com");
  });

  // Live GitHub public repo count
  fetch(`https://api.github.com/users/${GITHUB_USER}`)
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && typeof data.public_repos === "number") {
        document.getElementById("metric-repos").textContent = String(data.public_repos);
      }
    })
    .catch(() => {});

  // Live 12-hour EST clock & availability schedule
  const liveStatusPill = document.getElementById("live-status-pill");
  const liveStatusText = document.getElementById("live-status-text");
  const metricEstTime = document.getElementById("metric-est-time");
  const commEstClock = document.getElementById("comm-est-clock");
  const scheduleStatus = document.getElementById("schedule-status");
  const weekStrip = document.getElementById("week-strip");

  const NO_WORK_DAYS = new Set([1, 3, 5]); // Monday, Wednesday, Friday

  function updateEasternClock() {
    const now = new Date();

    const clockStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);

    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "numeric",
      hour12: false
    }).formatToParts(now);

    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const dayStr = parts.find((p) => p.type === "weekday")?.value || "Sun";
    const dayNum = weekdayMap[dayStr] ?? 0;
    const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const hour24 = hourRaw === 24 ? 0 : hourRaw;

    metricEstTime.textContent = clockStr;
    commEstClock.textContent = `${dayStr} ${clockStr}`;

    weekStrip.querySelectorAll(".day-pill").forEach((pill) => {
      pill.classList.toggle("today", Number(pill.dataset.day) === dayNum);
    });

    const isNoWorkDay = NO_WORK_DAYS.has(dayNum); // Mon, Wed, Fri
    const isSchoolDay = dayNum >= 1 && dayNum <= 5; // Mon - Fri
    const isSchoolHours = isSchoolDay && hour24 >= 7 && hour24 < 15; // 7:00 AM - 2:59 PM EST

    liveStatusPill.classList.remove("status-green", "status-yellow", "status-red");
    scheduleStatus.classList.remove("status-green", "status-yellow", "status-red");

    if (isNoWorkDay) {
      liveStatusPill.classList.add("status-red");
      scheduleStatus.classList.add("status-red");
      liveStatusText.textContent = `Off day — No pack work (Mon / Wed / Fri) • ${clockStr} EST`;
      scheduleStatus.textContent = "Off day (Mon / Wed / Fri) — no pack work today";
    } else if (isSchoolHours) {
      liveStatusPill.classList.add("status-yellow");
      scheduleStatus.classList.add("status-yellow");
      liveStatusText.textContent = `At school (7 AM - 3 PM EST) • ${clockStr} EST`;
      scheduleStatus.textContent = "At school (7:00 AM - 3:00 PM EST) — coding resumes after 3:00 PM";
    } else {
      liveStatusPill.classList.add("status-green");
      scheduleStatus.classList.add("status-green");
      liveStatusText.textContent = `Coding / Working on packs • ${clockStr} EST`;
      scheduleStatus.textContent = "Working / Coding — open for custom packs";
    }
  }

  updateEasternClock();
  setInterval(updateEasternClock, 1000);

  // Tier selection shortcuts
  const reqTier = document.getElementById("req-tier");
  const reqType = document.getElementById("req-type");
  const reqDetails = document.getElementById("req-details");
  const briefFeedback = document.getElementById("brief-feedback");

  document.querySelectorAll(".select-tier-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      reqTier.value = btn.dataset.selectTier;
      reqDetails.focus();
      showToast(`Selected ${reqTier.value}`);
    });
  });

  function buildRequestBody() {
    const details = reqDetails.value.trim() || "[Describe your custom pack idea here]";
    return [
      "Hi Oxtiicvibxs,",
      "",
      "I'd like to commission a custom Minecraft Bedrock pack:",
      `- Tier: ${reqTier.value}`,
      `- Pack Type: ${reqType.value}`,
      "- Pack Version: Latest Minecraft Bedrock (set by creator)",
      "- Payment Method: Cash App",
      "",
      "Pack Idea:",
      details
    ].join("\n");
  }

  document.getElementById("brief-form").addEventListener("submit", (evt) => {
    evt.preventDefault();
    const subject = `Custom Bedrock Pack Request - ${reqTier.value}`;
    const body = buildRequestBody();
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    briefFeedback.textContent = "Opened your email app with the request filled in.";
  });

  document.getElementById("btn-copy-brief").addEventListener("click", () => {
    const text = `To: ${CONTACT_EMAIL}\nSubject: Custom Bedrock Pack Request - ${reqTier.value}\n\n${buildRequestBody()}`;
    copyText(text, "Request text copied to clipboard");
    briefFeedback.textContent = "Copied — paste it into any email to oxtiicvibxs7078@gmail.com.";
  });

  // Bedrock Text Styler mini-tool
  const TINY_MAP = {
    a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ꜰ", g: "ɢ", h: "ʜ",
    i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ",
    q: "ǫ", r: "ʀ", s: "ꜱ", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x",
    y: "ʏ", z: "ᴢ"
  };

  function toTiny(str) {
    return Array.from(str)
      .map((ch) => TINY_MAP[ch.toLowerCase()] || ch)
      .join("");
  }

  function toWide(str) {
    return Array.from(str)
      .map((ch) => {
        const code = ch.charCodeAt(0);
        if (code >= 33 && code <= 126) return String.fromCharCode(code + 0xfee0);
        return ch;
      })
      .join("");
  }

  const mcState = {
    style: "tiny",
    code: "§b",
    hex: "#55ffff",
    bold: true
  };

  const mcInput = document.getElementById("mc-input");
  const mcBold = document.getElementById("mc-bold");
  const mcPreview = document.getElementById("mc-preview");
  const mcRaw = document.getElementById("mc-raw");

  function renderMcLab() {
    const rawText = mcInput.value || "Oxtiicvibxs";
    let transformed = rawText;
    if (mcState.style === "tiny") transformed = toTiny(rawText);
    else if (mcState.style === "wide") transformed = toWide(rawText);

    const prefix = mcState.code + (mcState.bold ? "§l" : "");
    const fullCode = prefix + transformed;

    mcPreview.textContent = transformed;
    mcPreview.style.color = mcState.hex;
    mcPreview.style.fontWeight = mcState.bold ? "700" : "400";
    mcRaw.textContent = fullCode;
  }

  document.querySelectorAll("#lab .style-toggle .btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      mcState.style = btn.dataset.style;
      document.querySelectorAll("#lab .style-toggle .btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderMcLab();
    });
  });

  document.querySelectorAll(".mc-swatch").forEach((sw) => {
    sw.style.background = sw.dataset.hex;
    sw.addEventListener("click", () => {
      mcState.code = sw.dataset.code;
      mcState.hex = sw.dataset.hex;
      document.querySelectorAll(".mc-swatch").forEach((s) => {
        s.classList.toggle("active", s === sw);
      });
      renderMcLab();
    });
  });

  mcInput.addEventListener("input", renderMcLab);
  mcBold.addEventListener("change", () => {
    mcState.bold = mcBold.checked;
    renderMcLab();
  });

  document.getElementById("btn-copy-mc").addEventListener("click", () => {
    copyText(mcRaw.textContent, "Copied Bedrock formatted text");
  });

  renderMcLab();

  // Subtle interactive background grid (respects reduced motion)
  const canvas = document.getElementById("bg-grid");
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: -999, y: -999 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function drawGrid() {
    const w = canvas.width;
    const h = canvas.height;
    const step = 44;

    ctx.clearRect(0, 0, w, h);

    // Subtle top ambient glow
    const glow = ctx.createRadialGradient(w * 0.72, h * 0.14, 20, w * 0.72, h * 0.14, w * 0.55);
    glow.addColorStop(0, "rgba(56, 189, 248, 0.11)");
    glow.addColorStop(0.5, "rgba(52, 211, 153, 0.05)");
    glow.addColorStop(1, "rgba(11, 16, 22, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(148, 163, 184, 0.065)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
    }
    for (let y = 0; y <= h; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();

    if (!reducedMotion && pointer.x > 0) {
      const gx = Math.floor(pointer.x / step) * step;
      const gy = Math.floor(pointer.y / step) * step;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const dist = Math.hypot(dx, dy);
          const alpha = dist === 0 ? 0.14 : 0.055;
          ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.fillRect(gx + dx * step + 1, gy + dy * step + 1, step - 2, step - 2);
        }
      }
    }
  }

  resizeCanvas();
  drawGrid();
  window.addEventListener("resize", () => {
    resizeCanvas();
    drawGrid();
  });

  if (!reducedMotion) {
    window.addEventListener("pointermove", (evt) => {
      pointer.x = evt.clientX;
      pointer.y = evt.clientY;
      drawGrid();
    });
  }
})();
