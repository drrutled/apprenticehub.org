// Story-sized (1080x1920) result cards for Instagram/TikTok/Snap, drawn on a canvas in the brand style.
const shareCardSize = { w: 1080, h: 1920 };
const shareCardFont = "Arial, Helvetica, sans-serif";
const shareCardHead = '"Arial Narrow", Impact, Arial, sans-serif';

function shareWrap(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; } else line = test;
  });
  if (line) lines.push(line);
  return lines;
}

// Shrinks the font until the text fits in maxLines, so long trade names never get cut off.
function shareFit(ctx, text, maxWidth, maxLines, startSize, weight, family) {
  let size = startSize;
  let lines;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    lines = shareWrap(ctx, text, maxWidth);
    size -= 4;
  } while (lines.length > maxLines && size > 28);
  return { lines, size: size + 4 };
}

function shareIconImage(svg) {
  return new Promise((resolve) => {
    if (!svg) { resolve(null); return; }
    const tinted = svg.replace(/currentColor/g, "#f4a900").replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"');
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(tinted)}`;
  });
}

function shareRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// opts: { kicker, emoji, big, bigSub, title, line, chips[], icon (svg), cta, path }
async function drawShareCard(opts) {
  const { w, h } = shareCardSize;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const pad = 90;
  const inner = w - pad * 2;

  ctx.fillStyle = "#171a1c";
  ctx.fillRect(0, 0, w, h);
  let g = ctx.createRadialGradient(w * 0.95, 0, 0, w * 0.95, 0, w * 1.1);
  g.addColorStop(0, "rgba(244,169,0,.42)");
  g.addColorStop(1, "rgba(244,169,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  g = ctx.createRadialGradient(0, h, 0, 0, h, w);
  g.addColorStop(0, "rgba(131,180,154,.22)");
  g.addColorStop(1, "rgba(131,180,154,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const icon = await shareIconImage(opts.icon);
  if (icon) {
    ctx.save();
    ctx.globalAlpha = 0.09;
    ctx.translate(w - 260, 560);
    ctx.rotate(-0.21);
    ctx.drawImage(icon, -380, -380, 760, 760);
    ctx.restore();
  }

  // Logo: skewed safety-yellow block with the A, then the wordmark.
  ctx.save();
  ctx.translate(pad, 120);
  ctx.transform(1, 0, -0.14, 1, 0, 0);
  ctx.fillStyle = "#f4a900";
  ctx.fillRect(0, 0, 84, 84);
  ctx.fillStyle = "#171a1c";
  ctx.font = `900 56px ${shareCardFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("A", 42, 46);
  ctx.restore();
  ctx.fillStyle = "#f3efe6";
  ctx.font = `800 44px ${shareCardFont}`;
  ctx.textBaseline = "middle";
  ctx.fillText("APPRENTICEHUB", pad + 116, 164);

  let y = 360;
  ctx.textBaseline = "alphabetic";
  if (opts.kicker) {
    ctx.fillStyle = "#f4a900";
    ctx.fillRect(pad, y - 16, 60, 6);
    ctx.font = `800 40px ${shareCardFont}`;
    ctx.fillText(opts.kicker.toUpperCase(), pad + 84, y);
    y += 120;
  }
  if (opts.emoji) {
    ctx.font = `150px ${shareCardFont}`;
    ctx.fillText(opts.emoji, pad, y + 110);
    y += 200;
  }
  if (opts.big) {
    ctx.fillStyle = "#f4a900";
    ctx.font = `900 300px ${shareCardHead}`;
    ctx.fillText(opts.big, pad - 8, y + 240);
    const bw = ctx.measureText(opts.big).width;
    if (opts.bigSub) {
      ctx.fillStyle = "#a9aaa5";
      ctx.font = `800 110px ${shareCardHead}`;
      ctx.fillText(opts.bigSub, pad + bw + 4, y + 240);
    }
    y += 320;
  }
  if (opts.title) {
    const fit = shareFit(ctx, opts.title.toUpperCase(), inner, 3, 104, 900, shareCardHead);
    ctx.fillStyle = "#f3efe6";
    fit.lines.forEach((l) => { y += fit.size * 0.98; ctx.fillText(l, pad, y); });
    y += 40;
  }
  if (opts.line) {
    ctx.fillStyle = "#d6d3cb";
    const fit = shareFit(ctx, opts.line, inner, 4, 46, 400, shareCardFont);
    fit.lines.forEach((l) => { y += fit.size * 1.35; ctx.fillText(l, pad, y); });
    y += 40;
  }
  if (opts.chips && opts.chips.length) {
    if (opts.chipsLabel) {
      ctx.fillStyle = "#f4a900";
      ctx.font = `800 34px ${shareCardFont}`;
      y += 30;
      ctx.fillText(opts.chipsLabel.toUpperCase(), pad, y);
    }
    ctx.font = `700 38px ${shareCardFont}`;
    let x = pad;
    y += 20;
    opts.chips.slice(0, 4).forEach((chip) => {
      const cw = Math.min(ctx.measureText(chip).width + 56, inner);
      if (x + cw > w - pad) { x = pad; y += 84; }
      if (y > h - 420) return;
      shareRoundRect(ctx, x, y, cw, 68, 34);
      ctx.fillStyle = "#202426";
      ctx.fill();
      ctx.strokeStyle = "rgba(244,169,0,.6)";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#f3efe6";
      ctx.fillText(chip, x + 28, y + 47, cw - 56);
      x += cw + 16;
    });
  }

  // Footer call to action.
  const fy = h - 300;
  shareRoundRect(ctx, pad, fy, inner, 200, 36);
  ctx.fillStyle = "#f4a900";
  ctx.fill();
  ctx.fillStyle = "#171a1c";
  ctx.font = `900 58px ${shareCardHead}`;
  ctx.fillText((opts.cta || "Think you can beat it?").toUpperCase(), pad + 48, fy + 88, inner - 96);
  ctx.font = `700 42px ${shareCardFont}`;
  ctx.fillText(`apprenticehub.org${opts.path || ""}`, pad + 48, fy + 152, inner - 96);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/png"));
}

function shareCardDialog() {
  let dialog = document.getElementById("share-card-dialog");
  if (dialog) return dialog;
  dialog = document.createElement("dialog");
  dialog.id = "share-card-dialog";
  dialog.className = "share-sheet";
  dialog.innerHTML = `
    <div class="share-sheet-inner">
      <button type="button" class="share-close" aria-label="Close">✕</button>
      <p class="share-sheet-title">Post it to your story</p>
      <img class="share-preview" alt="Your result card">
      <div class="share-sheet-actions">
        <button type="button" class="th-cta" data-share-file>Share image</button>
        <a class="th-ghost" data-save download="apprenticehub-result.png">Save image</a>
        <button type="button" class="th-ghost" data-copy>Copy link</button>
      </div>
      <p class="fine-print share-status" role="status"></p>
    </div>`;
  document.body.appendChild(dialog);
  dialog.querySelector(".share-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    const img = dialog.querySelector(".share-preview");
    if (img.src.startsWith("blob:")) URL.revokeObjectURL(img.src);
  });
  return dialog;
}

async function openShareCard(opts) {
  const url = `https://apprenticehub.org/${opts.path || ""}`;
  const text = `${opts.text} ${url}`;
  const blob = await drawShareCard(opts);
  if (!blob) {
    try { if (navigator.share) await navigator.share({ text: opts.text, url }); } catch { /* cancelled */ }
    return;
  }
  const file = new File([blob], "apprenticehub-result.png", { type: "image/png" });
  const dialog = shareCardDialog();
  const objectUrl = URL.createObjectURL(blob);
  dialog.querySelector(".share-preview").src = objectUrl;
  const save = dialog.querySelector("[data-save]");
  save.href = objectUrl;
  const status = dialog.querySelector(".share-status");
  status.textContent = "";
  const shareBtn = dialog.querySelector("[data-share-file]");
  const canFile = !!(navigator.canShare && navigator.canShare({ files: [file] }));
  shareBtn.hidden = !canFile;
  shareBtn.onclick = async () => {
    try { await navigator.share({ files: [file], text }); } catch (e) { if (e && e.name !== "AbortError") status.textContent = "Couldn't open sharing. Save the image instead."; }
  };
  save.onclick = () => { status.textContent = "Saved. Add it to your story and tag a friend."; };
  dialog.querySelector("[data-copy]").onclick = async () => {
    try { await navigator.clipboard.writeText(text); status.textContent = "Link copied. Send it to a friend."; } catch { status.textContent = text; }
  };
  if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
  (canFile ? shareBtn : save).focus();
}
