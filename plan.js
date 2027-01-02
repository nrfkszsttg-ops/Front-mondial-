/* Carte « plan » : terrain clair, zones de contrôle bleues et rouges, routes, quartiers, ruines. */
(root => {
const teinte = document.createElement("canvas");
let cle = "", signe = "", quand = 0;
const COUL = { mer: "#a9d3e0", terre: "#efeadf", bois: "#b7d6a3", mont: "#d9cfbe", desert: "#f1e1b2", ville: "#dcd6d2", jungle: "#9fcb92" };
const bleu = [40, 100, 230], rouge = [226, 50, 40];
const camp = (G, o) => { const M = root.Monde; return o === G.me || M.camp(o, G.me) && M.enGuerre(G.me) ? 1 : o && M.guerre(o, G.me) ? -1 : 0; };

/* Une image de la taille de la grille : bleu chez moi et mes alliés, rouge chez l'ennemi. */
const majTeinte = (G, W, H) => {
  const k = G.me + ":" + G.ov + ":" + G.dv + ":" + root.Monde.ennemis(G.me).length;
  if (k === cle) return;
  cle = k, teinte.width = W, teinte.height = H;
  const c = teinte.getContext("2d"), im = c.createImageData(W, H), d = im.data, vu = new Int8Array(512).fill(9);
  for (let i = 0; i < W * H; i++) {
    const o = G.own[i];
    if (!o) continue;
    let s = vu[o];
    s === 9 && (s = vu[o] = camp(G, o));
    if (!s) continue;
    const q = s > 0 ? bleu : rouge;
    d[4 * i] = q[0], d[4 * i + 1] = q[1], d[4 * i + 2] = q[2], d[4 * i + 3] = 255;
  }
  c.putImageData(im, 0, 0);
};

/* Relief et végétation, case par case quand on est près, en image lissée de loin. */
let sol = null;
const solLoin = (M, W, H) => {
  if (sol) return sol;
  sol = document.createElement("canvas"), sol.width = W, sol.height = H;
  const c = sol.getContext("2d"), t = M.terr, col = [null, null, COUL.bois, COUL.mont, COUL.desert, null, COUL.jungle];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = col[t[y * W + x]]; q && (c.fillStyle = q, c.fillRect(x, y, 1, 1)); }
  return sol;
};

const fond = (c, { G, T, copies, vis, polys, x0, y0, x1, y1, z, W, H }) => {
  const M = root.Monde, t = M.terr;
  majTeinte(G, W, H);
  c.setTransform(1, 0, 0, 1, 0, 0), c.fillStyle = COUL.mer, c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  for (const [p, o] of vis) T(o), c.fillStyle = COUL.terre, c.fill(p.path);
  for (const o of copies) {
    T(o), c.save();
    const terres = new Path2D();
    for (const [p, oo] of vis) oo === o && terres.addPath(p.path);
    c.clip(terres);
    if (z < 9) c.globalAlpha = .9, c.imageSmoothingEnabled = true, c.drawImage(solLoin(M, W, H), 0, 0), c.globalAlpha = 1;
    else {
      const a = Math.max(0, Math.floor(x0 - o) - 1), b = Math.min(W, Math.ceil(x1 - o) + 1), d = Math.max(0, Math.floor(y0) - 1), e = Math.min(H, Math.ceil(y1) + 1);
      const bois = new Path2D(), jungle = new Path2D(), mont = new Path2D(), desert = new Path2D(), champs = new Path2D(), haies = new Path2D(), crete = new Path2D();
      const rond = (p, x, y, r) => { p.moveTo(x + r, y), p.arc(x, y, r, 0, 7); };
      for (let y = d; y < e; y++) for (let x = a; x < b; x++) {
        const k = t[y * W + x], h = M.hash(x, y), h2 = M.hash(y, x + 7);
        if (k === 2 || k === 6) for (let i = 0; i < 4; i++) rond(k === 2 ? bois : jungle, x + .2 + M.hash(x + i, y) * .6, y + .2 + M.hash(x, y + i) * .6, .24 + M.hash(x + i, y + i) * .26);
        else if (k === 3) { for (let i = 0; i < 3; i++) rond(mont, x + M.hash(x + i, y), y + M.hash(x, y + i), .4 + h * .25); crete.moveTo(x + .15, y + .65 + h2 * .2), crete.lineTo(x + .5, y + .25 + h * .2), crete.lineTo(x + .85, y + .6 + h * .2); }
        else if (k === 4) desert.rect(x - .02, y - .02, 1.04, 1.04);
        else if (k === 1) {
          h < .45 && champs.rect(x + .08 + h2 * .2, y + .08 + h * .3, .5 + h2 * .3, .4 + h * .4);
          h2 > .82 && z < 24 && (haies.moveTo(x + h, y), haies.lineTo(x + h2, y + 1));
          h > .84 && rond(bois, x + h2, y + M.hash(x + 3, y), .14 + h2 * .16);
        }
      }
      c.fillStyle = "#e6e5c4", c.fill(champs);
      c.fillStyle = COUL.desert, c.fill(desert);
      c.fillStyle = COUL.mont, c.fill(mont);
      c.fillStyle = COUL.bois, c.fill(bois);
      c.fillStyle = COUL.jungle, c.fill(jungle);
      c.strokeStyle = "#bcb09b", c.lineWidth = 1 / z, c.stroke(crete);
      c.strokeStyle = "#a8c68f", c.lineWidth = 2 / z, c.stroke(haies);
    }
    /* contrôle du terrain */
    c.imageSmoothingEnabled = true, c.globalAlpha = z > 14 ? .2 : .3, c.drawImage(teinte, 0, 0), c.globalAlpha = 1;
    c.restore();
  }
};

/* Routes façon plan : liseré, puis chaussée jaune. */
const routes = (c, { T, copies, ROUTES, x0, y0, x1, y1, z }) => {
  if (z <= 5) return;
  for (const o of copies) {
    T(o), c.lineCap = "round", c.beginPath();
    for (const q of ROUTES) q[0] + o > x0 - 16 && q[0] + o < x1 + 16 && q[1] > y0 - 16 && q[1] < y1 + 16 && (c.moveTo(q[0], q[1]), c.quadraticCurveTo(q[2], q[3], q[4], q[5]));
    c.strokeStyle = "#c9a45c", c.lineWidth = Math.min(9, 2 + z / 8) / z, c.stroke();
    c.strokeStyle = "#fbe08a", c.lineWidth = Math.min(6, .9 + z / 10) / z, c.stroke();
  }
};
const frontieres = (c, { T, vis, z }) => {
  for (const [p, o] of vis) T(o), c.strokeStyle = "#8d6aa8", c.lineWidth = (z > 5 ? 2 : 1) / z, c.stroke(p.path);
};

/* Rues et immeubles des villes, colorés selon qui tient chaque pâté de maisons. */
const quartiers = (c, { G, copies, T, x0, y0, x1, y1, z, VIL }) => {
  if (z < 12) return;
  const M = root.Monde;
  for (const o of copies) for (const v of VIL) {
    const X = v.x + o;
    if (X < x0 - 3 || X > x1 + 3 || v.y < y0 - 3 || v.y > y1 + 3) continue;
    const n = Math.max(6, Math.min(17, Math.round(5 + Math.sqrt(v.pop) / 5))), pas = .17, pris = G.vc[v.i] || 0, ruine = G.vd[v.i] || 0;
    const tient = camp(G, G.vo[v.i]);
    T(o);
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const r = Math.hypot(i, j) / n, h = M.hash(v.i * 131 + i, j * 7 + 3);
      if (r > .75 + h * .35) continue;
      const x = v.x + i * pas, y = v.y + j * pas * .85, w = pas * .84, ht = pas * .7;
      c.fillStyle = "#fbfaf6", c.fillRect(x - pas / 2, y - pas * .425, pas, pas * .85);
      const vert = h > .93;
      c.fillStyle = vert ? "#c4e2b0" : "#d6ccc2", c.fillRect(x - w / 2, y - ht / 2, w, ht);
      if (!vert && z > 22) {
        c.fillStyle = "#bfb2a6";
        for (let k = 0; k < 4; k++) { const a = M.hash(v.i + k, i * 31 + j), b = M.hash(i + k, j + v.i); c.fillRect(x - w / 2 + (k % 2) * w * .5 + .006, y - ht / 2 + (k > 1) * ht * .5 + .004, w * (.22 + a * .22), ht * (.2 + b * .22)); }
      }
      if (tient || pris) {
        const conquis = (i + n) / (2 * n + 1) * .7 + M.hash(i, v.i + j) * .3 < pris, s = conquis ? -(tient || 1) : tient || 1;
        c.fillStyle = s > 0 ? "rgba(40,100,230,.22)" : "rgba(226,50,40,.28)", c.fillRect(x - w / 2, y - ht / 2, w, ht);
      }
      if (M.hash(j + v.i, i * 13) < ruine) {
        c.fillStyle = "rgba(66,58,54,.78)", c.fillRect(x - w / 2, y - ht / 2, w, ht);
        c.fillStyle = "#1f1b19";
        for (let k = 0; k < 5; k++) c.fillRect(x - w / 2 + M.hash(i + k, j) * w, y - ht / 2 + M.hash(j + k, i) * ht, w * .09, ht * .09);
      }
    }
  }
};

