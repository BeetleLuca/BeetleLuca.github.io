/* ==========================================================================
   BeetleLuca.github.io — Interactive Enhancements (Zero Dependencies)
   - Dual Theme Switcher (persisted + URL ?theme= override)
   - Interactive Moonlight Starfield Canvas
   - Spotlight Card Hover Glow
   - Synchronized 6-Module HRM Explorer + Clickable SVG Radar
   - Filterable Projects Grid & One-Click Email Copy Toast
   ========================================================================== */

(function () {
  "use strict";

  const REPO_BASE = "https://github.com/BeetleLuca/HRM-PracticalTrainingHub/tree/main/";

  const HRM_MODULES = [
    {
      id: "planning",
      short: "综合沙盘",
      radarLabel: "综合沙盘与规划",
      score: 0.95,
      colorVar: "var(--teal)",
      title: "综合模拟对抗与人力资源规划",
      stat: "3 家模拟企业全案 · 5 期测算表",
      desc: "依托踏瑞 V3.0 设计与竞争对抗平台，串联规划、工作分析、招聘、绩效、薪酬、培训六大模块全局推演。",
      highlights: [
        "BBC科技（无人机）、瑞途科技（智能手机）、酷拉皮卡（益智玩具）三家完整六大模块全案报告 + 原始问卷数据",
        "《手机设计.pdf》（24 页）与《无人机.pdf》（42 页）高分深度标杆范本",
        "竞赛级 Excel 联动模板（手机参考.xlsx / 无人机.xlsx），支持 1~5 期产能、人效与薪酬总额自动测算"
      ],
      formats: ".html · .pdf · .xlsx",
      folder: "人力资源专业实训系统"
    },
    {
      id: "analysis",
      short: "工作分析",
      radarLabel: "工作分析",
      score: 0.90,
      colorVar: "var(--gold)",
      title: "工作分析实训与方法论教辅",
      stat: "16 份案例报告 · 6 份专题教辅",
      desc: "覆盖关键事件法（CIT）、任务清单法（TIA）、职位分析问卷法（PAQ）、胜任力模型与岗位说明书编制。",
      highlights: [
        "16 家企业实训报告：涵盖 A 网通、春雨农商行、YH 公司、ZS 地产、博雅互动测试工程师、小米运营团队等",
        "完整解码数字编号教辅：PAQ(194 项)/MPDQ(208 项)/FJA 课件与常用工作分析方法对比表",
        "收录 34 页《如何初步建立岗位胜任力模型》与 36 页《素质模型与 BEI/STAR 招聘应用》专题"
      ],
      formats: ".pdf · .docx · .pptx",
      folder: "工作分析实训报告"
    },
    {
      id: "assessment",
      short: "素质测评",
      radarLabel: "人员素质测评",
      score: 0.88,
      colorVar: "var(--rose)",
      title: "人员素质测评量表与系统课件",
      stat: "12 套经典测评报告 · 11 章 PPT",
      desc: "基于踏瑞人才测评教学软件 V3.0，涵盖职业胜任潜能、人格气质、认知推理与心理健康四大测评维度。",
      highlights: [
        "职业胜任与潜能：HR 素质测验（7 维 19 因子雷达图）、管理能力、领导风格、职业锚、霍兰德职业倾向",
        "人格与推理：大五人格（Big Five）、卡特尔 16PF、气质量表、瑞文标准推理、威廉斯创造力与压力诊断",
        "配套 12 份系统教学课件（导论至测评质量检测第 1~11 章）及《测评地带》专业专栏集锦"
      ],
      formats: ".pdf · .doc · .rar",
      folder: "人员素质测评实训"
    },
    {
      id: "recruitment",
      short: "招聘录用",
      radarLabel: "招聘与评价中心",
      score: 0.94,
      colorVar: "var(--teal)",
      title: "招聘与录用 · 评价中心五大甄选技术",
      stat: "9 份实战报告 · 辅助文档 3.0",
      desc: "完整落地 LGD（无领导小组）、BEI（行为事件访谈）、公文筐、管理游戏与角色扮演五大高阶人才甄选方案。",
      highlights: [
        "跨电子科技、软件、能源矿业、通信、制造、金融、餐饮 7 大行业真实评价中心案例实战",
        "独家整理《招聘录用综合能力考察考试辅助文档 3.0》，含胜任力维度权重与行为记录评分范例",
        "附校招 13 项流程 / 社招漏斗课件、HR《薪酬管理》10 章大纲及情景教学案例视频"
      ],
      formats: ".pdf · .docx · .ppt · .wmv",
      folder: "招聘录用实训"
    },
    {
      id: "training",
      short: "培训开发",
      radarLabel: "培训与开发",
      score: 0.84,
      colorVar: "var(--gold)",
      title: "培训与开发 · 全链路闭环实训",
      stat: "4 大行业闭环 · 多组优化对照",
      desc: "贯通「培训需求分析（TNA）→ 培训项目设计与实施 → 培训效果评估」完整闭环，含多组优化重做对照样本。",
      highlights: [
        "CHL 客服岗位 & XX 银行 A 分行业务人员：完整 TNA → 项目设计 → 效果评估全流程报告（含重做优化版）",
        "ZS 房地产营销策划岗（基于胜任力模型）与卡西欧中国后备管理人员培训需求分析专项",
        "附个人培训能力成长计划与二次测验效果对比复盘"
      ],
      formats: ".pdf",
      folder: "培训开发实训报告"
    },
    {
      id: "performance",
      short: "绩效管理",
      radarLabel: "绩效管理",
      score: 0.96,
      colorVar: "var(--rose)",
      title: "绩效管理全套工具与 51 页精华总报告",
      stat: "11 项工具实验 · 221 页教材课件",
      desc: "系统演练 MBO、KPI、BSC、OKR、360° 考核、计分法与 AHP 权重确定等现代战略绩效管理工具。",
      highlights: [
        "镇库之宝：51 页完整版《绩效管理实验报告》（Word + PDF），逐一拆解 11 项实验思路、要点与心得",
        "覆盖战略地图绘制、四级 OKR 对齐、比率/等级/否决计分法与层次分析法（AHP）权重实操",
        "配套方振邦《战略性绩效管理（第四版）》第 1~7 章全套 221 页精讲 PPT 课件"
      ],
      formats: ".pdf · .docx · .pptx",
      folder: "绩效管理实训实验报告"
    }
  ];

  // =========================================================================
  // 1. Theme Switcher (supports ?theme=light|dark & localStorage)
  // =========================================================================
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const iconSun = document.getElementById("themeIconSun");
  const iconMoon = document.getElementById("themeIconMoon");

  function getInitialTheme() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("theme");
    if (q === "light" || q === "dark") return q;
    try {
      const saved = localStorage.getItem("beetleluca-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  let currentTheme = getInitialTheme();

  function applyTheme(theme) {
    currentTheme = theme;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") {
      iconSun.style.display = "block";
      iconMoon.style.display = "none";
      themeLabel.textContent = "浅色模式";
    } else {
      iconSun.style.display = "none";
      iconMoon.style.display = "block";
      themeLabel.textContent = "深色模式";
    }
    try {
      localStorage.setItem("beetleluca-theme", theme);
    } catch (_) {}
  }

  applyTheme(currentTheme);
  requestAnimationFrame(() => document.body.classList.add("theme-ready"));

  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  // =========================================================================
  // 2. Scroll Progress & Nav Active Spy
  // =========================================================================
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateScrollUI() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    progressBar.style.width = pct.toFixed(1) + "%";

    const y = window.scrollY + 140;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= y) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + activeId);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // =========================================================================
  // 3. Spotlight Hover Effect on Bento Cards
  // =========================================================================
  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  // =========================================================================
  // 4. Synchronized Interactive 6-Module HRM Explorer & SVG Radar
  // =========================================================================
  const tabsEl = document.getElementById("hrmTabs");
  const detailEl = document.getElementById("hrmDetail");
  const radarEl = document.getElementById("hrmRadar");
  let activeModuleIdx = 0;

  function renderTabs() {
    tabsEl.innerHTML = HRM_MODULES.map(
      (m, i) => `
      <button class="hrm-tab${i === activeModuleIdx ? " active" : ""}"
              type="button" role="tab"
              aria-selected="${i === activeModuleIdx}"
              data-idx="${i}">
        ${m.short}
      </button>`
    ).join("");

    tabsEl.querySelectorAll(".hrm-tab").forEach((btn) => {
      btn.addEventListener("click", () => selectModule(Number(btn.dataset.idx)));
    });
  }

  function renderDetail() {
    const m = HRM_MODULES[activeModuleIdx];
    const url = REPO_BASE + encodeURIComponent(m.folder);
    detailEl.innerHTML = `
      <div class="hrm-detail-head">
        <h3>${m.title}</h3>
        <span class="hrm-stat-pill">${m.stat}</span>
      </div>
      <p class="hrm-detail-desc">${m.desc}</p>
      <ul class="hrm-highlights">
        ${m.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="hrm-detail-foot">
        <span class="hrm-formats">主要格式：${m.formats}</span>
        <a class="hrm-deep-link" href="${url}" target="_blank" rel="noopener noreferrer">
          打开「${m.folder}/」目录 ↗
        </a>
      </div>
    `;
  }

  function renderRadar() {
    const cx = 210;
    const cy = 170;
    const angles = [-90, -30, 30, 90, 150, 210];

    const polyPoints = (radius, scales) =>
      angles
        .map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const r = radius * (scales ? scales[i] : 1);
          return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
        })
        .join(" ");

    const dataPts = angles.map((deg, i) => {
      const rad = (deg * Math.PI) / 180;
      const r = 104 * HRM_MODULES[i].score;
      return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad),
        ox: cx + 104 * Math.cos(rad),
        oy: cy + 104 * Math.sin(rad)
      };
    });

    const labelPos = [
      { x: 210, y: 42, anchor: "middle" },
      { x: 316, y: 122, anchor: "start" },
      { x: 316, y: 226, anchor: "start" },
      { x: 210, y: 304, anchor: "middle" },
      { x: 104, y: 226, anchor: "end" },
      { x: 104, y: 122, anchor: "end" }
    ];

    const activePt = dataPts[activeModuleIdx];

    radarEl.innerHTML = `
      <defs>
        <linearGradient id="webRadarFill" x1="110" y1="70" x2="310" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--teal)" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="var(--rose)" stop-opacity="0.22"/>
        </linearGradient>
        <linearGradient id="webRadarStroke" x1="110" y1="70" x2="310" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--teal)"/>
          <stop offset="55%" stop-color="var(--gold)"/>
          <stop offset="100%" stop-color="var(--rose)"/>
        </linearGradient>
      </defs>

      <circle cx="${cx}" cy="${cy}" r="116" fill="none" stroke="var(--teal)" stroke-width="1" stroke-dasharray="4 7" opacity="0.28"/>
      <polygon points="${polyPoints(104)}" fill="none" stroke="var(--border-strong)" stroke-width="1.1"/>
      <polygon points="${polyPoints(70)}" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4"/>
      <polygon points="${polyPoints(36)}" fill="none" stroke="var(--border)" stroke-width="1"/>

      ${dataPts
        .map(
          (p) =>
            `<line x1="${cx}" y1="${cy}" x2="${p.ox.toFixed(1)}" y2="${p.oy.toFixed(1)}" stroke="var(--divider)" stroke-width="1"/>`
        )
        .join("")}

      <!-- Active spoke highlight -->
      <line x1="${cx}" y1="${cy}" x2="${activePt.x.toFixed(1)}" y2="${activePt.y.toFixed(1)}"
            stroke="var(--teal)" stroke-width="2" opacity="0.8"/>

      <polygon points="${polyPoints(
        104,
        HRM_MODULES.map((m) => m.score)
      )}" fill="url(#webRadarFill)" stroke="url(#webRadarStroke)" stroke-width="2.2" stroke-linejoin="round"/>

      ${dataPts
        .map((p, i) => {
          const m = HRM_MODULES[i];
          const lp = labelPos[i];
          const isActive = i === activeModuleIdx;
          return `
            <g class="radar-node-group${isActive ? " active" : ""}" data-idx="${i}" tabindex="0" role="button" aria-label="查看${m.radarLabel}">
              <circle class="node-ring" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isActive ? 13 : 9}" fill="${m.colorVar}"/>
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isActive ? 5.8 : 4.5}" fill="${m.colorVar}" stroke="var(--surface-2)" stroke-width="2"/>
              <text x="${lp.x}" y="${lp.y}" text-anchor="${lp.anchor}">${m.radarLabel}</text>
            </g>
          `;
        })
        .join("")}

      <circle cx="${cx}" cy="${cy}" r="30" fill="var(--surface)" stroke="var(--teal)" stroke-width="1.5"/>
      <text x="${cx}" y="${cy + 2}" text-anchor="middle" font-size="17" font-weight="800" fill="var(--text-1)">120+</text>
      <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="8" font-weight="700" letter-spacing="1" fill="var(--teal)" font-family="var(--font-mono)">FILES</text>
    `;

    radarEl.querySelectorAll(".radar-node-group").forEach((node) => {
      const idx = Number(node.dataset.idx);
      node.addEventListener("click", () => selectModule(idx));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectModule(idx);
        }
      });
    });
  }

  function selectModule(idx) {
    activeModuleIdx = idx;
    renderTabs();
    renderDetail();
    renderRadar();
  }

  selectModule(0);

  // =========================================================================
  // 5. Filterable Projects Grid
  // =========================================================================
  const filterBtns = document.querySelectorAll("#projectFilters .filter-btn");
  const projectCards = document.querySelectorAll("#projectsGrid .project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      projectCards.forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // =========================================================================
  // 6. One-Click Email Copy + Toast
  // =========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = "✦ " + msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast("已复制邮箱：" + email);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast("已复制邮箱：" + email);
      }
    });
  });

  // =========================================================================
  // 7. Subtle Interactive Moonlight Starfield Canvas
  // =========================================================================
  const canvas = document.getElementById("moonlight-canvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let particles = [];
  const pointer = { x: -9999, y: -9999 };

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(56, Math.max(24, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: count }, (_, idx) => ({
      x: ((idx * 173.3) % 1) * width + Math.random() * 40,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.14,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);
    const isDark = currentTheme === "dark";
    const baseColor = isDark ? "236, 240, 232" : "29, 104, 125";
    const lineColor = isDark ? "75, 192, 212" : "29, 104, 125";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!reduceMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      const twinkle = 0.5 + 0.5 * Math.sin(t * 0.0012 + p.phase);
      const alpha = (isDark ? 0.14 + twinkle * 0.32 : 0.08 + twinkle * 0.16).toFixed(3);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseColor}, ${alpha})`;
      ctx.fill();

      // Subtle pointer proximity filament
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        const la = ((1 - dist / 130) * (isDark ? 0.22 : 0.14)).toFixed(3);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.strokeStyle = `rgba(${lineColor}, ${la})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    if (!reduceMotion) {
      requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener("pointerleave", () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  resizeCanvas();
  requestAnimationFrame(drawFrame);
})();
