/* Missiles réels : silhouette, vitesse et trajectoire propres à chaque modèle (chiffres publics arrondis). */
(root => {
/* silhouette|vitesse affichée|catégorie */
const T = (noms, f, v, c) => Object.fromEntries(noms.split(",").map(n => [n, { f, v, c }]));
const DB = Object.assign({},
  T("Tomahawk,Kalibr,MdCN,CJ-10,Hsiung Feng IIE,Babur,Soumar,Paveh,Quds,Hwasal-2,Hyunmoo-3C,Type 12 modernisé,Neptune,Palianytsia,AGM-86B ALCM,Kh-101", "croisiere", "Mach 0,75", "sub"),
  T("FP-5 Flamingo", "flamingo", "Mach 0,75", "sub"),
  T("SCALP-EG,Storm Shadow,JASSM,JASSM-ER,Taurus KEPD 350,SOM,Black Shaheen,Delilah", "furtif", "Mach 0,8", "sub"),
  T("BrahMos,Oniks", "statoreacteur", "Mach 2,7", "super"),
  T("ASMPA-R", "asmp", "Mach 3", "super"),
  T("Kh-22", "kh22", "Mach 3,5", "super"),
  T("ATACMS,PrSM,LORA,BP-12A,Bora,Fateh-110,Fateh-313,Sapsan,Totchka-U,Khan,KN-23,KN-25", "court", "Mach 4", "bal"),
  T("Iskander,Iskander-M,Iskander-E", "iskander", "Mach 6", "bal"),
  T("Scud,Hwasong-6,Qiam-1,Zolfaghar,Burkan,Ghaznavi,Prithvi-II,Shaheen-1,Hyunmoo-2B,DF-15,DF-16", "scud", "Mach 5", "bal"),
  T("Shahab-3,Emad,Khorramshahr,Sejjil,Ghauri,Shaheen-2,Agni-I,Agni-II,Agni-III,DF-21,DF-26,Hwasong-7,Jéricho II", "moyen", "Mach 10", "bal"),
  T("Orechnik", "moyen", "Mach 10", "bal"),
  T("Agni-V,Minuteman III,Iars,R-36M2 Voïevoda,DF-31,DF-41,Hwasong-18,Jéricho III", "icbm", "Mach 20", "icbm"),
  T("Trident II D5,M51,Boulava,JL-2", "sousmarin", "Mach 20", "icbm"),
  T("DF-17,Hwasong-16B,Fattah-1,Tayfun Block 4", "planeur", "Mach 5+", "hyper"),
  T("Kinjal", "kinjal", "Mach 10", "hyper"),
  T("Geran-2,Shahed-136", "delta", "185 km/h", "drone"));
const FAM = { c: ["croisiere", "Mach 0,75", "sub"], a: ["furtif", "Mach 0,8", "sub"], b: ["court", "Mach 5", "bal"], h: ["planeur", "Mach 5+", "hyper"], i: ["icbm", "Mach 20", "icbm"], s: ["sousmarin", "Mach 20", "icbm"], d: ["delta", "185 km/h", "drone"] };
const info = (nom, fam) => DB[nom] || (([f, v, c]) => ({ f, v, c }))(FAM[fam] || FAM.c);
const TYPE = { sub: "Croisière subsonique", super: "Croisière supersonique", bal: "Balistique", icbm: "Intercontinental", hyper: "Hypersonique", drone: "Drone d’attaque" };
/* durée du vol à l'écran, en secondes : les plus lents mettent plus de temps */
const DUREE = { sub: 8.4, super: 5.2, bal: 5.4, icbm: 9.4, hyper: 3.9, drone: 9.8 };

/* Silhouettes vues de dessus, nez vers +x, longueur 40 unités. [teinte, points] */
/* couleur unique de tous les missiles */
const C = "#ff7a00", NOIR = "#5a2a00";
const G1 = "#cfd5db", G2 = "#9aa3ac", V = "#6d7a4e", N = "#3b4148", B = "#eef1f4", S = "#d8c9a3", R = "#b03a2e";
const sym = p => p.concat(p.slice().reverse().map(([x, y]) => [x, -y]));
const corps = (l, w, nez) => sym([[l / 2, 0], [l / 2 - nez, -w / 2], [-l / 2, -w / 2]]);
const aile = (x, corde, env, fleche, w) => [1, -1].map(s => [[x, s * w], [x - fleche, s * env], [x - fleche - corde * .55, s * env], [x - corde, s * w]]);
const FORMES = {
  croisiere: [[G2, ...aile(4, 7, 15, 2, 2)], [G1, corps(36, 5, 5)], [G2, ...aile(-12, 5, 7, 2, 2)], [N, [[-2, -3.5], [-8, -3.5], [-8, 3.5], [-2, 3.5]]]],
  flamingo: [[G2, ...aile(4, 8, 19, 1, 3)], [S, corps(40, 7, 7)], [N, [[-4, -3], [-18, -3], [-18, 3], [-4, 3]]], [S, ...aile(-14, 5, 9, 3, 2)]],
  furtif: [[G2, ...aile(5, 10, 14, 7, 3)], [G1, sym([[19, 0], [12, -4.5], [-12, -4.5], [-18, -2]])], [G2, ...aile(-10, 6, 9, 5, 3)]],
  statoreacteur: [[G2, ...aile(0, 10, 9, 7, 3)], [B, sym([[14, -3.5], [-20, -3.8]])], [R, sym([[20, 0], [14, -2.2]])], [G2, ...aile(-13, 6, 8, 5, 3)]],
  asmp: [[G2, ...aile(-6, 10, 9, 8, 3)], [B, corps(38, 5.5, 10)], [N, [[6, -6], [-12, -6], [-12, -3], [4, -3]], [[6, 6], [-12, 6], [-12, 3], [4, 3]]]],
  kh22: [[G2, ...aile(6, 22, 12, 17, 3)], [B, corps(42, 6, 12)], [G2, ...aile(-13, 7, 9, 6, 3)]],
  court: [[N, ...aile(-12, 7, 8, 4, 3)], [V, corps(36, 6.5, 9)], [B, [[6, -3.2], [4, -3.2], [4, 3.2], [6, 3.2]]]],
  iskander: [[N, ...aile(-13, 7, 7, 5, 3)], [G2, corps(38, 7.5, 15)], [N, [[-18, -3.7], [-21, -2], [-21, 2], [-18, 3.7]]]],
  scud: [[N, ...aile(-13, 8, 10, 5, 3)], [V, corps(42, 6, 11)], [N, [[10, -3], [6, -3], [6, 3], [10, 3]], [[-6, -3], [-8, -3], [-8, 3], [-6, 3]]]],
  moyen: [[N, ...aile(-15, 7, 9, 4, 4)], [B, corps(46, 8, 10)], [N, sym([[23, 0], [13, -4]]), [[-1, -4], [-4, -4], [-4, 4], [-1, 4]]]],
  icbm: [[N, ...aile(-19, 5, 8, 3, 5)], [B, sym([[25, 0], [20, -3], [12, -3.6], [10, -5], [-25, -5.5]])], [N, [[-6, -5.2], [-9, -5.2], [-9, 5.2], [-6, 5.2]], [[10, -4.8], [8, -5], [8, 5], [10, 4.8]]]],
  sousmarin: [[B, sym([[20, -1], [18, -4], [13, -6], [-23, -6], [-25, -4]])], [N, [[20, -.6], [28, -.6], [28, .6], [20, .6]], [[28, -2.4], [30, -2.4], [30, 2.4], [28, 2.4]], [[-6, -6], [-9, -6], [-9, 6], [-6, 6]]]],
  planeur: [[N, sym([[22, 0], [-16, -11], [-18, -4]])], [G2, sym([[18, 0], [-16, -3]])]],
  kinjal: [[N, ...aile(-12, 8, 9, 6, 3)], [G2, corps(40, 6.5, 14)], [R, [[-14, -3.2], [-16, -3.2], [-16, 3.2], [-14, 3.2]]]],
  delta: [[S, sym([[11, -2], [-11, -17], [-15, -17], [-13, -2]])], [G2, corps(30, 4.5, 6)], [N, [[-9, -17.5], [-16, -17.5], [-16, -15], [-9, -15]], [[-9, 17.5], [-16, 17.5], [-16, 15], [-9, 15]]]],
  ogive: [[N, sym([[14, 0], [-10, -6]])], [R, sym([[14, 0], [6, -2]])]]
};
/* Une silhouette par modèle : longueur|diamètre|nez|ailes (x,corde,envergure,flèche)|empennage (corde,envergure,flèche)|détails.
   Nez : o ogive, r rond, p pointu, b facetté, f plat, i entrée d’air, s antenne aérodynamique.
   Détails : v/c/n entrée d’air ventrale/latérale/nacelle, B accélérateur, E bagues d’étage, R rétrécissement (x,diamètre). */
const MODELE = {};
const M_ = (noms, t) => noms.split(",").forEach(n => MODELE[n] = t);
[["Tomahawk","40|5|r|0,6,16,0|5,8,1|Av"],["Kalibr","47|4.4|o|-1,5,12,3|4,7,2|E-14"],["MdCN","44|5.6|b|-2,6,11,1|4,7,2|B7"],["CJ-10","45|6|r|5,7,13,4|6,10,4|"],["Hsiung Feng IIE","40|5.6|o|0,8,10,5|6,8,3|Av"],["Babur","37|5|r|-5,6,15,1|5,10,0|"],["Soumar","40|5|r|7,6,13,2|5,9,2|B5"],["Paveh","41|5|o|3,6,17,2|6,7,3|Av"],["Quds","31|5|f|2,7,14,0|6,9,0|An"],["Hwasal-2","38|5.6|o|3,5,16,5|6,8,4|"],["Hyunmoo-3C","43|5|p|1,6,11,2|5,7,2|E-10,8"],["Type 12 modernisé","40|6.8|b|0,10,13,6|5,8,3|"],["Neptune","36|5|o|3,7,10,4|5,8,3|B7"],["Palianytsia","31|5.6|r|-4,6,16,0|6,11,0|An"],["AGM-86B ALCM","41|6|p|4,7,20,9|6,8,4|"],["Kh-101","47|5.6|p|2,6,18,5|7,10,4|Av"],
["FP-5 Flamingo","44|8|r|2,8,23,0|6,11,2|An"],
["SCALP-EG,Storm Shadow","38|8.4|b|4,9,14,6|6,9,4|"],["Black Shaheen","37|7.4|b|2,9,13,5|6,9,3|"],["JASSM","36|8.6|b|3,7,16,9|5,5,4|"],["JASSM-ER","41|9.4|b|3,7,21,11|5,5,4|"],["Taurus KEPD 350","43|9|f|2,6,14,3|7,9,3|Ac"],["SOM","33|8|b|2,8,12,8|6,8,5|"],["Delilah","29|5|o|0,6,12,3|6,8,5|"],
["BrahMos","41|8|i|-4,12,10,9|5,9,4|B8"],["Oniks","37|8.6|i|-2,15,9,12|5,8,4|"],["ASMPA-R","38|5.5|p||8,10,7|Ac"],["Kh-22","46|7|p|4,22,13,18|8,11,7|"],
["ATACMS","30|8.4|o||6,8,2|"],["PrSM","30|6|p||4,6,1|"],["LORA","36|7|o||7,10,4|"],["BP-12A","39|7.6|o||7,11,5|E4"],["Bora","34|7.8|p||9,9,5|"],["Fateh-110","41|6.4|p|11,5,7,4|7,11,4|"],["Fateh-313","37|6.4|p|12,4,6,3|6,9,4|E0"],["Sapsan","34|8.4|p||6,8,4|"],["Totchka-U","29|7|o||4,12,0|"],["Khan","36|8.4|o||8,10,6|"],["KN-23","36|8.8|p||6,8,4|E-4"],["KN-25","39|7|o|13,3,6,2|5,7,2|"],
["Iskander,Iskander-M,Iskander-E","41|8|p||6,7,4|B4"],["Scud","44|6|p||7,11,5|E10,-6"],["Hwasong-6","44|6.6|p||7,11,5|E8"],["Qiam-1","43|6|p|||E6"],["Zolfaghar","43|6.4|p|12,4,7,3|7,9,4|E4"],["Burkan","47|6|o||5,7,2|E12"],["Ghaznavi","37|7|o||7,9,5|"],["Prithvi-II","34|8.6|p|0,10,9,7|4,7,2|"],["Shaheen-1","40|7.2|o||7,8,4|E8"],["Hyunmoo-2B","40|7.6|p||6,8,4|"],["DF-15","43|7|p||7,9,4|R12,5"],["DF-16","47|7.4|p||7,9,4|R10,5.4"],
["Shahab-3","46|7|o||8,11,5|R14,5"],["Emad","47|7|o|8,5,7,4|6,9,4|R15,5"],["Khorramshahr","45|9|r||3,6,1|"],["Sejjil","51|7.4|o||6,8,4|E6,-6"],["Ghauri","46|7.6|p||10,11,7|"],["Shaheen-2","49|7.8|o||6,8,3|E2"],["Agni-I","42|7|o||6,9,3|"],["Agni-II","48|7|p||6,9,3|E2"],["Agni-III","48|9.4|o||4,8,2|E0"],["DF-21","48|8|r|||E4,-8"],["DF-26","53|8.2|o||4,7,2|E6,-8"],["Hwasong-7","46|7.6|p||8,12,5|E8"],["Jéricho II","45|8.4|p||3,6,1|E-2"],["Orechnik","50|9.2|r|||E8,-8 R14,6.5"],
["Agni-V","54|9.2|o|||E10,-6 R12,6"],["Minuteman III","56|9|r|||E4,-10 R10,5.4"],["Iars","54|10.2|f|||E6,-8"],["R-36M2 Voïevoda","60|13|r|||E6"],["DF-31","52|10|o|||E4,-10 R14,7"],["DF-41","58|10.6|o|||E8,-8"],["Hwasong-18","56|11.2|p|||E8,-6 R14,8"],["Jéricho III","52|9.4|p|||E0"],
["Trident II D5","52|12.4|s|||E2,-12"],["M51","50|14.4|r|||E0,-13"],["Boulava","47|12|o|||E4,-10"],["JL-2","50|11.6|f|||E-6"],
["DF-17","48|8|p|20,12,8,11||E-4"],["Hwasong-16B","50|9.2|p|22,14,10,13||E-6"],["Fattah-1","44|7|p|14,4,7,3|7,10,5|R10,5"],["Tayfun Block 4","46|9.2|p||6,8,4|E8"],["Kinjal","40|8.2|p||6,9,3|B5"]].forEach(([n, t]) => M_(n, t));
const construit = t => {
  const [l, w, nez, ailes, queue, d = ""] = t.split("|"), L = +l, W = +w, x0 = L / 2, x1 = -L / 2, h = W / 2, parts = [];
  const opt = k => (d.match(new RegExp("(?:^| )" + k + "([\\d.,-]*)")) || [])[1];
  const nombres = v => v.split(",").map(Number);
  const aile_ = v => { const [x, corde, env, fl] = nombres(v); parts.push([C, ...aile(x, corde, env, fl, h * .6)]); };
  if (ailes) aile_(ailes);
  if (queue) { const [corde, env, fl] = nombres(queue); parts.push([C, ...aile(x1 + corde + .5, corde, env, fl, h * .6)]); }
  const R = opt("R"), [rx, rw] = R ? nombres(R) : [x0, W], hv = R ? rw / 2 : h;
  const tete_ = { o: [[x0, 0], [x0 - W * .5, -hv * .6], [x0 - W * 1.2, -hv]], r: [[x0, 0], [x0 - hv * .3, -hv * .7], [x0 - hv, -hv]], p: [[x0, 0], [x0 - W * 2, -hv]],
    b: [[x0, -hv * .2], [x0 - W * .7, -hv]], f: [[x0, -hv * .75], [x0 - 2, -hv]], i: [[x0, -hv * .8], [x0 - 1, -hv]], s: [[x0 - W * .35, -hv * .45], [x0 - W * .7, -hv]] }[nez];
  const dos = R ? [[rx, -hv], [rx - 3, -h], [x1, -h]] : [[x1, -h]];
  parts.push([C, sym(tete_.concat(dos))]);
  if (nez === "s") parts.push([N, [[x0 - 2, -.6], [x0 + 7, -.6], [x0 + 7, .6], [x0 - 2, .6]], [[x0 + 7, -2.6], [x0 + 9, -2.6], [x0 + 9, 2.6], [x0 + 7, 2.6]]]);
  if (nez === "i") parts.push([N, [[x0 + 5, 0], [x0 - .5, -h * .5], [x0 - .5, h * .5]]]);
  const A = d.match(/A([vcn])/)?.[1];
  if (A === "v") parts.push([N, [[-3, -h * .65], [-10, -h * .65], [-10, h * .65], [-3, h * .65]]]);
  if (A === "c") parts.push([C, ...[1, -1].map(s => [[4, s * h], [1, s * (h + 3)], [x1 + 6, s * (h + 3)], [x1 + 4, s * h]])]);
  if (A === "n") parts.push([C, [[-4, -2.6], [x1 - 4, -3.4], [x1 - 4, 3.4], [-4, 2.6]]], [N, [[-4, -2.6], [-6, -2.6], [-6, 2.6], [-4, 2.6]]]);
  const B = opt("B");
  if (B) parts.push([C, [[x1, -h * .8], [x1 - +B, -h * .95], [x1 - +B, h * .95], [x1, h * .8]]], [N, [[x1 + .7, -h], [x1 - .7, -h], [x1 - .7, h], [x1 + .7, h]]]);
  const E = opt("E");
  if (E !== undefined && E !== "") for (const x of nombres(E)) parts.push([N, [[x + .8, -h], [x - .8, -h], [x - .8, h], [x + .8, h]]]);
  parts.push([N, [[x1, -h * .65], [x1 - 1.8, -h * .5], [x1 - 1.8, h * .5], [x1, h * .65]]].slice(0, B ? 1 : 2));
  return { parts: parts.filter(p => p.length > 1), arriere: x1 - (+B || 0) };
};
const CACHE = {};
const modele = n => MODELE[n] && (CACHE[n] ||= construit(MODELE[n]));
const dessin = (c, forme, e, contour) => {
  c.save(), c.scale(e, e), c.lineJoin = "round";
  const m = modele(forme), parts = m ? m.parts : FORMES[forme] || FORMES.court;
  if (contour) { c.strokeStyle = contour, c.lineWidth = 5; for (const [, ...P] of parts) for (const p of P) { c.beginPath(), p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)), c.closePath(), c.stroke(); } }
  for (const [col, ...P] of parts) for (const p of P) {
    c.beginPath(), p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)), c.closePath();
    c.fillStyle = col === N ? NOIR : C, c.fill(), c.strokeStyle = "#1d232a", c.lineWidth = .8, c.stroke();
  }
  /* reflet sur le dos */
  c.strokeStyle = "#ffd9a8", c.lineWidth = 1, c.beginPath(), c.moveTo(-14, -1), c.lineTo(10, -1), c.stroke();
  c.restore();
};
const image = (nom, fam, l = 96, h = 46) => {
  const forme = MODELE[nom] ? nom : info(nom, fam).f;
  const c = document.createElement("canvas"); c.width = l * 2, c.height = h * 2;
  const x = c.getContext("2d"); x.scale(2, 2), x.translate(l / 2, h / 2), dessin(x, forme, Math.min(l / 70, h / 40), "#fff");
  return c.toDataURL();
};