/* Faut-il redessiner le fond parce qu'un combat de ville a avancé ? */
const change = (G, now) => {
  if (now - quand < 900) return false;
  quand = now;
  let s = "";
  for (const i in G.vc) s += i + ":" + Math.round(G.vc[i] * 20) + ",";
  for (const i in G.vd) s += i + "/" + Math.round(G.vd[i] * 20) + ",";
  const autre = s !== signe;
  return signe = s, autre;
};

/* Étiquette « Bataille de … : x % détruit » au-dessus des villes touchées. */
const etiquettes = (cx, { G, VIL, px, py, cam, vw, vh }) => {
  if (cam.z < 9) return;
  let n = 0;
  for (const i in Object.assign({}, G.vd, G.vc)) {
    const v = VIL[i], d = G.vd[i] || 0, p = G.vc[i] || 0;
    if (!v || d < .03 && !p) continue;
    const X = px(v.x, v.y), Y = py(v.y, v.x) - 58;
    if (X < 40 || X > vw - 40 || Y < 90 || Y > vh - 120 || ++n > 5) continue;
    const t = `${p ? "Bataille de " : ""}${v.n} : ${Math.round(d * 100)} % détruit`;
    cx.font = "700 12px system-ui,sans-serif";
    const l = cx.measureText(t).width + 16;
    cx.fillStyle = "#101820ee", cx.fillRect(X - l / 2, Y - 10, l, 20), cx.fillStyle = p ? "#e2473d" : "#f0c35a", cx.fillRect(X - l / 2, Y - 10, 3, 20);
    cx.fillStyle = "#fff", cx.textAlign = "center", cx.textBaseline = "middle", cx.fillText(t, X + 1, Y + 1);
  }
};

