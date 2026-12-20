/* ============================================================
   WARSTWA — interaktywne narzędzia (canvas)
   ============================================================ */
(function () {
  const L = window.WL || ((pl) => pl);
  const BLEND_MODES = [
    ["normal", "Normal", L("Krycie — nakłada kolor bez mieszania z tłem.", "Opacity — lays color without blending with the background.")],
    ["multiply", "Multiply", L("Ciemno i gęsto — cienie, tekstury, kolorowanie lineartu.", "Dark and dense — shadows, textures, coloring line art.")],
    ["screen", "Screen", L("Rozjaśnia — światło, mgła, bliki, dym.", "Brightens — light, fog, glints, smoke.")],
    ["overlay", "Overlay", L("Kontrast — wzmacnia i cienie, i światła. Uniwersalny.", "Contrast — strengthens both shadows and highlights. Versatile.")],
    ["soft-light", "Soft Light", L("Subtelny kontrast, jak miękkie światło studyjne.", "Subtle contrast, like soft studio light.")],
    ["difference", "Difference", L("Inwersja różnic — efekt graficzny, nie fotograficzny.", "Difference inversion — a graphic effect, not a photographic one.")],
    ["color-dodge", "Color Dodge", L("Bardzo mocne rozjaśnienie — tylko punktowo.", "Very strong brightening — use only as an accent.")]
  ];

  const PALETTE = ["#ffb37a", "#f2a3c0", "#9a7bff", "#7ee0c3", "#f4f2ed"];

  function seeded(seed) {
    let a = seed >>> 0;
    return function () {
      a += 0x6d2b79f5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  function hexToRgba(hex, alpha) {
    const v = hex.replace("#", "");
    const r = parseInt(v.substring(0, 2), 16);
    const g = parseInt(v.substring(2, 4), 16);
    const b = parseInt(v.substring(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  /* ---------- proceduralna scena ---------- */

  function drawScene(ctx, w, h) {
    const rnd = seeded(42);

    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.66);
    sky.addColorStop(0, "#0c1428");
    sky.addColorStop(0.34, "#342749");
    sky.addColorStop(0.64, "#8f4e56");
    sky.addColorStop(0.86, "#dc8b63");
    sky.addColorStop(1, "#f5b47d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 90; i++) {
      const x = rnd() * w;
      const y = rnd() * h * 0.42;
      const r = rnd() * 1.3 + 0.2;
      ctx.fillStyle = "rgba(255,255,255," + (0.12 + rnd() * 0.5) + ")";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const sx = w * 0.65;
    const sy = h * 0.54;
    const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, w * 0.36);
    glow.addColorStop(0, "rgba(255,240,205,0.92)");
    glow.addColorStop(0.06, "rgba(255,216,168,0.8)");
    glow.addColorStop(0.35, "rgba(255,160,116,0.22)");
    glow.addColorStop(1, "rgba(255,120,90,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.beginPath();
    ctx.arc(sx, sy, w * 0.031, 0, Math.PI * 2);
    ctx.fillStyle = "#ffefd0";
    ctx.fill();

    function ridge(baseY, amp, color, seed, offset) {
      const r2 = seeded(seed);
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, baseY);
      const steps = 12;
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const y = baseY - Math.abs(Math.sin(i * 1.17 + offset)) * amp * 0.55 - r2() * amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    ridge(h * 0.56, h * 0.11, "rgba(74,72,101,0.75)", 3, 0.4);
    ridge(h * 0.6, h * 0.13, "#2c344f", 8, 1.2);
    ridge(h * 0.64, h * 0.09, "#1b2438", 15, 2.1);

    const lake = ctx.createLinearGradient(0, h * 0.63, 0, h);
    lake.addColorStop(0, "#5b4355");
    lake.addColorStop(0.2, "#382f47");
    lake.addColorStop(1, "#10131f");
    ctx.fillStyle = lake;
    ctx.fillRect(0, h * 0.63, w, h * 0.37);

    const reflex = ctx.createLinearGradient(0, h * 0.63, 0, h);
    reflex.addColorStop(0, "rgba(255,190,130,0.55)");
    reflex.addColorStop(0.5, "rgba(230,140,110,0.16)");
    reflex.addColorStop(1, "rgba(200,120,100,0)");
    ctx.fillStyle = reflex;
    ctx.beginPath();
    ctx.moveTo(sx - w * 0.08, h * 0.63);
    ctx.lineTo(sx + w * 0.08, h * 0.63);
    ctx.lineTo(sx + w * 0.16, h);
    ctx.lineTo(sx - w * 0.16, h);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 16; i++) {
      const y = h * (0.66 + rnd() * 0.32);
      const len = w * (0.02 + rnd() * 0.09);
      const x = sx + (rnd() - 0.5) * w * 0.3;
      ctx.strokeStyle = "rgba(255,210,170," + (0.05 + rnd() * 0.2) + ")";
      ctx.lineWidth = 1 + rnd() * 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y);
      ctx.stroke();
    }

    const fore = ctx.createLinearGradient(0, h * 0.82, 0, h);
    fore.addColorStop(0, "#0c1019");
    fore.addColorStop(1, "#06080d");
    ctx.fillStyle = fore;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.86);
    ctx.quadraticCurveTo(w * 0.24, h * 0.8, w * 0.42, h * 0.88);
    ctx.quadraticCurveTo(w * 0.68, h * 0.96, w, h * 0.85);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(10,12,18,0.9)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const bx = w * (0.18 + i * 0.07);
      const by = h * (0.3 + i * 0.025);
      ctx.beginPath();
      ctx.moveTo(bx - 6, by);
      ctx.quadraticCurveTo(bx - 2, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 2, by - 4, bx + 6, by);
      ctx.stroke();
    }
  }

  function drawOverlay(ctx, w, h) {
    const rnd = seeded(11);

    let g = ctx.createRadialGradient(w * 0.18, h * 0.28, 0, w * 0.18, h * 0.28, w * 0.46);
    g.addColorStop(0, "rgba(154,123,255,0.95)");
    g.addColorStop(0.45, "rgba(120,95,240,0.45)");
    g.addColorStop(1, "rgba(120,95,240,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    g = ctx.createRadialGradient(w * 0.82, h * 0.76, 0, w * 0.82, h * 0.76, w * 0.36);
    g.addColorStop(0, "rgba(126,224,195,0.8)");
    g.addColorStop(0.5, "rgba(80,200,180,0.3)");
    g.addColorStop(1, "rgba(80,200,180,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.lineCap = "round";
    for (let i = 0; i < 7; i++) {
      const y = h * (0.18 + i * 0.1);
      ctx.beginPath();
      ctx.moveTo(w * (0.05 + rnd() * 0.12), y);
      ctx.bezierCurveTo(w * 0.3, y - 50 + rnd() * 90, w * 0.62, y - 60 + rnd() * 100, w * (0.88 + rnd() * 0.08), y - 20);
      ctx.strokeStyle = i % 3 === 0 ? "rgba(255,179,122,0.5)" : "rgba(255,255,255," + (0.08 + rnd() * 0.16) + ")";
      ctx.lineWidth = 6 + rnd() * 26;
      ctx.stroke();
    }

    for (let i = 0; i < 26; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 2 + rnd() * 14;
      ctx.fillStyle = "rgba(255,245,230," + (0.05 + rnd() * 0.22) + ")";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ---------- tryby mieszania ---------- */

  function mountBlend(root, opts) {
    opts = opts || {};
    const W = 900, H = 500;
    const base = makeCanvas(W, H);
    const overlay = makeCanvas(W, H);
    drawScene(base.getContext("2d"), W, H);
    drawOverlay(overlay.getContext("2d"), W, H);

    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="demo-canvas"><canvas class="bt-canvas"></canvas></div>' +
        '<div class="blend-modes" role="group" aria-label="' + L("Tryb mieszania", "Blend mode") + '">' +
          BLEND_MODES.map((m, i) => '<button type="button" data-mode="' + m[0] + '"' + (i === 3 ? ' class="is-active"' : "") + '>' + m[1] + "</button>").join("") +
        "</div>" +
        '<div class="demo-readout"><span data-role="desc">' + BLEND_MODES[3][2] + '</span><span class="formula" data-role="formula">overlay</span></div>' +
        '<div class="control-row" style="margin-top:14px"><label>' + L("Krycie warstwy", "Layer opacity") + '</label><span class="val" data-role="oval">75%</span></div>' +
        '<input type="range" min="10" max="100" value="75" data-role="opacity" aria-label="' + L("Krycie warstwy", "Layer opacity") + '">' +
      "</div>";

    const canvas = root.querySelector(".bt-canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    let mode = "overlay";
    let opacity = 0.75;

    function render() {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.drawImage(base, 0, 0);
      ctx.globalCompositeOperation = mode;
      ctx.globalAlpha = opacity;
      ctx.drawImage(overlay, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    root.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        root.querySelectorAll("[data-mode]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        mode = btn.dataset.mode;
        const found = BLEND_MODES.filter(function (m) { return m[0] === mode; })[0];
        root.querySelector('[data-role="desc"]').textContent = found[2];
        root.querySelector('[data-role="formula"]').textContent = mode;
        render();
      });
    });

    const opacityInput = root.querySelector('[data-role="opacity"]');
    opacityInput.addEventListener("input", function () {
      opacity = Number(opacityInput.value) / 100;
      root.querySelector('[data-role="oval"]').textContent = opacityInput.value + "%";
      render();
    });

    render();
  }

  /* ---------- poziomy ---------- */

  function mountLevels(root) {
    const W = 900, H = 470;
    const src = makeCanvas(W, H);
    drawScene(src.getContext("2d"), W, H);
    const srcCtx = src.getContext("2d");
    const srcData = srcCtx.getImageData(0, 0, W, H).data;

    const hist = new Array(256).fill(0);
    for (let i = 0; i < srcData.length; i += 4) {
      const v = Math.round(0.2126 * srcData[i] + 0.7152 * srcData[i + 1] + 0.0722 * srcData[i + 2]);
      hist[v]++;
    }
    const histMax = Math.max.apply(null, hist);

    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="demo-canvas"><canvas class="lv-canvas"></canvas></div>' +
        '<canvas class="lv-hist" width="900" height="54" aria-hidden="true"></canvas>' +
        '<div class="control-row"><label>' + L("Czarny punkt", "Black point") + '</label><span class="val" data-role="bv">0</span></div>' +
        '<input type="range" min="0" max="110" value="0" data-role="black" aria-label="' + L("Czarny punkt", "Black point") + '">' +
        '<div class="control-row"><label>' + L("Biały punkt", "White point") + '</label><span class="val" data-role="wv">255</span></div>' +
        '<input type="range" min="140" max="255" value="255" data-role="white" aria-label="' + L("Biały punkt", "White point") + '">' +
        '<div class="control-row"><label>' + L("Gamma (półcienie)", "Gamma (midtones)") + '</label><span class="val" data-role="gv">1.00</span></div>' +
        '<input type="range" min="40" max="220" value="100" data-role="gamma" aria-label="Gamma">' +
        '<div class="mode-note" data-role="lvn">' + L("Poziomy rozciągają zakres tonalny. Czarne i białe punkty wyznaczają granice, gamma steruje jasnością półcieni.", "Levels stretch the tonal range. The black and white points set the boundaries, gamma controls midtone brightness.") + '</div>' +
      "</div>";

    const canvas = root.querySelector(".lv-canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const imageData = ctx.createImageData(W, H);

    const hc = root.querySelector(".lv-hist");
    const hctx = hc.getContext("2d");
    function drawHist() {
      hctx.clearRect(0, 0, hc.width, hc.height);
      hctx.fillStyle = "rgba(255,255,255,0.03)";
      hctx.fillRect(0, 0, hc.width, hc.height);
      for (let i = 0; i < 256; i++) {
        const bh = Math.pow(hist[i] / histMax, 0.45) * (hc.height - 6);
        hctx.fillStyle = i < 4 || i > 250 ? "rgba(255,255,255,0.5)" : "rgba(163,169,184,0.55)";
        hctx.fillRect(i * (hc.width / 256), hc.height - bh, hc.width / 256 - 0.4, bh);
      }
    }
    drawHist();

    let black = 0, white = 255, gamma = 1;

    function render() {
      const lut = new Uint8ClampedArray(256);
      for (let i = 0; i < 256; i++) {
        let t = (i - black) / (white - black);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        t = Math.pow(t, 1 / gamma);
        lut[i] = Math.round(t * 255);
      }
      for (let i = 0; i < srcData.length; i += 4) {
        imageData.data[i] = lut[srcData[i]];
        imageData.data[i + 1] = lut[srcData[i + 1]];
        imageData.data[i + 2] = lut[srcData[i + 2]];
        imageData.data[i + 3] = srcData[i + 3];
      }
      ctx.putImageData(imageData, 0, 0);
    }

    const bEl = root.querySelector('[data-role="black"]');
    const wEl = root.querySelector('[data-role="white"]');
    const gEl = root.querySelector('[data-role="gamma"]');

    bEl.addEventListener("input", function () {
      black = Number(bEl.value);
      if (black > white - 12) { white = Math.min(255, black + 12); wEl.value = white; root.querySelector('[data-role="wv"]').textContent = white; }
      root.querySelector('[data-role="bv"]').textContent = black;
      render();
    });
    wEl.addEventListener("input", function () {
      white = Number(wEl.value);
      if (white < black + 12) { black = Math.max(0, white - 12); bEl.value = black; root.querySelector('[data-role="bv"]').textContent = black; }
      root.querySelector('[data-role="wv"]').textContent = white;
      render();
    });
    gEl.addEventListener("input", function () {
      gamma = Number(gEl.value) / 100;
      root.querySelector('[data-role="gv"]').textContent = gamma.toFixed(2);
      render();
    });

    render();
  }

  /* ---------- harmonia kolorów ---------- */

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    const to = function (v) { const n = Math.round((v + m) * 255); return ("0" + n.toString(16)).slice(-2); };
    return "#" + to(r) + to(g) + to(b);
  }

  function mountColor(root) {
    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="color-preview" data-role="preview"></div>' +
        '<div class="demo-readout"><strong data-role="hex">#5b7cfa</strong><span class="formula" data-role="hsl">hsl(228, 94%, 67%)</span></div>' +
        '<div class="control-row"><label>' + L("Odcień (Hue)", "Hue") + '</label><span class="val" data-role="hv">228°</span></div>' +
        '<input type="range" min="0" max="360" value="228" data-role="hue" class="hue-range" aria-label="' + L("Odcień", "Hue") + '">' +
        '<div class="control-row"><label>' + L("Nasycenie", "Saturation") + '</label><span class="val" data-role="sv">94%</span></div>' +
        '<input type="range" min="8" max="100" value="94" data-role="sat" aria-label="' + L("Nasycenie", "Saturation") + '">' +
        '<div class="control-row"><label>' + L("Jasność", "Lightness") + '</label><span class="val" data-role="lv">67%</span></div>' +
        '<input type="range" min="12" max="92" value="67" data-role="light" aria-label="' + L("Jasność", "Lightness") + '">' +
        '<div class="palette-groups" data-role="palettes"></div>' +
        '<div class="tool-help" data-role="status">' + L("Kliknij dowolną próbkę, aby skopiować jej wartość HEX.", "Click any swatch to copy its HEX value.") + '</div>' +
      "</div>";

    let hue = 228, sat = 94, light = 67;

    const preview = root.querySelector('[data-role="preview"]');
    const hexEl = root.querySelector('[data-role="hex"]');
    const hslEl = root.querySelector('[data-role="hsl"]');
    const status = root.querySelector('[data-role="status"]');
    const hueInput = root.querySelector('[data-role="hue"]');
    const satInput = root.querySelector('[data-role="sat"]');
    const lightInput = root.querySelector('[data-role="light"]');

    const schemes = [
      { name: L("Komplementarne", "Complementary"), offsets: [0, 180] },
      { name: L("Analogiczne", "Analogous"), offsets: [-30, -15, 0, 15, 30] },
      { name: L("Triadyczne", "Triadic"), offsets: [0, 120, 240] },
      { name: L("Rozdzielone", "Split-complementary"), offsets: [150, 0, 210] }
    ];

    function copyHex(hex) {
      const done = function () {
        status.textContent = L("Skopiowano ", "Copied ") + hex + L(" do schowka.", " to clipboard.");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(done).catch(function () {
          status.textContent = L("Skopiuj ręcznie: ", "Copy manually: ") + hex;
        });
      } else {
        status.textContent = L("Skopiuj ręcznie: ", "Copy manually: ") + hex;
      }
    }

    function render() {
      const base = hslToHex(hue, sat, light);
      preview.style.background = "linear-gradient(135deg, " + base + ", " + hslToHex(hue + 18, Math.max(10, sat - 12), Math.min(92, light + 8)) + ")";
      hexEl.textContent = base.toUpperCase();
      hslEl.textContent = "hsl(" + hue + ", " + sat + "%, " + light + "%)";
      root.querySelector('[data-role="hv"]').textContent = hue + "°";
      root.querySelector('[data-role="sv"]').textContent = sat + "%";
      root.querySelector('[data-role="lv"]').textContent = light + "%";
      hueInput.style.background = "linear-gradient(90deg, hsl(0,90%,60%), hsl(60,90%,60%), hsl(120,90%,60%), hsl(180,90%,60%), hsl(240,90%,60%), hsl(300,90%,60%), hsl(360,90%,60%))";
      satInput.style.background = "linear-gradient(90deg, hsl(" + hue + ",8%," + light + "%), hsl(" + hue + ",100%," + light + "%))";
      lightInput.style.background = "linear-gradient(90deg, #08090d, hsl(" + hue + "," + sat + "%,50%), #f4f2ed)";

      const wrap = root.querySelector('[data-role="palettes"]');
      wrap.innerHTML = schemes.map(function (s) {
        return '<div class="palette-group"><span class="pal-label">' + s.name + "</span><div class=\"swatches\">" + s.offsets.map(function (off) {
          const h2 = hue + off;
          const hex = hslToHex(h2, sat, off === 0 ? light : Math.max(24, Math.min(84, light + (off % 40) / 3)));
          return '<button type="button" class="swatch" data-hex="' + hex + '" style="background:' + hex + '" title="' + hex + '" aria-label="' + L("Kolor ", "Color ") + hex + '"><span class="sw-copy">' + L("Kopiuj", "Copy") + '</span></button>';
        }).join("") + "</div></div>";
      }).join("");

      wrap.querySelectorAll(".swatch").forEach(function (sw) {
        sw.addEventListener("click", function () { copyHex(sw.dataset.hex); });
      });
    }

    [hueInput, satInput, lightInput].forEach(function (input) {
      input.addEventListener("input", function () {
        hue = Number(hueInput.value);
        sat = Number(satInput.value);
        light = Number(lightInput.value);
        render();
      });
    });

    render();
  }

  /* ---------- pędzel ---------- */

  function mountBrush(root) {
    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="brush-toolbar">' +
          '<div class="brush-colors" role="group" aria-label="' + L("Kolor pędzla", "Brush color") + '">' +
            PALETTE.map(function (c, i) { return '<button type="button" class="brush-color' + (i === 0 ? " is-active" : "") + '" data-color="' + c + '" style="background:' + c + '" aria-label="' + L("Kolor ", "Color ") + c + '"></button>'; }).join("") +
          "</div>" +
          '<label class="tool-toggle"><input type="checkbox" data-role="symmetry"> ' + L("Symetria", "Symmetry") + '</label>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-role="clear">' + L("Wyczyść", "Clear") + '</button>' +
        "</div>" +
        '<div class="demo-canvas brush-canvas-wrap"><canvas class="br-canvas"></canvas></div>' +
        '<div class="brush-controls">' +
          '<div class="control-row"><label>' + L("Rozmiar pędzla", "Brush size") + '</label><span class="val" data-role="sizev">46 px</span></div>' +
          '<input type="range" min="6" max="140" value="46" data-role="size" aria-label="' + L("Rozmiar pędzla", "Brush size") + '">' +
          '<div class="control-row"><label>Flow</label><span class="val" data-role="flowv">48%</span></div>' +
          '<input type="range" min="4" max="100" value="48" data-role="flow" aria-label="Flow">' +
        "</div>" +
        '<div class="tool-help">' + L("Naciśnij i przeciągnij po płótnie. Rozmiar i krycie reagują na prędkość ruchu — im wolniej, tym gęstsza plama.", "Press and drag on the canvas. Size and opacity react to movement speed — the slower you move, the denser the mark.") + '</div>' +
      "</div>";

    const canvas = root.querySelector(".br-canvas");
    const W = 900, H = 520;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    let color = PALETTE[0];
    let size = 46;
    let flow = 0.48;
    let symmetry = false;
    let drawing = false;
    let last = null;

    function paintBackground() {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#0c0e15");
      g.addColorStop(0.55, "#111420");
      g.addColorStop(1, "#090a10");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,0.025)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, W * 0.7);
      vg.addColorStop(0, "rgba(255,255,255,0.015)");
      vg.addColorStop(1, "rgba(0,0,0,0.4)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    function stamp(x, y, pressure) {
      const r = Math.max(1.5, (size / 2) * (0.32 + pressure * 0.9));
      const alpha = Math.min(0.9, flow * (0.28 + pressure * 0.95));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, hexToRgba(color, alpha));
      g.addColorStop(0.5, hexToRgba(color, alpha * 0.72));
      g.addColorStop(1, hexToRgba(color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (pressure > 0.55) {
        ctx.fillStyle = hexToRgba(color, alpha * 0.28);
        ctx.beginPath();
        ctx.arc(x, y, r * 0.32, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function line(from, to) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const speed = Math.min(1, dist / 55);
      const pressure = Math.max(0.12, (to.p || 0.5) * (1 - speed * 0.55));
      const stepLen = Math.max(1.2, size * 0.1);
      const steps = Math.max(1, Math.ceil(dist / stepLen));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const x = from.x + dx * t;
        const y = from.y + dy * t;
        stamp(x, y, pressure);
        if (symmetry) stamp(W - x, y, pressure);
      }
    }

    function pointFromEvent(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) / rect.width * W,
        y: (e.clientY - rect.top) / rect.height * H,
        p: e.pointerType === "pen" ? e.pressure : 0.55
      };
    }

    canvas.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      const pt = pointFromEvent(e);
      stamp(pt.x, pt.y, pt.p);
      if (symmetry) stamp(W - pt.x, pt.y, pt.p);
      last = pt;
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      e.preventDefault();
      const pt = pointFromEvent(e);
      if (last) line(last, pt);
      last = pt;
    });

    function endStroke() {
      drawing = false;
      last = null;
    }
    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);
    canvas.addEventListener("pointerleave", function () { if (drawing) endStroke(); });

    root.querySelectorAll(".brush-color").forEach(function (b) {
      b.addEventListener("click", function () {
        root.querySelectorAll(".brush-color").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        color = b.dataset.color;
      });
    });

    root.querySelector('[data-role="symmetry"]').addEventListener("change", function (e) {
      symmetry = e.target.checked;
    });

    const sizeInput = root.querySelector('[data-role="size"]');
    sizeInput.addEventListener("input", function () {
      size = Number(sizeInput.value);
      root.querySelector('[data-role="sizev"]').textContent = size + " px";
    });

    const flowInput = root.querySelector('[data-role="flow"]');
    flowInput.addEventListener("input", function () {
      flow = Number(flowInput.value) / 100;
      root.querySelector('[data-role="flowv"]').textContent = flowInput.value + "%";
    });

    root.querySelector('[data-role="clear"]').addEventListener("click", function () {
      paintBackground();
    });

    paintBackground();

    const demo = [
      { c: 0, pts: [[130, 380, 0.9], [230, 310, 0.55], [340, 300, 0.35], [470, 250, 0.2]] },
      { c: 2, pts: [[620, 180, 0.35], [680, 260, 0.6], [730, 340, 0.8], [790, 450, 0.9]] },
      { c: 3, pts: [[380, 420, 0.4], [460, 380, 0.7], [540, 390, 0.5], [610, 430, 0.3]] }
    ];
    demo.forEach(function (stroke) {
      color = PALETTE[stroke.c];
      for (let i = 1; i < stroke.pts.length; i++) {
        const a = stroke.pts[i - 1], b = stroke.pts[i];
        const steps = 26;
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const x = a[0] + (b[0] - a[0]) * t;
          const y = a[1] + (b[1] - a[1]) * t;
          stamp(x, y, a[2] + (b[2] - a[2]) * t);
        }
      }
    });
    color = PALETTE[0];
  }

  const MOUNTERS = {
    blend: mountBlend,
    levels: mountLevels,
    color: mountColor,
    brush: mountBrush
  };

  window.WarstwaTools = {
    mount: function (el, id, opts) {
      if (!el || !MOUNTERS[id]) return;
      MOUNTERS[id](el, opts);
    },
    palette: PALETTE,
    blendModes: BLEND_MODES
  };
})();
