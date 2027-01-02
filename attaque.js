/* Cibles militaires réelles, écran « Attaquer » en trois étapes et aide « Que faire ? ».
   Lieux connus du public, positions approximatives. Effets simplifiés pour le jeu. */
(root => {
const M = () => root.Monde, J = () => root.__jeu;
const PLUS = {
  US: "Pentagone,-77.06,38.87,qg;NORAD Cheyenne Mountain,-104.85,38.74,qg", RU: "Ministère de la Défense (Moscou),37.59,55.73,qg;Cosmodrome de Plessetsk,40.7,62.9,espace;Radar d’Armavir,40.8,44.9,radar",
  CN: "Commandement central (Pékin),116.28,39.91,qg;Base spatiale de Jiuquan,100.3,40.96,espace", FR: "Balard, état-major (Paris),2.28,48.84,qg;Centre spatial de Kourou,-52.77,5.24,espace",
  GB: "Northwood, état-major,-0.42,51.62,qg;Radar de Fylingdales,-0.67,54.36,radar", IN: "État-major (New Delhi),77.21,28.61,qg", IL: "La Kirya (Tel-Aviv),34.79,32.07,qg",
  IR: "État-major (Téhéran),51.4,35.72,qg", KP: "État-major (Pyongyang),125.75,39.02,qg;Base de Sohae,124.7,39.66,espace", UA: "État-major (Kyiv),30.52,50.45,qg",
  DE: "Commandement (Bonn),7.1,50.72,qg", PK: "Quartier général (Rawalpindi),73.05,33.6,qg", JP: "Ichigaya, état-major (Tokyo),139.73,35.69,qg", TR: "Radar de Kürecik,37.8,38.35,radar"
};
const TY = { air: ["Base aérienne", "✈", "Détruit des avions"], mer: ["Base navale", "⚓", "Détruit des navires"], qg: ["Commandement", "★", "Fait chuter le moral de ses troupes"], radar: ["Radar", "◎", "Affaiblit sa défense aérienne"], espace: ["Site spatial", "▲", "Affaiblit sa défense et son renseignement"] };
const cache = new Map();
const sites = o => {
  if (cache.has(o)) return cache.get(o);
  const W = M(), code = W.PAYS[o].code, L = [];
  const ajoute = (s, type) => { for (const e of (s || "").split(";")) { if (!e) continue; const p = e.split(","), t = type || p.pop(), lat = +p.pop(), lon = +p.pop(), [x, y] = W.XY(lon, lat); L.push({ k: code + ":" + t + ":" + p.join(","), n: p.join(","), t, x, y, o }); } };
  ajoute(root.BASES?.air?.[code], "air"), ajoute(root.BASES?.mer?.[code], "mer"), ajoute(PLUS[code]);
  cache.set(o, L);
  return L;
};
const degat = (G, s) => (G.sd || (G.sd = {}))[s.k] || 0;

const frapperSite = (G, s, i, q) => {
  const W = M(), me = G.me, n = G.n[me], x = G.n[s.o];
  if (!W.guerre(me, s.o)) return "Tu n’es pas en guerre avec ce pays.";
  const m = W.pile(G, me)[i], { b, d } = W.porteeM(G, me, s);
  if (!m || m.n < 1) return "Plus de missiles de ce type.";
  if (!b || d > m.km) return "Hors de portée.";
  q = Math.min(q, m.n), n.ms[m.i] -= q, n.mis = Math.max(0, n.mis - q);
  const cat = root.Armes2.info(m.nom, m.fam).c, gene = { sub: 1, super: .7, bal: .6, icbm: .35, hyper: .3, drone: 1.15 }[cat];
  const p = Math.min(.85, (x.dca || 0) / ((x.dca || 0) + 90) * .75 * gene);
  let t = 0;
  for (let k = 0; k < q; k++) W.alea(G) > p && t++;
  x.dca = Math.max(0, x.dca - q * .8);
  const avant = degat(G, s), force = { drone: .04, sub: .13, super: .15, bal: .17, hyper: .18, icbm: .2 }[cat];
  G.sd[s.k] = Math.min(1, avant + t * force);
  const f = G.sd[s.k] - avant;
  let effet = "";
  if (f > 0) {
    if (s.t === "air") { let k = Math.max(1, Math.round((x.avi || 0) * f * .06)); const perdu = Math.min(x.avi || 0, k); x.avi = Math.max(0, (x.avi || 0) - perdu); for (const w of x.esc || []) { const r = Math.min(w.n, k); w.n -= r, k -= r; } effet = `${perdu} avion${perdu > 1 ? "s détruits" : " détruit"}`; }
    else if (s.t === "mer") { const perdu = Math.min(x.nav || 0, Math.max(1, Math.round((x.nav || 0) * f * .05))); x.nav = Math.max(0, (x.nav || 0) - perdu); effet = `${perdu} navire${perdu > 1 ? "s touchés" : " touché"}`; }
    else if (s.t === "qg") { for (const u of G.u) u.n === s.o && (u.m = Math.max(0, u.m - 30 * f)); effet = "moral ennemi en baisse"; }
    else { x.dca = Math.max(0, x.dca * (1 - .5 * f)), effet = "défense aérienne affaiblie"; }
  }
  root.surEffet?.("missile", { x: b.x, y: b.y, x1: s.x, y1: s.y, n: me, m: s.o, fam: m.fam, mod: m.nom, q, t, sam: null });
  return { t, q, effet, d: G.sd[s.k] };
};

/* ---------- Carte ---------- */
const carte = (c, { G, px, py, cam, vw, vh }) => {
  if (cam.z < 4) return;
  const W = M();
  for (const o of W.ennemis(G.me)) for (const s of sites(o)) {
    const X = px(s.x, s.y), Y = py(s.y, s.x);
    if (X < -20 || X > vw + 20 || Y < -20 || Y > vh + 20) continue;
    const d = degat(G, s);
    c.save(), c.translate(X, Y);
    c.fillStyle = d >= 1 ? "#3a3432" : "#d9261c", c.strokeStyle = "#fff", c.lineWidth = 2, c.beginPath(), c.moveTo(0, -11), c.lineTo(11, 0), c.lineTo(0, 11), c.lineTo(-11, 0), c.closePath(), c.fill(), c.stroke();
    c.fillStyle = "#fff", c.font = "700 11px system-ui", c.textAlign = "center", c.textBaseline = "middle", c.fillText(TY[s.t][1], 0, .5);
    if (cam.z >= 8 || d) { const t = s.n.split(",")[0] + (d ? ` · ${Math.round(d * 100)} %` : ""); c.font = "700 11px system-ui"; c.lineWidth = 3, c.strokeStyle = "#fff", c.strokeText(t, 0, 20), c.fillStyle = "#7d120c", c.fillText(t, 0, 20); }
    c.restore();
  }
};

/* ---------- Écran Attaquer ---------- */
const css = document.createElement("style");
css.textContent = `
#simple{position:fixed;inset:0;z-index:20;background:#0009;display:flex;align-items:flex-end;justify-content:center}
#simple[hidden]{display:none}
#simple>div{background:#131c25;color:#eef2f6;width:100%;max-width:560px;max-height:88%;display:flex;flex-direction:column;border-radius:16px 16px 0 0;border-top:3px solid #f0c35a;font-size:16px}
#simple header{display:flex;align-items:center;gap:10px;padding:12px 14px}
#simple header b{flex:1;font-size:19px}
#simple button{font:inherit;color:inherit;background:#1f2b38;border:1px solid #33455a;border-radius:10px;min-height:46px;padding:8px 12px;cursor:pointer}
#simple .c{overflow:auto;padding:0 14px calc(14px + env(safe-area-inset-bottom))}
#simple .l{display:flex;width:100%;gap:12px;align-items:center;text-align:left;margin:0 0 8px}
#simple .l i{font-style:normal;width:30px;text-align:center;font-size:20px;color:#ff6b5e}
#simple .l span{flex:1;min-width:0}
#simple small{display:block;opacity:.68;font-size:13px}
#simple .l img{width:96px;height:46px;flex:none}
#simple .o{display:flex;gap:6px;margin-bottom:10px;overflow:auto}
#simple .o button{flex:1;white-space:nowrap;font-size:14px}
#simple [aria-pressed=true]{background:#f0c35a;color:#101820;border-color:#f0c35a}
#simple .go{width:100%;background:#d9261c;border-color:#d9261c;font-weight:800;font-size:19px;min-height:56px}
#simple .go:disabled{opacity:.4}
#actions{position:absolute;z-index:4;right:calc(8px + var(--sr,0px));bottom:calc(84px + var(--sb,0px));display:flex;flex-direction:column;gap:8px;align-items:flex-end}
#actions button{font-family:inherit;font-weight:800;font-size:15px;color:#fff;border:2px solid #fff;border-radius:28px;min-height:52px;padding:0 18px;box-shadow:0 3px 10px #0006;cursor:pointer}
#actions [data-s=att]{background:#d9261c}
#actions [data-s=aide]{background:#1b63e0;font-size:14px;min-height:42px}
#ordre,.ordreIA,#jeu [data-a=cop_saisie]{}
`;
document.head.appendChild(css);
const E = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let el = null, et = {};
const ferme = () => { el && (el.hidden = true); };
const montre = (titre, corps, retour) => {
  el || (el = document.createElement("div"), el.id = "simple", document.body.appendChild(el), el.addEventListener("click", clic));
  el.hidden = false;
  el.innerHTML = `<div role="dialog" aria-label="${E(titre)}"><header>${retour ? `<button data-s="${retour}" aria-label="Retour">‹</button>` : ""}<b>${E(titre)}</b><button data-s="x" aria-label="Fermer">✕</button></header><div class="c">${corps}</div></div>`;
};
const ligne = (s, v, ico, t, d, extra = "") => `<button class="l" data-s="${s}" data-v="${E(v)}" ${extra}><i>${ico}</i><span>${E(t)}<small>${E(d)}</small></span></button>`;
const km = n => Math.round(n).toLocaleString("fr-FR");
const dist = (G, c) => M().porteeM(G, G.me, c).d;

const ecran = {
  att() {
    const { G } = J(), W = M(), en = W.ennemis(G.me).filter(i => G.n[i].vie);
    if (!en.length) return ecran.pays();
    en.includes(et.o) || (et.o = en[0]);
    et.cat = et.cat || "mil";
    if (!sites(et.o).length) et.cat = "vil";
    let L;
    if (et.cat === "mil") L = sites(et.o).map(s => [s, dist(G, s)]).sort((a, b) => a[1] - b[1]).map(([s, d]) => ligne("site", s.k, TY[s.t][1], s.n, `${TY[s.t][0]} · ${km(d)} km${degat(G, s) ? ` · détruit à ${Math.round(degat(G, s) * 100)} %` : ""}`));
    else L = W.VIL.filter(v => G.vo[v.i] === et.o).map(v => [v, dist(G, v)]).sort((a, b) => (b[0].cap ? 1 : 0) - (a[0].cap ? 1 : 0) || b[0].pop - a[0].pop).slice(0, 14).map(([v, d]) => ligne("ville", v.i, v.cap ? "★" : "▣", v.n, `${v.cap ? "Capitale" : "Ville"} · ${km(d)} km · touche aussi des civils`));
    montre("1. Quelle cible ?", (en.length > 1 ? `<div class="o">${en.map(i => `<button data-s="ennemi" data-v="${i}" aria-pressed="${i === et.o}">${E(W.PAYS[i].nom)}</button>`).join("")}</div>` : `<p style="margin:0 0 8px">Ennemi : <b>${E(W.PAYS[et.o].nom)}</b></p>`) +
      `<div class="o"><button data-s="cat" data-v="mil" aria-pressed="${et.cat === "mil"}">Cibles militaires</button><button data-s="cat" data-v="vil" aria-pressed="${et.cat === "vil"}">Villes</button></div>` + (L.join("") || "<p>Aucune cible recensée ici. Regarde les villes.</p>"));
  },
  pays() {
    const { G } = J(), W = M(), moi = W.VIL.find(v => v.cap && G.vo[v.i] === G.me);
    const L = W.PAYS.map((p, i) => [p, i]).filter(([p, i]) => p && i !== G.me && G.n[i]?.vie && !p.fac).map(([p, i]) => { const c = W.VIL.find(v => v.cap && G.vo[v.i] === i); return [p, i, c && moi ? W.km(moi, c) : 1e9]; }).sort((a, b) => a[2] - b[2]);
    const grands = ["RU", "US", "CN", "GB", "DE", "IR", "KP", "IN", "PK", "IL", "TR"], haut = L.filter(x => grands.includes(x[0].code)).sort((a, b) => grands.indexOf(a[0].code) - grands.indexOf(b[0].code));
    const l = ([p, i, d]) => ligne("guerre", i, "⚑", p.nom, d < 1e9 ? `${km(d)} km` : "");
    montre("Choisis un ennemi", `<p style="margin:0 0 10px">Tu es en paix. Pour attaquer, il faut d’abord déclarer la guerre.</p><p><b>Grandes puissances</b></p>` + haut.map(l).join("") + `<p><b>Tous les pays, du plus proche au plus loin</b></p>` + L.filter(x => !haut.includes(x)).map(l).join(""));
  },
  arme() {
    const { G } = J(), W = M(), c = et.c, d = dist(G, c.site || W.VIL[c.v]);
    const L = W.pile(G, G.me).map((m, i) => ({ m, i, q: root.Armes2.info(m.nom, m.fam) })).filter(x => x.m.n > 0).sort((a, b) => (b.m.km >= d) - (a.m.km >= d) || a.m.km - b.m.km);
    const conseil = L.find(x => x.m.km >= d && x.q.c !== "icbm") || L.find(x => x.m.km >= d);
    (et.i == null || !L.some(x => x.i === et.i && x.m.km >= d)) && (et.i = conseil?.i ?? null);
    const m = et.i != null ? W.pile(G, G.me)[et.i] : null;
    et.q = Math.min(et.q || 4, m?.n || 1);
    montre("2. Avec quel missile ?", `<p style="margin:0 0 10px">Cible : <b>${E(c.nom)}</b>, à ${km(d)} km.${c.site ? ` ${TY[c.site.t][2]}.` : ""}</p>` +
      (L.length ? L.map(x => `<button class="l" data-s="mis" data-v="${x.i}" aria-pressed="${x.i === et.i}" ${x.m.km < d ? 'disabled style="opacity:.4"' : ""}><img alt="" src="${root.Armes2.image(x.m.nom, x.m.fam)}"><span>${E(x.m.nom)}${x === conseil ? " · conseillé" : ""}<small>${root.Armes2.TYPE[x.q.c]} · ${x.q.v}</small><small>Portée ${km(x.m.km)} km · ${x.m.n} en stock${x.m.km < d ? " · trop loin" : ""}</small></span></button>`).join("") : "<p>Tu n’as plus de missiles. Achète-en dans « Construire ».</p>") +
      (m ? `<div class="o">${[1, 2, 4, 8].map(q => `<button data-s="qte" data-v="${q}" aria-pressed="${et.q === q}" ${q > m.n ? "disabled" : ""}>${q}</button>`).join("")}</div>` : "") +
      `<button class="go" data-s="feu" ${m ? "" : "disabled"}>${m ? `TIRER ${et.q} × ${E(m.nom)}` : "Aucun missile à portée"}</button>`, "att");
  },
  aide() {
    const { G } = J(), W = M(), g = W.ennemis(G.me).length;
    montre("Que faire ?", ligne("att", "", "🎯", g ? "Tirer un missile" : "Choisir un ennemi", g ? "Cible, missile, feu : 3 gestes" : "Déclarer la guerre à un pays") +
      ligne("front", "", "⚔", "Envoyer mon armée sur le front", "Les brigades se répartissent toutes seules") +
      ligne("onglet", "achat", "🏭", "Acheter du matériel", "Chars, missiles, usines") +
      ligne("onglet", "terre", "🪖", "Voir mes brigades", "Engins et composition") +
      `<p style="opacity:.75;font-size:14px">Sur la carte : bleu = toi, rouge = l’ennemi. Glisse une unité du doigt pour l’envoyer.</p>`);
  }
};
const dis = t => { const { G } = J(); root.__avis ? root.__avis(t) : (montre("Résultat", `<p>${E(t)}</p><button class="go" data-s="x">OK</button>`)); };
const vers = (a, b) => { const j = J(), W = M(), dx = W.ex(b.x, a.x); j.cam.x = a.x + dx / 2, j.cam.y = (a.y + b.y) / 2, j.cam.z = Math.max(1.2, Math.min(28, 260 / Math.max(4, Math.hypot(dx, b.y - a.y)))); };
const clic = ev => {
  const b = ev.target.closest("[data-s]");
  if (!b) { ev.target === el && ferme(); return; }
  const s = b.dataset.s, v = b.dataset.v, { G } = J(), W = M();
  if (s === "x") return ferme();
  if (s === "att" || s === "aide") return ecran[s]();
  if (s === "ennemi") return et.o = +v, ecran.att();
  if (s === "cat") return et.cat = v, ecran.att();
  if (s === "guerre") {
    const nom = W.PAYS[+v].nom;
    return montre("Déclarer la guerre ?", `<p>Tu vas entrer en guerre contre <b>${E(nom)}</b>. Ses alliés peuvent le suivre.</p><button class="go" data-s="oui" data-v="${v}">Déclarer la guerre</button>`, "att");
  }
  if (s === "oui") { const r = W.declare(G, G.me, +v); return typeof r === "string" && r ? montre("Impossible", `<p>${E(r)}</p>`, "att") : (et.o = +v, ecran.att()); }
  if (s === "site") { const x = sites(et.o).find(q => q.k === v); return et.c = { site: x, nom: x.n }, ecran.arme(); }
  if (s === "ville") return et.c = { v: +v, nom: W.VIL[+v].n }, ecran.arme();
  if (s === "mis") return et.i = +v, ecran.arme();
  if (s === "qte") return et.q = +v, ecran.arme();
  if (s === "feu") {
    const c = et.c, cible = c.site || W.VIL[c.v], base = W.porteeM(G, G.me, cible).b;
    const r = c.site ? frapperSite(G, c.site, et.i, et.q) : W.missiles(G, G.me, { v: cible }, et.q, et.i);
    if (typeof r === "string") return montre("Tir impossible", `<p>${E(r)}</p>`, "att");
    ferme(), base && vers(base, cible);
    const t = r.t ?? r.touches, q = r.q ?? r.tires;
    setTimeout(() => montre("Résultat du tir", `<p><b>${E(c.nom)}</b> : ${t} missile${t > 1 ? "s" : ""} sur ${q} ${t > 1 ? "ont" : "a"} touché, ${q - t} intercepté${q - t > 1 ? "s" : ""}.</p>${r.effet ? `<p>${E(r.effet[0].toUpperCase() + r.effet.slice(1))}.</p>` : ""}<button class="go" data-s="att">Nouvelle attaque</button>`), 11000);
    return;
  }
  if (s === "front") { const t = root.Ajouts.repartir(G); return montre("Mon armée", `<p>${E(t)}</p><button class="go" data-s="x">OK</button>`); }
  if (s === "onglet") { ferme(), document.querySelector(`#nav [data-v="${v}"]`)?.click(); }
};

/* Les deux gros boutons, visibles quand aucune fiche n'est ouverte. */
const boutons = () => {
  const jeu = document.getElementById("jeu"), nav = document.getElementById("pup");
  if (!jeu || !nav) return;
  const a = document.createElement("div");
  a.id = "actions", a.hidden = true, a.innerHTML = `<button data-s="att">🎯 Attaquer</button><button data-s="aide">Que faire ?</button>`;
  nav.parentNode.appendChild(a);
  a.addEventListener("click", e => { const b = e.target.closest("[data-s]"); b && ecran[b.dataset.s](); });
  setInterval(() => {
    const bas = document.getElementById("bas"), j = J();
    a.hidden = !j?.G || !nav.offsetHeight || !!(bas && bas.offsetHeight) || !!(el && !el.hidden) || !!document.getElementById("dial")?.offsetHeight;
  }, 400);
};
document.readyState === "loading" ? addEventListener("DOMContentLoaded", boutons) : boutons();
root.Cibles = { sites, frapperSite, carte, degat, ecran };
})(window);