const TXT = { "#f3ecd8": "#43364f", "#cfe1ff": "#0b3f9c", "#ffc4bd": "#a8140d", "#ffffff": "#1f2329" };

const css = document.createElement("style");
css.textContent = `
#jeu{--plan-fond:#101820;--plan-trait:#2c3a48}
#tete{top:0!important;left:0!important;right:0!important;padding:calc(6px + var(--st)) 8px 6px;background:#101820;border-bottom:3px solid #f0c35a}
#tete *{border-radius:3px!important}
#avis,#titre:not([hidden]){margin-top:8px}
#pup{left:0!important;right:0!important;bottom:0!important;max-width:none!important;padding:5px 5px calc(5px + var(--sb));border-radius:0!important;background:#101820!important;border:0!important;border-top:3px solid #f0c35a!important}
#pup *{border-radius:3px!important}
#pup nav button[aria-pressed=true],#pup nav button.on{background:#f0c35a!important;color:#101820!important}
#nav button{text-transform:uppercase;letter-spacing:.03em}
#bas{border-radius:4px!important}
#bas button,#zoom button,#cop button{border-radius:4px!important}
#bas [data-a=tab1][aria-pressed=true]{background:#f0c35a!important;color:#101820!important}
#zoom button{background:#101820ee!important;border:1px solid #2c3a48}
#vue3{display:none!important}
#zoom:not(.tout)>[data-a=lasso],#zoom:not(.tout)>[data-a=grille],#absd{display:none!important}
#cop .ecr_{display:none!important}
#nav button span{font-size:12px}`;
document.head.appendChild(css);

