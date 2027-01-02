/* Accélérateur ⏩ : avance vite jusqu’à l’objectif en cours, puis rend la vitesse normale. */
(root => {
const A = { a: null, msg: "" };
const duree = g => { const q = root.Armes2.info(g.mod, g.fam); return root.Armes2.DUREE[q.c] + .45 * Math.min(4, Math.ceil(g.q || 1)); };
const vols = fx => fx.filter(g => g.k === "missile" && (performance.now() - g.d) / 1e3 < duree(g));
const livraisons = G => (G.liv || []).filter(l => l.n === G.me).length;
const formations = G => (G.n[G.me].for || []).length;
const cible = G => { for (const o of G.ops || []) { if (["plan", "pause", "fini"].includes(o.et) || o.k === "def" || o.k === "blo" || o.k === "fra") continue; const i = (o.v || []).find(i => G.vo[i] !== G.me); if (i != null) return i; } };
const retard = G => { if (!G.obj || G.camp) return null; const c = root.Obj.compte(G); const L = [["t", "brigades"], ["a", "avions"], ["m", "navires"]].filter(([k]) => c[k] < G.obj[k]); return L.length ? L.map(([k, n]) => G.obj[k] + " " + n).join(", ") : null; };
const somme = G => { const c = root.Obj.compte(G), w = root.Obj.attendu(G); return c.t + c.a + c.m + w.t + w.a + w.m; };
const choisir = (G, fx) => {
  if (vols(fx).length) return { type: "vol", nom: "l’impact" };
  if (root.Multi?.on) return null;
  const r = retard(G);
  if (r) return { type: "obj", nom: "ton objectif (" + r + ")", jour: -1, vu: somme(G), depuis: G.t };
  const i = cible(G);
  if (i != null) return { type: "ville", i, nom: "la prise de " + root.Monde.VIL[i].n };
  const ids = G.u.filter(u => u.n === G.me && u.path.length).map(u => u.id);
  if (ids.length) return { type: "unites", ids, nom: "l’arrivée de tes unités" };
  if (livraisons(G)) return { type: "liv", n: livraisons(G), nom: "la prochaine livraison" };
  if (formations(G)) return { type: "for", n: formations(G), nom: "la fin de la prochaine formation" };
  return null;
};
const atteint = (G, fx, a) => a.type === "vol" ? !vols(fx).length
  : a.type === "ville" ? G.vo[a.i] === G.me
  : a.type === "unites" ? !G.u.some(u => a.ids.includes(u.id) && u.path.length)
  : a.type === "obj" ? !retard(G)
  : a.type === "liv" ? livraisons(G) < a.n : formations(G) < a.n;
const fin = m => { A.a = null, A.msg = m; };
A.stop = () => { A.a = null; };
A.bascule = (G, fx) => {
  if (A.a) return A.a = null, "Accélération arrêtée.";
  const a = choisir(G, fx);
  if (!a) return "Aucun objectif en cours : tire un missile, déplace une unité ou lance un plan.";
  a.t0 = G.t, A.a = a;
  return "⏩ Accéléré jusqu’à " + a.nom + ".";
};
/* Rend la vitesse du temps à appliquer (0 = vitesse normale). */
A.tick = (G, fx, dt) => {
  const a = A.a;
  if (!a) return 0;
  if (a.type === "vol") {
    for (const g of fx) if (g.k === "missile") g.d -= dt * 4000;
    if (atteint(G, fx, a)) fin("Objectif atteint : impact.");
    return 0;
  }
  if (G.fin) return fin(""), 0;
  if (G.q.length) return 0;
  if (a.type === "obj") {
    /* l’état-major forme et commande jusqu’au chiffre demandé */
    const j = G.t / 24 | 0;
    if (j !== a.jour) {
      a.jour = j, root.Obj.jour(G, 0);
      const v = somme(G);
      if (v > a.vu) a.vu = v, a.depuis = G.t;
    }
    if (atteint(G, fx, a)) return fin("Objectif atteint."), 0;
    if (G.t - a.depuis > 24 * 150) return fin("Objectif bloqué : " + (Object.values(G.obj.e || {}).filter(Boolean)[0] || "plus rien ne progresse.")), 0;
    return 200;
  }
  if (atteint(G, fx, a)) return fin("Objectif atteint."), 0;
  if (G.t - a.t0 > 2160) return fin("Arrêt après 90 jours : l’objectif n’est pas encore atteint."), 0;
  return 30;
};
root.Accel = A;
})(window);
