(() => {
  "use strict";

  const SKILL_DATA = [
    {
      name: "Python",
      short: "PY",
      category: "core",
      desc: "Clean scripting, algorithmic problem solving, data processing, and backend automation."
    },
    {
      name: "HTML",
      short: "H5",
      category: "frontend",
      desc: "Semantic HTML5 markup, accessible landmarks, SEO-friendly structure, and responsive forms."
    },
    {
      name: "CSS",
      short: "C3",
      category: "frontend",
      desc: "Modern Grid & Flexbox layouts, 3D transforms, keyframe motion, and dark/light design tokens."
    },
    {
      name: "JavaScript",
      short: "JS",
      category: "frontend",
      desc: "Interactive UI behavior, ES6+ logic, async APIs, and dynamic 3D canvas rendering."
    },
    {
      name: "Node.js",
      short: "NJ",
      category: "backend",
      desc: "Event-driven server runtime, modular backend services, and scalable JavaScript tooling."
    },
    {
      name: "Express.js",
      short: "EX",
      category: "backend",
      desc: "RESTful API routing, middleware architecture, request validation, and JSON endpoints."
    },
    {
      name: "SQL",
      short: "DB",
      category: "backend",
      desc: "Relational schema design, joins, aggregations, filtering, and structured CRUD operations."
    },
    {
      name: "Aptitude",
      short: "AQ",
      category: "core",
      desc: "Quantitative reasoning, logical analysis, pattern recognition, and structured debugging."
    }
  ];

  const PROJECT_DETAILS = {
    portfolio: {
      tag: "Frontend & 3D Graphics",
      title: "Interactive 3D Developer Portfolio",
      desc: "A custom zero-dependency 3D portfolio built with semantic HTML, modern CSS 3D transforms, and a real-time interactive 3D canvas engine featuring dark/light theming.",
      highlights: [
        "Default dark theme with instant, persistent Light / Dark theme switching.",
        "Real-time 3D wireframe polyhedra, orbital rings, and interactive 3D skill sphere.",
        "Dedicated voice call and live WhatsApp message composer sections for 7660948891."
      ],
      tech: ["HTML", "CSS", "JavaScript", "3D Canvas"]
    },
    taskhub: {
      tag: "Full-Stack Architecture",
      title: "Task & Student Workflow API Hub",
      desc: "A full-stack CRUD and workflow management concept pairing a responsive frontend dashboard with a Node.js + Express.js backend and SQL relational database.",
      highlights: [
        "Modular Express.js REST routes with structured validation and clean JSON responses.",
        "Normalized SQL tables for users, tasks, statuses, and priority filtering.",
        "Responsive HTML/CSS/JavaScript client with fast optimistic UI updates."
      ],
      tech: ["Node.js", "Express.js", "SQL", "JavaScript"]
    },
    aptitude: {
      tag: "Python + SQL + Logic",
      title: "Aptitude & Query Practice Workbench",
      desc: "An analytical practice platform designed to sharpen quantitative aptitude and SQL querying through timed challenges and automated Python scoring.",
      highlights: [
        "Python-based question bank processor and accuracy/speed evaluation scripts.",
        "SQL query drills covering joins, grouping, subqueries, and constraints.",
        "Clean dashboard UI built with HTML, CSS, and interactive JavaScript timers."
      ],
      tech: ["Python", "SQL", "HTML/CSS", "Aptitude"]
    }
  };

  function getThemeColors() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return isLight
      ? {
          particle: "rgba(2, 132, 199, ",
          line: "rgba(79, 70, 229, ",
          wirePrimary: "rgba(2, 132, 199, 0.34)",
          wireSecondary: "rgba(79, 70, 229, 0.28)",
          ring: "rgba(13, 148, 136, 0.28)",
          coreGlow: "rgba(2, 132, 199, 0.14)",
          nodeBg: "rgba(255, 255, 255, 0.92)",
          nodeBorder: "rgba(2, 132, 199, 0.55)",
          nodeText: "#0f172a",
          nodeActiveBg: "#0284c7",
          nodeActiveText: "#ffffff",
          sphereWire: "rgba(15, 23, 42, 0.1)"
        }
      : {
          particle: "rgba(56, 189, 248, ",
          line: "rgba(129, 140, 248, ",
          wirePrimary: "rgba(56, 189, 248, 0.42)",
          wireSecondary: "rgba(129, 140, 248, 0.34)",
          ring: "rgba(45, 212, 191, 0.32)",
          coreGlow: "rgba(56, 189, 248, 0.18)",
          nodeBg: "rgba(15, 23, 42, 0.88)",
          nodeBorder: "rgba(56, 189, 248, 0.55)",
          nodeText: "#f1f5f9",
          nodeActiveBg: "#38bdf8",
          nodeActiveText: "#060913",
          sphereWire: "rgba(148, 163, 184, 0.14)"
        };
  }

  function rotatePoint3D(p, rx, ry, rz) {
    let { x, y, z } = p;
    // Rotate X
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    let y1 = y * cosX - z * sinX;
    let z1 = y * sinX + z * cosX;
    y = y1;
    z = z1;

    // Rotate Y
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    let x2 = x * cosY + z * sinY;
    let z2 = -x * sinY + z * cosY;
    x = x2;
    z = z2;

    // Rotate Z
    if (rz) {
      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x3 = x * cosZ - y * sinZ;
      const y3 = x * sinZ + y * cosZ;
      x = x3;
      y = y3;
    }

    return { x, y, z };
  }

  function createIcosahedronGeometry(radius) {
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];

    const vertices = rawVertices.map(([vx, vy, vz]) => {
      const len = Math.hypot(vx, vy, vz);
      return {
        x: (vx / len) * radius,
        y: (vy / len) * radius,
        z: (vz / len) * radius
      };
    });

    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
    ];

    const edgeSet = new Set();
    const edges = [];
    for (const [a, b, c] of faces) {
      for (const [u, v] of [[a, b], [b, c], [c, a]]) {
        const key = u < v ? `${u}-${v}` : `${v}-${u}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push([u, v]);
        }
      }
    }
    return { vertices, edges };
  }

  function createOctahedronGeometry(radius) {
    const vertices = [
      { x: radius, y: 0, z: 0 },
      { x: -radius, y: 0, z: 0 },
      { x: 0, y: radius, z: 0 },
      { x: 0, y: -radius, z: 0 },
      { x: 0, y: 0, z: radius },
      { x: 0, y: 0, z: -radius }
    ];
    const edges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];
    return { vertices, edges };
  }

  function initBackground3DScene() {
    const canvas = document.getElementById("bg-3d-canvas");
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const ico = createIcosahedronGeometry(165);
    const oct = createOctahedronGeometry(95);

    const particleCount = 110;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 950,
      y: (Math.random() - 0.5) * 700,
      z: (Math.random() - 0.5) * 700,
      size: 1.4 + Math.random() * 2.2
    }));

    let rotX = 0.28;
    let rotY = 0.4;
    let velX = 0.0012;
    let velY = 0.0026;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pulseEnergy = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", (e) => {
      targetMouseX = (e.clientX / width - 0.5) * 2;
      targetMouseY = (e.clientY / height - 0.5) * 2;
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        rotY += dx * 0.0055;
        rotX += dy * 0.0055;
        velY = dx * 0.0008;
        velX = dy * 0.0008;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      }
    });

    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    });

    window.addEventListener("pointerup", () => {
      isDragging = false;
    });

    function project(p, cx, cy, fov) {
      const scale = fov / (fov + p.z + 320);
      return {
        x: cx + p.x * scale,
        y: cy + p.y * scale,
        scale,
        z: p.z
      };
    }

    function drawWireframe(geom, rx, ry, rz, cx, cy, fov, strokeStyle, lineWidth, scaleFactor = 1) {
      const projected = geom.vertices.map((v) => {
        const scaled = {
          x: v.x * scaleFactor,
          y: v.y * scaleFactor,
          z: v.z * scaleFactor
        };
        const r = rotatePoint3D(scaled, rx, ry, rz);
        return project(r, cx, cy, fov);
      });

      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      for (const [i, j] of geom.edges) {
        const a = projected[i];
        const b = projected[j];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    }

    function drawOrbitRing(radius, rx, ry, cx, cy, fov, color) {
      const steps = 48;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const angle = (i / steps) * Math.PI * 2;
        const pt = rotatePoint3D(
          { x: Math.cos(angle) * radius, y: 0, z: Math.sin(angle) * radius },
          rx,
          ry,
          0
        );
        const p = project(pt, cx, cy, fov);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let time = 0;

    function animate() {
      const colors = getThemeColors();
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      if (!prefersReduced && !isDragging) {
        rotX += velX;
        rotY += velY;
        velX = velX * 0.96 + 0.0011 * 0.04;
        velY = velY * 0.96 + 0.0025 * 0.04;
      }

      if (pulseEnergy > 0.002) {
        pulseEnergy *= 0.94;
      } else {
        pulseEnergy = 0;
      }

      time += 0.015;
      const scrollRatio = window.scrollY / Math.max(document.body.scrollHeight - height, 1);
      const centerX = width > 900 ? width * 0.72 - scrollRatio * width * 0.34 : width * 0.5;
      const centerY = height * 0.48;
      const fov = 560;

      const camRx = rotX + mouseY * 0.25 + scrollRatio * 1.1;
      const camRy = rotY + mouseX * 0.35 + scrollRatio * 1.4;

      // Central ambient radial glow
      const radial = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 260 + pulseEnergy * 90);
      radial.addColorStop(0, colors.coreGlow);
      radial.addColorStop(1, "transparent");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Draw 3D starfield particles
      const projectedParticles = [];
      for (const pt of particles) {
        const rotated = rotatePoint3D(pt, camRx * 0.35, camRy * 0.35, 0);
        const p = project(rotated, width * 0.5, height * 0.5, fov);
        if (p.scale > 0.12) {
          projectedParticles.push(p);
          const alpha = Math.min(0.85, Math.max(0.15, p.scale * 0.65));
          ctx.fillStyle = `${colors.particle}${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pt.size * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Connect nearby 3D particles
      ctx.lineWidth = 0.75;
      for (let i = 0; i < projectedParticles.length; i++) {
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const a = projectedParticles[i];
          const b = projectedParticles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.22;
            ctx.strokeStyle = `${colors.line}${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw 3D nested geometric cores & orbital rings
      const boostScale = 1 + pulseEnergy * 0.22;
      drawOrbitRing(225 * boostScale, camRx + 0.7, camRy * 0.8 + time * 0.2, centerX, centerY, fov, colors.ring);
      drawOrbitRing(265 * boostScale, camRx - 0.8, -camRy * 0.6 - time * 0.15, centerX, centerY, fov, colors.wireSecondary);
      drawWireframe(ico, camRx, camRy, time * 0.1, centerX, centerY, fov, colors.wirePrimary, 1.35, boostScale);
      drawWireframe(oct, -camRx * 1.2, -camRy * 1.3, -time * 0.2, centerX, centerY, fov, colors.wireSecondary, 1.15, boostScale);

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    return () => {
      pulseEnergy = 1;
      velY += 0.045;
      velX += 0.015;
    };
  }

  function initSkillsSphere() {
    const canvas = document.getElementById("skills-sphere-canvas");
    const inspectorName = document.getElementById("inspector-name");
    const inspectorDesc = document.getElementById("inspector-desc");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let size = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      size = Math.max(240, Math.min(rect.width, 360));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    // Fibonacci distribution on sphere
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodes = SKILL_DATA.map((skill, idx) => {
      const y = 1 - (idx / (SKILL_DATA.length - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx;
      return {
        ...skill,
        base: {
          x: Math.cos(theta) * radiusAtY,
          y,
          z: Math.sin(theta) * radiusAtY
        },
        screenX: 0,
        screenY: 0,
        hitR: 28
      };
    });

    let rx = 0.25;
    let ry = 0.35;
    let vx = 0.002;
    let vy = 0.006;
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let activeSkillName = "JavaScript";

    function highlightCard(skillName) {
      activeSkillName = skillName;
      const found = SKILL_DATA.find((s) => s.name === skillName);
      if (found && inspectorName && inspectorDesc) {
        inspectorName.textContent = found.name;
        inspectorDesc.textContent = found.desc;
      }

      document.querySelectorAll(".skill-card").forEach((card) => {
        card.classList.toggle("highlighted", card.dataset.skill === skillName);
      });
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      ry += dx * 0.01;
      rx += dy * 0.01;
      vy = dx * 0.0014;
      vx = dy * 0.0014;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    canvas.addEventListener("click", (e) => {
      if (moved) return;
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      let closest = null;
      let minDist = Infinity;
      for (const n of nodes) {
        const d = Math.hypot(clickX - n.screenX, clickY - n.screenY);
        if (d < n.hitR && d < minDist) {
          minDist = d;
          closest = n;
        }
      }
      if (closest) {
        highlightCard(closest.name);
      }
    });

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function renderSphere() {
      const colors = getThemeColors();
      ctx.clearRect(0, 0, size, size);

      if (!dragging && !prefersReduced) {
        rx += vx;
        ry += vy;
        vx = vx * 0.96 + 0.0015 * 0.04;
        vy = vy * 0.96 + 0.006 * 0.04;
      }

      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.34;
      const fov = 420;

      // Sphere wireframe guide circles
      ctx.strokeStyle = colors.sphereWire;
      ctx.lineWidth = 1;
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        const tilt = (ring * Math.PI) / 3;
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          const p3 = rotatePoint3D(
            { x: Math.cos(a) * radius, y: Math.sin(a) * radius * Math.cos(tilt), z: Math.sin(a) * radius * Math.sin(tilt) },
            rx,
            ry,
            0
          );
          const sc = fov / (fov + p3.z + 200);
          const sx = cx + p3.x * sc;
          const sy = cy + p3.y * sc;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // Project & depth-sort skill nodes
      const projected = nodes
        .map((node) => {
          const p3 = rotatePoint3D(
            { x: node.base.x * radius, y: node.base.y * radius, z: node.base.z * radius },
            rx,
            ry,
            0
          );
          const scale = fov / (fov + p3.z + 200);
          return {
            node,
            x: cx + p3.x * scale,
            y: cy + p3.y * scale,
            z: p3.z,
            scale
          };
        })
        .sort((a, b) => a.z - b.z);

      for (const item of projected) {
        item.node.screenX = item.x;
        item.node.screenY = item.y;

        const isActive = item.node.name === activeSkillName;
        const depthNorm = (item.z + radius) / (2 * radius); // 0 back .. 1 front
        const alpha = Math.max(0.32, Math.min(1, 0.35 + depthNorm * 0.7));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `600 ${Math.round(12 * (0.78 + depthNorm * 0.35))}px "Space Grotesk", sans-serif`;
        const textWidth = ctx.measureText(item.node.name).width;
        const pillW = textWidth + 24;
        const pillH = 30;
        const pillX = item.x - pillW / 2;
        const pillY = item.y - pillH / 2;

        ctx.fillStyle = isActive ? colors.nodeActiveBg : colors.nodeBg;
        ctx.strokeStyle = isActive ? colors.nodeActiveBg : colors.nodeBorder;
        ctx.lineWidth = isActive ? 2 : 1.2;

        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, 15);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isActive ? colors.nodeActiveText : colors.nodeText;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.node.name, item.x, item.y + 0.5);
        ctx.restore();
      }

      requestAnimationFrame(renderSphere);
    }

    requestAnimationFrame(renderSphere);

    // Sync clicking skill cards -> sphere highlight
    document.querySelectorAll(".skill-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (card.dataset.skill) highlightCard(card.dataset.skill);
      });
    });
  }

  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const themeLabel = document.getElementById("theme-label");
    if (!toggleBtn) return;

    function syncUI(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (themeLabel) {
        themeLabel.textContent = theme === "dark" ? "Dark" : "Light";
      }
      toggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    const initial = document.documentElement.getAttribute("data-theme") || "dark";
    syncUI(initial);

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      syncUI(next);
      try {
        localStorage.setItem("snh-theme", next);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  function initTiltCards() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || coarsePointer) return;

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      const maxTilt = Number(card.getAttribute("data-tilt-max") || 10);

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;

        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initSkillFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".skill-card");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        buttons.forEach((b) => b.classList.toggle("active", b === btn));

        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }

  function initProjectModal() {
    const backdrop = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const modalTag = document.getElementById("modal-tag");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalHighlights = document.getElementById("modal-highlights");
    const modalTech = document.getElementById("modal-tech");

    if (!backdrop) return;

    function closeModal() {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll(".project-modal-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const key = trigger.dataset.project;
        const info = PROJECT_DETAILS[key];
        if (!info) return;

        modalTag.textContent = info.tag;
        modalTitle.textContent = info.title;
        modalDesc.textContent = info.desc;

        modalHighlights.innerHTML = "";
        info.highlights.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          modalHighlights.appendChild(li);
        });

        modalTech.innerHTML = "";
        info.tech.forEach((t) => {
          const span = document.createElement("span");
          span.textContent = t;
          modalTech.appendChild(span);
        });

        backdrop.classList.add("open");
        backdrop.setAttribute("aria-hidden", "false");
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
      }
    });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function initCopyButtons() {
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy || "";
        const label = btn.dataset.label || "Text";
        try {
          await navigator.clipboard.writeText(value);
          showToast(`${label} copied: ${value}`);
        } catch (err) {
          showToast(`${label}: ${value}`);
        }
      });
    });
  }

  function initWhatsAppComposer() {
    const input = document.getElementById("wa-quick-msg");
    const link = document.getElementById("wa-launch-link");
    if (!input || !link) return;

    function updateHref() {
      const msg = input.value.trim() || "Hi Shaik Nagur Hussain, I would like to connect.";
      link.href = `https://wa.me/917660948891?text=${encodeURIComponent(msg)}`;
    }

    input.addEventListener("input", updateHref);
    updateHref();
  }

  function initNavigationAndReveal() {
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const progressBar = document.getElementById("scroll-progress-bar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main > section[id]");

    if (menuToggle && drawer) {
      menuToggle.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
      });

      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
          drawer.setAttribute("aria-hidden", "true");
        });
      });
    }

    // Reveal observer
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    // Active section & scroll progress
    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      if (progressBar) {
        progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      let currentId = "home";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 160) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    const triggerPulse = initBackground3DScene();
    const pulseBtn = document.getElementById("pulse-3d-btn");
    if (pulseBtn && triggerPulse) {
      pulseBtn.addEventListener("click", triggerPulse);
    }
    initSkillsSphere();
    initTiltCards();
    initSkillFilters();
    initProjectModal();
    initCopyButtons();
    initWhatsAppComposer();
    initNavigationAndReveal();
  });
})();
