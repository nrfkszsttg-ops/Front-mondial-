/* Ajouts : impôts et emprunts, provocations, alliance, défenses dessinées, recherche,
   sections des brigades, répartition sur le front, quartiers des villes, éditeur. */
(root => {
const IMPOTS = [["revenu", "Impôt sur le revenu", .10], ["societes", "Impôt sur les sociétés", .07], ["tva", "TVA", .09], ["douane", "Droits de douane", .03], ["guerre", "Impôt de guerre", .08]];
const etat = G => {
  const a = G.aj || (G.aj = {});
  a.imp || (a.imp = { revenu: 1, societes: 1, tva: 1, douane: 1, guerre: 0 });
  a.dette || (a.dette = 0);
  a.lignes || (a.lignes = []);
  a.prov || (a.prov = {});
  return a;
};
const M = () => root.Monde;

/* ---------- Économie ---------- */
const niveau = (a, k) => a.imp[k] - (k === "guerre" ? 0 : 1);
const revenu = G => {
  if (!G.aj || !G.aj.imp) return 1;
  return IMPOTS.reduce((f, [k, , w]) => f + niveau(G.aj, k) * w, 1);
};
const pression = G => IMPOTS.reduce((s, [k, , w]) => s + niveau(etat(G), k) * w, 0);
const tranche = G => Math.max(5, Math.round(M().revenus(G, G.me) * 10));
const emprunter = (G, bons) => {
  const a = etat(G), n = G.n[G.me], m = tranche(G) * (bons ? 2 : 1);
  if (bons && !M().enGuerre(G.me)) return "Les bons de guerre ne se vendent qu’en temps de guerre.";
  if (a.dette + m > tranche(G) * 6) return "Personne ne veut te prêter davantage.";
  n.or += m, a.dette += m;
  bons && (n.sou = Math.max(0, n.sou - 3));
  M().note(G, "bon", `${bons ? "Bons de guerre" : "Emprunt"} : ${m} Md reçus.`);
  return "";
};
const rembourser = G => {
  const a = etat(G), n = G.n[G.me], m = Math.min(a.dette, tranche(G), Math.max(0, Math.floor(n.or)));
  if (!m) return a.dette ? "Tu n’as pas d’argent disponible." : "Tu n’as aucune dette.";
  n.or -= m, a.dette -= m;
  return "";
};

/* ---------- Provocations ---------- */
const PROV = [
  ["manoeuvres", "Manœuvres à la frontière", 2, -8],
  ["aerien", "Violation de l’espace aérien", 1, -14],
  ["cyber", "Cyberattaque", 4, -18],
  ["intox", "Campagne de désinformation", 3, -10],
  ["ambassadeur", "Rappel de l’ambassadeur", 0, -12],
  ["sanctions", "Sanctions commerciales", 2, -16],
  ["ultimatum", "Ultimatum", 0, -30]];
const provoquer = (G, b, k) => {
  const W = M(), a = etat(G), me = G.me, n = G.n[me], p = PROV.find(x => x[0] === k), nom = W.PAYS[b].nom;
  if (!p || !G.n[b] || !G.n[b].vie || b === me) return "Choisis un pays.";
  if (W.guerre(me, b)) return "Vous êtes déjà en guerre.";
  if ((a.prov[b] || 0) > G.t) return "Attends un peu avant de recommencer avec ce pays.";
  if (n.or < p[2]) return `Il faut ${p[2]} Md.`;
  n.or -= p[2], a.prov[b] = G.t + 48, W.bouge(G, me, b, p[3]);
  const x = G.n[b];
  k === "cyber" && (x.or = Math.max(0, x.or * .85));
  k === "intox" && (x.sou = Math.max(0, x.sou - 8));
  k === "sanctions" && (x.or = Math.max(0, x.or * .9), n.or = Math.max(0, n.or - 1));
  W.note(G, "info", `${p[1]} contre ${nom}.`);
  const r = W.rel(G, me, b), h = W.alea(G);
  if (!W.camp(me, b) && (r < -55 && h < .35 || k === "ultimatum" && r < -20 && h < .5)) {
    W.declare(G, b, me);
    if (W.guerre(me, b)) return `${nom} répond par la guerre.`;
  }
  if (h < .7) { n.or = Math.max(0, n.or - 2), W.bouge(G, me, b, -4); return `${nom} riposte : cyberattaque contre toi (2 Md perdus).`; }
  return `${nom} proteste officiellement.`;
};

/* ---------- Défenses dessinées ---------- */
const DEF = { tranchee: ["Tranchées", "#c9a46a", .6], mines: ["Champ de mines", "#ff9a2e", .8], dents: ["Dents de dragon", "#5fb4ff", 1] };
const longueur = p => p.reduce((s, q, i) => i ? s + Math.hypot(M().ex(q[0], p[i - 1][0]), q[1] - p[i - 1][1]) : 0, 0);
const coutLigne = (k, p) => Math.max(1, Math.round(longueur(p) * DEF[k][2]));
const ajouterLigne = (G, k, pts) => {
  const a = etat(G), n = G.n[G.me], W = M();
  if (pts.length < 2) return "Trace une ligne avec le doigt.";
  if (a.lignes.length >= 30) return "Trente ouvrages au maximum.";
  if (pts.some(([x, y]) => G.own[W.cell(x, y)] !== G.me)) return "Dessine sur ton propre territoire.";
  const l = longueur(pts), c = coutLigne(k, pts);
  if (l > 25) return "Ligne trop longue : fais-la en plusieurs fois.";
  if (n.or < c) return `Il faut ${c} Md.`;
  n.or -= c;
  a.lignes.push({ k, p: pts.map(q => [Math.round(q[0] * 100) / 100, Math.round(q[1] * 100) / 100]), av: 0, h: Math.max(12, Math.round(l * 18)) });
  return "";
};
const pres = (l, x, y, d) => {
  const W = M(), p = l.p;
  for (let i = 1; i < p.length; i++) {
    const ax = W.ex(p[i - 1][0], x), ay = p[i - 1][1] - y, bx = W.ex(p[i][0], x), by = p[i][1] - y;
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    if (Math.hypot(ax + t * dx, ay + t * dy) < d) return true;
  }
  return false;
};
const finies = G => (G.aj && G.aj.lignes || []).filter(l => l.av >= 1);
const defense = (G, u) => u.n === G.me && finies(G).some(l => l.k === "tranchee" && pres(l, u.x, u.y, 1)) ? 1.3 : 1;
const vitesse = (G, u) => {
  const L = finies(G);
  if (!L.length || !M().guerre(u.n, G.me)) return 1;
  let v = 1;
  for (const l of L) {
    if (l.k === "dents" && (u.t === "char" || u.t === "mec") && pres(l, u.x, u.y, .9)) v = Math.min(v, .25);
    if (l.k === "mines" && pres(l, u.x, u.y, .9)) v = Math.min(v, .5);
  }
  return v;
};

/* ---------- Avance du temps ---------- */
const tick = (G, dt) => {
  const a = G.aj;
  if (!a) return;
  const me = G.me, n = G.n[me], W = M();
  for (const l of a.lignes || []) if (l.av < 1) {
    const sapeurs = G.u.some(u => u.n === me && u.t === "gen" && pres(l, u.x, u.y, 3));
    l.av = Math.min(1, l.av + dt * (sapeurs ? 2 : 1) / l.h);
    l.av >= 1 && W.note(G, "bon", `${DEF[l.k][0]} : ouvrage terminé.`);
  }
  for (const l of a.lignes || []) if (l.av >= 1 && l.k === "mines") for (const u of G.u)
    W.guerre(u.n, me) && pres(l, u.x, u.y, .9) && (u.p = Math.max(1, u.p * (1 - .004 * dt)), u.m = Math.max(0, u.m - .3 * dt));
  const j = Math.floor(G.t / 24);
  if (a.jour !== j) {
    if (a.jour != null) {
      a.dette && (n.or = Math.max(0, n.or - a.dette * .001));
      a.imp && (n.sou = Math.max(0, Math.min(100, n.sou - pression(G) * 1.5)));
    }
    a.jour = j;
  }
};

/* ---------- Recherche ---------- */
const BRANCHES = {
  ge: ["Guerre électronique", [["Brouillage de drones", "Défense aérienne +15 %", { dca: .15 }], ["Écoute radio", "Vision +20 %", { ren: .2 }], ["Leurres", "Protection +8 %", { def: .08 }], ["Brouillage de zone", "Défense aérienne +20 %", { dca: .2 }]]],
  rep: ["Réparation", [["Ateliers de campagne", "Chars et mécanisés +6 %", { char: .06, mec: .06 }], ["Pièces en 3D", "Production +10 %", { ind: .1 }], ["Dépannage avancé", "Vitesse +8 %", { vit: .08 }], ["Maintenance prédictive", "Toutes les unités +5 %", { all: .05 }]]],
  com: ["Transmissions", [["Radios chiffrées", "Toutes les unités +4 %", { all: .04 }], ["Liaison satellite", "Vision +20 %", { ren: .2 }], ["Réseau tactique", "Artillerie +12 %", { art: .12 }], ["Commandement unifié", "Moral +6 %", { moral: .06 }]]],
  gen: ["Génie", [["Ponts rapides", "Vitesse +10 %", { vit: .1 }], ["Abris préfabriqués", "Protection +8 %", { def: .08 }], ["Déminage robotisé", "Assaut +12 %", { ass: .12 }], ["Fortification lourde", "Protection +12 %", { def: .12 }]]],
  med: ["Santé", [["Brancardiers", "Moral +4 %", { moral: .04 }], ["Hôpital de campagne", "Infanterie +8 %", { inf: .08 }], ["Évacuation aérienne", "Moral +6 %", { moral: .06 }], ["Médecine de l’avant", "Toutes les unités +5 %", { all: .05 }]]],
  mis: ["Missiles", [["Guidage amélioré", "Portée +10 %", { part: .1 }], ["Chaîne de missiles", "Production +8 %", { ind: .08 }], ["Missiles furtifs", "Aviation +10 %", { avi: .1 }], ["Frappe en profondeur", "Portée +25 %", { part: .25 }]]]
};

/* ---------- Composition d'une brigade ---------- */
/* Dotation type d'une brigade à effectif complet : [désignation, nombre, rôle]. Chars et canons viennent du jeu. */
const DOTATION = {
  inf: [["VL", 140, "véhicules légers tout-terrain"], ["camion", 160, "camions de transport"], ["mortier", 24, "mortiers de 81 et 120 mm"], ["antichar", 36, "postes de missiles antichars"], ["sol-air", 12, "postes sol-air portables"]],
  mec: [["blin", 130, "combat d’infanterie"], ["mortier", 24, "mortiers sur véhicule"], ["dca", 8, "véhicules sol-air"], ["genie", 10, "engins du génie"], ["depan", 14, "dépanneurs"], ["pc", 24, "véhicules de commandement"], ["camion", 180, "camions de ravitaillement"]],
  char: [["blin", 55, "blindés d’accompagnement"], ["appui", 18, "canons automoteurs"], ["dca", 8, "véhicules sol-air"], ["genie", 12, "engins du génie"], ["depan", 16, "dépanneurs"], ["pc", 20, "véhicules de commandement"], ["camion", 220, "camions et citernes"]],
  art: [["muni", 72, "porteurs de munitions"], ["radar", 4, "radars de contre-batterie"], ["pc", 18, "postes de tir et de commandement"], ["dca", 6, "véhicules sol-air"], ["camion", 120, "camions de ravitaillement"]],
  ass: [["VL", 90, "véhicules légers"], ["helico", 24, "hélicoptères de manœuvre"], ["mortier", 18, "mortiers de 120 mm"], ["antichar", 30, "postes de missiles antichars"], ["camion", 60, "camions de transport"]],
  gen: [["genie", 40, "engins de terrassement"], ["pont", 16, "engins de franchissement"], ["demin", 12, "engins de déminage"], ["camion", 110, "camions"]],
  uas: [["drone", 180, "drones d’attaque"], ["obs", 40, "drones d’observation"], ["station", 24, "stations de pilotage"], ["guerre", 8, "véhicules de guerre électronique"], ["camion", 60, "camions"]]
};
const NOM = { VL: "Véhicules légers", camion: "Camions", mortier: "Mortiers", antichar: "Lance-missiles antichars", "sol-air": "Missiles sol-air", blin: "Véhicules blindés", dca: "Défense sol-air", genie: "Génie", depan: "Dépannage", pc: "Commandement", appui: "Artillerie", muni: "Munitions", radar: "Radars", helico: "Hélicoptères", pont: "Ponts", demin: "Déminage", drone: "Drones", obs: "Drones d’observation", station: "Stations", guerre: "Guerre électronique" };
const compo = (u, ars = {}) => {
  const r = Math.max(0, Math.min(1, u.p / (u.pm || 1))), req = u.eq0 ? Math.min(1, u.eq / u.eq0) : r, L = [];
  const modele = k => (k === "blin" ? ars.blin : k === "appui" ? ars.art : k === "drone" ? ars.dr : "") || "";
  if (u.mat) for (const [k, n] of Object.entries(u.mat)) L.push({ n: k, q: Math.round(n * req), d: "en dotation" });
  else if (u.t === "art") L.push({ n: ars.art || "Canons", q: Math.round(u.eq ?? 72 * r), d: "pièces d’artillerie" });
  else if (u.t === "char" || u.t === "mec" && u.eq >= 1) L.push({ n: ars.char || "Chars", q: Math.round(u.eq ?? 120 * r), d: "chars de combat" });
  for (const [k, n, d] of DOTATION[u.t] || []) if (!(u.mat && (k === "blin" || k === "appui"))) L.push({ n: modele(k) || NOM[k], q: Math.round(n * r), d });
  return L.filter(x => x.q > 0);
};
const sections = (u, ars) => {
  const total = Math.round(u.p), nb = 4, par = Math.floor(total / nb), L = compo(u, ars), engins = L.reduce((s, x) => s + x.q, 0);
  const noms = u.t === "char" ? ["chars", "chars", "mécanisé", "appui"] : u.t === "art" ? ["canons", "canons", "lance-roquettes", "appui"] : u.t === "mec" ? ["mécanisé", "mécanisé", "chars", "appui"] : ["infanterie", "infanterie", "infanterie", "appui"];
  const ligne = (g, d) => `<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-top:1px solid #ffffff22"><span>${g}</span><span style="white-space:nowrap;font-weight:700">${d}</span></div>`;
  return `<div style="margin:0 14px 8px;font-size:14px"><div style="display:flex;justify-content:space-between;font-weight:700;padding:4px 0;color:#f0c35a"><span>Composition</span><span>${engins.toLocaleString("fr-FR")} engins · ${total.toLocaleString("fr-FR")} h</span></div>` +
    L.map(x => ligne(`${x.n}<small style="display:block;opacity:.65">${x.d}</small>`, x.q.toLocaleString("fr-FR"))).join("") +
    `<details><summary style="min-height:36px;line-height:36px">Bataillons et sections</summary>` + noms.map((t, i) => {
      const h = i === nb - 1 ? total - par * (nb - 1) : par;
      return ligne(`${i + 1}<sup>${i ? "e" : "er"}</sup> bataillon, ${t}`, `${h.toLocaleString("fr-FR")} h, ${Math.max(1, Math.round(h / 35))} sections`);
    }).join("") + `</details></div>`;
};

/* ---------- Répartir sur le front ---------- */
const front = G => {
  const W = M(), me = G.me, o = G.own, P = [];
  for (let i = 0; i < o.length; i++) if (o[i] === me)
    for (const j of [i - 1, i + 1, i - W.W, i + W.W]) if (o[j] && o[j] !== me && W.guerre(me, o[j])) { P.push([i % W.W + .5, (i / W.W | 0) + .5]); break; }
  return P.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
};
const repartir = G => {
  const W = M(), P = front(G), U = G.u.filter(u => u.n === G.me && W.TYPES[u.t].cb);
  if (!P.length) return "Tu n’as pas de front terrestre.";
  const reste = [...U];
  let k = 0;
  const nb = reste.length;
  for (let i = 0; i < nb; i++) {
    const [x, y] = P[Math.floor((i + .5) * P.length / nb)];
    reste.sort((a, b) => Math.hypot(W.ex(a.x, x), a.y - y) - Math.hypot(W.ex(b.x, x), b.y - y));
    const u = reste.shift();
    W.aller(G, [u.id], x, y), k++;
  }
  return `${k} brigades partent se répartir sur le front.`;
};

root.Ajouts = { etat, revenu, defense, vitesse, tick, emprunter, rembourser, provoquer, ajouterLigne, repartir, sections, compo, IMPOTS, PROV, DEF, BRANCHES, tranche, coutLigne };

/* ---------- Écran ---------- */
if (typeof document === "undefined") return;
let onglet = "eco", cible = 0, outil = null, trait = null, dit = "", ouvert = false, peint = "moi", typeU = "inf";
const J = () => root.__jeu;
const el = (tag, css, html) => { const e = document.createElement(tag); e.style.cssText = css; html != null && (e.innerHTML = html); return e; };
const BTN = "min-height:40px;padding:6px 10px;border-radius:10px;border:1px solid #33414f;background:#1a2430;color:#fff;font:600 14px system-ui,sans-serif";
const b = (a, v, t, actif) => `<button data-x="${a}" data-v="${v}" style="${BTN}${actif ? ";border-color:#f0c35a;background:#3a3017" : ""}">${t}</button>`;
const rangee = h => `<div style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">${h}</div>`;

const monter = () => {
  const jeu = document.getElementById("jeu"), carte = document.getElementById("carte");
  if (!jeu || !carte || !J()) return setTimeout(monter, 500);
  const W = M();
  Object.assign(W.TECH, BRANCHES);
  const calque = el("canvas", "position:absolute;left:0;top:0;pointer-events:none;touch-action:none");
  calque.id = "ajouts";
  carte.insertAdjacentElement("afterend", calque);
  const ouvre = el("button", BTN + ";position:absolute;left:8px;bottom:170px;z-index:6;display:none;box-shadow:0 2px 10px #0008", "⚒ État");
  const panneau = el("div", "position:absolute;left:6px;right:6px;bottom:84px;max-height:52vh;overflow:auto;z-index:7;display:none;padding:10px;border-radius:14px;background:#0f1720f7;border:1px solid #33414f;color:#fff;font:14px system-ui,sans-serif");
  const barre = el("div", "position:absolute;left:8px;right:8px;bottom:84px;z-index:8;display:none;padding:8px;border-radius:12px;background:#0f1720f7;border:1px solid #f0c35a;color:#fff;font:14px system-ui,sans-serif;text-align:center");
  jeu.append(ouvre, panneau, barre);

  const dessine = () => {
    const G = J().G, n = G.n[G.me], a = etat(G);
    const tabs = rangee([["eco", "Économie"], ["dip", "Provoquer"], ["def", "Défenses"], ["ed", "Éditeur"]].map(([k, t]) => b("onglet", k, t, k === onglet)).join("") + b("ferme", "", "✕")).replaceAll("padding:6px 10px;","padding:6px 7px;").replaceAll("600 14px","600 13px");
    let h = "";
    if (onglet === "eco") {
      h = IMPOTS.map(([k, t]) => `<div style="margin-top:6px">${t}</div>` + rangee((k === "guerre" ? ["Aucun", "Modéré", "Lourd"] : ["Bas", "Normal", "Haut"]).map((x, i) => b("imp", k + ":" + i, x, a.imp[k] === i)).join(""))).join("") +
        `<p>Revenus : <b>${Math.round(revenu(G) * 100)} %</b>. ${pression(G) > 0 ? "Le soutien baisse chaque jour." : pression(G) < 0 ? "Le soutien remonte chaque jour." : "Soutien stable."}</p>` +
        `<p>Dette : <b>${Math.round(a.dette)} Md</b> (0,1 % d’intérêts par jour)</p>` +
        rangee(b("emp", "", `Emprunter ${tranche(G)} Md`) + b("bons", "", `Bons de guerre ${tranche(G) * 2} Md`) + b("remb", "", "Rembourser"));
    } else if (onglet === "dip") {
      const L = W.PAYS.map((p, i) => i).filter(i => i && i !== G.me && G.n[i] && G.n[i].vie && !W.fac(i)).sort((x, y) => W.PAYS[x].nom.localeCompare(W.PAYS[y].nom, "fr"));
      h = `<select data-x="pays" style="${BTN};width:100%"><option value="0">Choisis un pays</option>${L.map(i => `<option value="${i}"${i === cible ? " selected" : ""}>${W.PAYS[i].nom} (${W.rel(G, G.me, i)})</option>`).join("")}</select>` +
        rangee(PROV.map(p => b("prov", p[0], p[1] + (p[2] ? ` · ${p[2]} Md` : ""))).join("")) +
        `<h3 style="margin:10px 0 4px">Ton alliance</h3><input id="aj_al" maxlength="40" placeholder="Nom de l’alliance" style="${BTN};width:60%"> ${b("alliance", "", "Fonder")}`;
    } else if (onglet === "def") {
      h = `<p style="margin:4px 0">Choisis un ouvrage, puis trace-le au doigt sur ton territoire.</p>` +
        rangee(Object.entries(DEF).map(([k, d]) => b("trace", k, d[0])).join("")) +
        `<p style="font-size:13px;color:#aab6c3">Tranchées : tes brigades résistent 30 % mieux. Mines : pertes et ralentissement ennemis. Dents de dragon : bloquent presque les blindés. Des sapeurs proches doublent la vitesse.</p>` +
        a.lignes.map((l, i) => `<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #ffffff22;padding:4px 0"><span>${DEF[l.k][0]} : ${l.av >= 1 ? "prêt" : Math.round(l.av * 100) + " %"}</span>${b("efface", i, "Retirer")}</div>`).join("") +
        rangee(b("repartir", "", "Répartir mes brigades sur le front"));
    } else if (!G.sab) {
      h = `<p>L’éditeur s’ouvre dans une partie <b>Bac à sable</b> (Nouvelle partie).</p>`;
    } else {
      const L = W.PAYS.map((p, i) => i).filter(i => i && i !== G.me && G.n[i] && G.n[i].vie && !W.fac(i)).sort((x, y) => W.PAYS[x].nom.localeCompare(W.PAYS[y].nom, "fr"));
      h = `<p style="margin:4px 0">Compose ta mission. Elle est gardée avec la partie.</p><select data-x="pays" style="${BTN};width:100%"><option value="0">Choisis l’adversaire</option>${L.map(i => `<option value="${i}"${i === cible ? " selected" : ""}>${W.PAYS[i].nom}</option>`).join("")}</select>` +
        rangee(b("guerre", "", "Déclarer la guerre")) +
        `<div>Camp</div>` + rangee(b("camp", "moi", "Le mien", peint === "moi") + b("camp", "lui", "Adversaire", peint === "lui")) +
        `<div>Brigade</div>` + rangee([["inf", "Infanterie"], ["mec", "Mécanisée"], ["char", "Chars"], ["art", "Artillerie"], ["gen", "Sapeurs"]].map(([k, t]) => b("typeU", k, t, typeU === k)).join("")) +
        rangee(b("trace", "peindre", "Peindre le territoire") + b("trace", "unite", "Placer des brigades"));
    }
    panneau.innerHTML = tabs + (dit ? `<div style="margin:6px 0;color:#f0c35a">${dit}</div>` : "") + h;
  };
  const montre = v => { ouvert = v; panneau.style.display = v ? "block" : "none"; v && dessine(); };
  const finOutil = () => { outil = null, trait = null, calque.style.pointerEvents = "none", barre.style.display = "none"; };
  const prendre = k => {
    const G = J().G;
    if ((k === "peindre" || k === "unite") && peint === "lui" && !cible) { dit = "Choisis d’abord l’adversaire."; return dessine(); }
    outil = k, dit = "", montre(false), calque.style.pointerEvents = "auto", barre.style.display = "block";
    barre.innerHTML = `${k === "peindre" ? "Glisse pour peindre" : k === "unite" ? "Touche la carte pour placer" : DEF[k][0] + " : trace la ligne"} &nbsp; ${b("fin", "", "Terminer")}`;
  };

  ouvre.onclick = () => { dit = ""; montre(!ouvert); };
  barre.onclick = e => { e.target.dataset.x === "fin" && (finOutil(), montre(true)); };
  panneau.addEventListener("change", e => { e.target.dataset.x === "pays" && (cible = +e.target.value); });
  panneau.onclick = e => {
    const t = e.target.closest("button[data-x]");
    if (!t) return;
    const G = J().G, a = etat(G), x = t.dataset.x, v = t.dataset.v;
    dit = "";
    if (x === "ferme") return montre(false);
    if (x === "onglet") onglet = v;
    if (x === "imp") { const [k, i] = v.split(":"); a.imp[k] = +i; }
    if (x === "emp") dit = emprunter(G, false);
    if (x === "bons") dit = emprunter(G, true);
    if (x === "remb") dit = rembourser(G);
    if (x === "prov") dit = provoquer(G, cible, v);
    if (x === "alliance") dit = W.cree(G, panneau.querySelector("#aj_al").value) || "Alliance fondée.";
    if (x === "efface") a.lignes.splice(+v, 1);
    if (x === "repartir") dit = repartir(G);
    if (x === "guerre") dit = cible ? W.declare(G, G.me, cible) || "La guerre est déclarée." : "Choisis l’adversaire.";
    if (x === "camp") peint = v;
    if (x === "typeU") typeU = v;
    if (x === "trace") return prendre(v);
    dessine();
  };

  const monde = e => { const r = carte.getBoundingClientRect(); return J().inv(e.clientX - r.left, e.clientY - r.top); };
  const pinceau = ([x, y]) => {
    const G = J().G, qui = peint === "moi" ? G.me : cible;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const c = W.cell(x + i, y + j);
      if (W.geo[c]) { G.own[c] = qui; for (const v of W.VIL) W.cell(v.x, v.y) === c && (G.vo[v.i] = qui); }
    }
    G.ov++;
  };
  calque.addEventListener("pointerdown", e => {
    if (!outil) return;
    e.preventDefault();
    const p = monde(e), G = J().G;
    if (outil === "unite") {
      if (!W.geo[W.cell(p[0], p[1])]) return;
      const u = W.ajoute(G, peint === "moi" ? G.me : cible, typeU, p[0], p[1]);
      G.u.includes(u) || G.u.push(u);
      return;
    }
    calque.setPointerCapture(e.pointerId), trait = [p], outil === "peindre" && pinceau(p);
  });
  calque.addEventListener("pointermove", e => {
    if (!trait) return;
    const p = monde(e), d = trait[trait.length - 1];
    if (Math.hypot(W.ex(p[0], d[0]), p[1] - d[1]) < .35) return;
    trait.push(p), outil === "peindre" && pinceau(p);
  });
  const lache = () => {
    if (!trait) return;
    if (DEF[outil]) { const m = ajouterLigne(J().G, outil, trait); barre.firstChild.textContent = m || `${DEF[outil][0]} : chantier lancé. `; }
    trait = null;
  };
  calque.addEventListener("pointerup", lache), calque.addEventListener("pointercancel", () => { trait = null; });

  const cx = calque.getContext("2d");
  const image = () => {
    requestAnimationFrame(image);
    const j = J(), G = j.G, enJeu = !!(G && jeu.offsetHeight > 0);
    const debut = !!document.querySelector(".entree, [data-a=neuve]") || !document.getElementById("titre").hidden;
    ouvre.style.display = enJeu && !debut && !outil && !(document.getElementById("bas").offsetHeight > 8) ? "block" : "none";
    const w = carte.clientWidth, h = carte.clientHeight, r = Math.min(2, root.devicePixelRatio || 1);
    (calque.width !== Math.round(w * r) || calque.height !== Math.round(h * r)) && (calque.width = Math.round(w * r), calque.height = Math.round(h * r), calque.style.width = w + "px", calque.style.height = h + "px");
    cx.setTransform(r, 0, 0, r, 0, 0), cx.clearRect(0, 0, w, h);
    if (!enJeu || debut) return;
    const { px, py, cam } = j, z = cam.z, vu = (X, Y) => X > -60 && Y > -60 && X < w + 60 && Y < h + 60;
    /* ouvrages */
    const lignes = (G.aj && G.aj.lignes || []).slice();
    trait && DEF[outil] && lignes.push({ k: outil, p: trait, av: 1 });
    for (const l of lignes) {
      cx.save(), cx.globalAlpha = l.av >= 1 ? 1 : .45 + .35 * l.av, cx.strokeStyle = cx.fillStyle = DEF[l.k][1], cx.lineWidth = 3, cx.lineJoin = "round";
      const P = l.p.map(([x, y]) => [px(x, y), py(y, x)]);
      cx.beginPath(), P.forEach(([X, Y], i) => i ? cx.lineTo(X, Y) : cx.moveTo(X, Y));
      l.k === "mines" && cx.setLineDash([2, 8]), cx.stroke(), cx.setLineDash([]);
      for (let i = 1; i < P.length; i++) {
        const [ax, ay] = P[i - 1], [bx, by] = P[i], d = Math.hypot(bx - ax, by - ay), n = Math.min(60, Math.floor(d / 12));
        for (let q = 0; q < n; q++) {
          const X = ax + (bx - ax) * q / n, Y = ay + (by - ay) * q / n;
          if (!vu(X, Y)) continue;
          if (l.k === "dents") cx.beginPath(), cx.moveTo(X, Y - 6), cx.lineTo(X + 5, Y + 4), cx.lineTo(X - 5, Y + 4), cx.fill();
          else if (l.k === "mines") cx.beginPath(), cx.arc(X, Y + (q % 2 ? 5 : -5), 2.6, 0, 7), cx.fill();
          else cx.fillRect(X - 1, Y - 6, 2, 12);
        }
      }
      cx.restore();
    }
  };
  image();
};
addEventListener("load", monter);
})(typeof window !== "undefined" ? window : globalThis);