/* Missile à plat : trajectoire en arc, partie parcourue en trait plein, silhouette 2D. */
const arc = (X0, Y0, X1, Y1, ecart) => {
  const L = Math.hypot(X1 - X0, Y1 - Y0) || 1, h = Math.min(L * .32, 170) + 14;
  const Cx = (X0 + X1) / 2 + ecart, Cy = (Y0 + Y1) / 2 - h;
  return t => [(1 - t) * (1 - t) * X0 + 2 * (1 - t) * t * Cx + t * t * X1, (1 - t) * (1 - t) * Y0 + 2 * (1 - t) * t * Cy + t * t * Y1];
};
const trace = (cx, P, a, b) => { cx.beginPath(); const n = 40; for (let i = 0; i <= n; i++) { const [x, y] = P(a + (b - a) * i / n); i ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke(); };
const missile = (cx, { P, a, camp, fam, fade, mort }) => {
  const col = camp > 0 ? "#1b63e0" : camp < 0 ? "#d9261c" : "#6b7280";
  cx.save(), cx.lineCap = "round", cx.lineJoin = "round", cx.globalAlpha = fade;
  /* trajet prévu */
  cx.setLineDash([5, 6]), cx.lineWidth = 1.6, cx.strokeStyle = col, cx.globalAlpha = fade * .55, trace(cx, P, a, 1);
  cx.setLineDash([]), cx.globalAlpha = fade;
  cx.lineWidth = 5, cx.strokeStyle = "#ffffffd0", trace(cx, P, 0, a);
  cx.lineWidth = 2.4, cx.strokeStyle = col, trace(cx, P, 0, a);
  const [x0, y0] = P(0), [x1, y1] = P(1);
  cx.fillStyle = col, cx.strokeStyle = "#fff", cx.lineWidth = 2, cx.beginPath(), cx.arc(x0, y0, 4, 0, 7), cx.fill(), cx.stroke();
  /* cible */
  cx.strokeStyle = col, cx.lineWidth = 2, cx.beginPath(), cx.arc(x1, y1, 9, 0, 7), cx.moveTo(x1 - 14, y1), cx.lineTo(x1 - 5, y1), cx.moveTo(x1 + 5, y1), cx.lineTo(x1 + 14, y1), cx.moveTo(x1, y1 - 14), cx.lineTo(x1, y1 - 5), cx.moveTo(x1, y1 + 5), cx.lineTo(x1, y1 + 14), cx.stroke();
  if (!mort) {
    const [x, y] = P(a), [xa, ya] = P(Math.max(0, a - .01)), [xb, yb] = P(Math.min(1, a + .01));
    cx.translate(x, y), cx.rotate(Math.atan2(yb - ya, xb - xa));
    const e = fam === "i" || fam === "s" ? 1.35 : 1;
    cx.scale(e, e);
    cx.beginPath();
    if (fam === "d") cx.moveTo(10, 0), cx.lineTo(-8, -9), cx.lineTo(-4, 0), cx.lineTo(-8, 9);
    else cx.moveTo(14, 0), cx.lineTo(7, -3.5), cx.lineTo(-6, -3.5), cx.lineTo(-11, -8), cx.lineTo(-11, 8), cx.lineTo(-6, 3.5), cx.lineTo(7, 3.5);
    cx.closePath(), cx.fillStyle = col, cx.strokeStyle = "#fff", cx.lineWidth = 1.8, cx.fill(), cx.stroke();
    if (fam !== "d") cx.fillStyle = "#ffb020", cx.beginPath(), cx.moveTo(-11, -3), cx.lineTo(-19 - 3 * Math.random(), 0), cx.lineTo(-11, 3), cx.fill();
  }
  cx.restore();
};

root.Plan = { arc, missile, fond, routes, frontieres, quartiers, change, etiquettes, TXT };
})(window);
