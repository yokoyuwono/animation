// ============================================================
//  HD OTOMATIS — untuk sprite yang belum punya versi HD buatan tangan.
//  Sprite lama diperbesar 5x (1 piksel lama = 5x5 piksel halus = 1 piksel layar pada zoom dasar),
//  lalu: sudut tangga dibulatkan (gaya EPX), tepi atas/kiri tiap bidang diberi cahaya,
//  tepi bawah/kanan diberi bayang, dan bidang luas diberi tekstur halus.
//  Dipakai mesin saat STORY.hd (bingkai dilaporkan berukuran lama -> skala & posisi tidak berubah).
// ============================================================

const HD_AUTO_K = 5;

function autoHDCanvas(src, k = HD_AUTO_K) {
  const w = src.width, h = src.height;
  const c0 = document.createElement('canvas'); c0.width = w; c0.height = h;
  const x0 = c0.getContext('2d'); x0.drawImage(src, 0, 0);
  const s = x0.getImageData(0, 0, w, h).data;
  const W = w * k, H = h * k, out = document.createElement('canvas'); out.width = W; out.height = H;
  const octx = out.getContext('2d'), od = octx.createImageData(W, H), d = od.data;
  const px = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? 0 : ((s[(y * w + x) * 4] << 24) | (s[(y * w + x) * 4 + 1] << 16) | (s[(y * w + x) * 4 + 2] << 8) | s[(y * w + x) * 4 + 3]) >>> 0;
  const alpha = v => v & 255;
  const put = (X, Y, v, f = 1) => {
    const i = (Y * W + X) * 4;
    d[i] = Math.min(255, Math.round(((v >>> 24) & 255) * f)); d[i + 1] = Math.min(255, Math.round(((v >>> 16) & 255) * f));
    d[i + 2] = Math.min(255, Math.round(((v >>> 8) & 255) * f)); d[i + 3] = v & 255;
  };
  const luma = v => 0.3 * ((v >>> 24) & 255) + 0.59 * ((v >>> 16) & 255) + 0.11 * ((v >>> 8) & 255);
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const P = px(x, y), A = px(x, y - 1), B = px(x + 1, y), C = px(x - 1, y), D = px(x, y + 1);
    const opaque = alpha(P) === 255, dark = luma(P) < 60;
    // sudut membulat: sudut kiri-atas mengambil warna atas bila atas==kiri (dan berbeda dari P), dst.
    const tl = opaque && C === A && C !== D && A !== B && A !== P;
    const tr = opaque && A === B && A !== C && B !== D && B !== P;
    const bl = opaque && D === C && D !== B && C !== A && C !== P;
    const br = opaque && B === D && B !== A && D !== C && D !== P;
    const flat = opaque && !dark && [px(x - 1, y - 1), A, px(x + 1, y - 1), C, B, px(x - 1, y + 1), D, px(x + 1, y + 1)].every(v => v === P);
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const X = x * k + i, Y = y * k + j;
      if (tl && i + j <= 1) { put(X, Y, A); continue; }
      if (tr && (k - 1 - i) + j <= 1) { put(X, Y, B); continue; }
      if (bl && i + (k - 1 - j) <= 1) { put(X, Y, D); continue; }
      if (br && (k - 1 - i) + (k - 1 - j) <= 1) { put(X, Y, B); continue; }
      let f = 1;
      if (opaque && !dark) {
        if (j === 0 && A !== P) f = 1.16;
        else if (i === 0 && C !== P) f = 1.08;
        if (j === k - 1 && D !== P) f = 0.8;
        else if (i === k - 1 && B !== P) f = 0.88;
        if (flat && f === 1) { const r = rnd(); if (r < 0.06) f = 0.95; else if (r < 0.1) f = 1.04; }
      }
      put(X, Y, P, f);
    }
  }
  octx.putImageData(od, 0, 0);
  return out;
}