/* Trajectoire à l'écran : P(t) = position de l'engin, S(t) = son ombre au sol. */
const trajet = (cat, X0, Y0, X1, Y1, ecart) => {
  const dx = X1 - X0, dy = Y1 - Y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const H = { sub: Math.min(L * .06, 22), super: Math.min(L * .12, 45), bal: Math.min(L * .38, 190), icbm: Math.min(L * .55, 290), hyper: Math.min(L * .3, 130), drone: Math.min(L * .04, 14) }[cat] + 6;
  const haut = t => cat === "hyper" ? H * (t < .25 ? Math.sin(t / .25 * Math.PI / 2) : t < .82 ? .62 + .38 * Math.abs(Math.cos((t - .25) * 11)) * (1 - (t - .25)) : .62 * Math.cos((t - .82) / .18 * Math.PI / 2))
    : cat === "sub" || cat === "drone" ? H * Math.min(1, t * 8, (1 - t) * 8) : H * Math.sin(Math.PI * t);
  /* les missiles de croisière contournent, les drones zigzaguent, les balistiques vont droit */
  const lat = t => ecart * Math.sin(Math.PI * t) + (cat === "sub" ? Math.min(L * .11, 55) * Math.sin(2 * Math.PI * t) : cat === "drone" ? Math.min(L * .025, 12) * Math.sin(9 * Math.PI * t) : cat === "super" ? Math.min(L * .04, 16) * Math.sin(Math.PI * t) : 0);
  const S = t => [X0 + dx * t + nx * lat(t), Y0 + dy * t + ny * lat(t)];
  const P = t => { const [x, y] = S(t); return [x, y - haut(t)]; };
  return { P, S, haut };
};
const trace = (c, P, a, b) => { c.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = P(a + (b - a) * i / 60); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };
const vol = (c, { T, a, camp, nom, fam, fade, mort, etiquette }) => {
  const q = info(nom, fam), col = "#e86500";
  c.save(), c.lineCap = "round", c.lineJoin = "round";
  c.globalAlpha = fade * .22, c.strokeStyle = "#000", c.lineWidth = 2, trace(c, T.S, 0, a);
  c.globalAlpha = fade * .6, c.setLineDash([4, 6]), c.strokeStyle = col, c.lineWidth = 1.6, trace(c, T.P, a, 1), c.setLineDash([]);
  /* traînée : fumée pour les fusées, trait fin pour les réacteurs */
  const fusee = q.c === "bal" || q.c === "icbm" || q.c === "hyper";
  c.globalAlpha = fade;
  if (fusee) for (let i = 1; i <= 16; i++) {
    const b = a - i * .022; if (b <= 0) break;
    const [x, y] = T.P(b);
    c.globalAlpha = fade * .5 * (1 - i / 17), c.fillStyle = "#fff", c.beginPath(), c.arc(x, y, 2.5 + i * .45, 0, 7), c.fill();
  }
  c.globalAlpha = fade, c.strokeStyle = "#ffffffd0", c.lineWidth = 4.5, trace(c, T.P, 0, a), c.strokeStyle = col, c.lineWidth = 2.2, trace(c, T.P, 0, a);
  const [x0, y0] = T.P(0); c.fillStyle = col, c.strokeStyle = "#fff", c.lineWidth = 2, c.beginPath(), c.arc(x0, y0, 4, 0, 7), c.fill(), c.stroke();
  const [x1, y1] = T.P(1); c.strokeStyle = col, c.lineWidth = 2, c.beginPath();
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) c.moveTo(x1 + sx * 12, y1 + sy * 5), c.lineTo(x1 + sx * 12, y1 + sy * 12), c.lineTo(x1 + sx * 5, y1 + sy * 12);
  c.stroke();
  if (!mort) {
    const [x, y] = T.P(a), [xa, ya] = T.P(Math.max(0, a - .008)), [xb, yb] = T.P(Math.min(1, a + .008)), an = Math.atan2(yb - ya, xb - xa);
    /* ombre : plus l'engin est haut, plus elle est loin */
    const [sx, sy] = T.S(a); c.save(), c.translate(sx, sy), c.rotate(an), c.globalAlpha = .22, c.fillStyle = "#000", c.beginPath(), c.ellipse(0, 0, 13, 3.5, 0, 0, 7), c.fill(), c.restore();
    c.save(), c.translate(x, y), c.rotate(an);
    const rentree = (q.c === "icbm" && a > .5) || (q.f === "planeur" && a > .3) ? 1 : 0;
    const forme = q.c === "icbm" && rentree ? "ogive" : q.f === "planeur" && rentree ? "planeur" : MODELE[nom] ? nom : q.f;
    const e = ({ delta: .85, ogive: .9 })[forme] || .95, ar = modele(forme)?.arriere || -18;
    const flamme = (fusee && a < .42) || q.c === "super" || q.c === "sub";
    if (flamme) { const l = fusee ? 20 : q.c === "super" ? 13 : 5; c.fillStyle = "#ffb020", c.beginPath(), c.moveTo(ar * e, -3), c.lineTo(ar * e - l - 4 * Math.random(), 0), c.lineTo(ar * e, 3), c.fill(); c.fillStyle = "#fff3c4", c.beginPath(), c.moveTo(ar * e, -1.5), c.lineTo(ar * e - l * .5, 0), c.lineTo(ar * e, 1.5), c.fill(); }
    if (q.c === "hyper" && rentree) { c.globalAlpha = .5, c.fillStyle = "#ff7a1a", c.beginPath(), c.ellipse(8, 0, 24, 9, 0, 0, 7), c.fill(), c.globalAlpha = 1; }
    dessin(c, forme, e, "#fff");
    c.restore();
    if (etiquette && nom) {
      const t = `${nom} · ${q.v}`;
      c.font = "700 11px system-ui,sans-serif";
      const l = c.measureText(t).width + 12;
      c.fillStyle = "#101820e8", c.fillRect(x - l / 2, y - 34, l, 17), c.fillStyle = col, c.fillRect(x - l / 2, y - 34, 3, 17);
      c.fillStyle = "#fff", c.textAlign = "center", c.textBaseline = "middle", c.fillText(t, x + 1, y - 25);
    }
  }
  c.restore();
};
root.Armes2 = { connu: n => !!MODELE[n] || !!DB[n], noms: () => Object.keys(DB), modele, info, TYPE, DUREE, dessin, image, trajet, vol };
})(window);
