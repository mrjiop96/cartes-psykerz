(() => {
  // premier passage après 5 min, puis toutes les 30 min ; un modo peut la montrer avec !montrecartes
  const REGLAGES = { chaine: 'psykerz_', commande: '!montrecartes', premier: 5, toutesLes: 30, duree: 12, pause: 2 };
  const annonce = document.getElementById('annonce');
  dessinerCartes(document.getElementById('eventail'));
  let fin = 0, dernier = -Infinity;

  function montrer() {
    dernier = Date.now();
    clearTimeout(fin);
    annonce.classList.add('joue');
    fin = setTimeout(cacher, REGLAGES.duree * 1000);
  }
  function cacher() {
    annonce.classList.add('sort'); // les cartes redescendent avant de disparaître
    annonce.classList.remove('joue');
    setTimeout(() => annonce.classList.remove('sort'), 450);
  }

  ecouterChat(REGLAGES.chaine, (m) => {
    if (!m.modo || m.texte.toLowerCase() !== REGLAGES.commande) return;
    if (m.streamer || Date.now() - dernier > REGLAGES.pause * 60000) montrer();
  }, () => {});

  if (new URLSearchParams(location.search).has('essai')) {
    document.body.classList.add('essai');
    const b = document.getElementById('revoir');
    b.hidden = false;
    b.onclick = () => { cacher(); setTimeout(montrer, 600); };
    setTimeout(montrer, 400);
  } else {
    setTimeout(() => { montrer(); setInterval(montrer, REGLAGES.toutesLes * 60000); }, REGLAGES.premier * 60000);
  }
  // Mise à jour automatique, comme la roue : la page se recharge si un fichier a changé, jamais pendant l'animation.
  const FICHIERS = ['index.html', 'style.css', 'dessins.js', 'chat.js', 'cartes.js'];
  const lireFichiers = (cache) => Promise.all(FICHIERS.map(async (f) => {
    const rep = await fetch(f, { cache });
    if (!rep.ok) throw new Error(`${f} : ${rep.status}`);
    return rep.text();
  })).then((t) => t.join('\n'));
  let enPlace = null;
  async function verifier() {
    try {
      enPlace ??= await lireFichiers('force-cache');
      if (await lireFichiers('reload') !== enPlace && !annonce.classList.contains('joue')) location.reload();
    } catch { /* pas de réseau : on réessaie au prochain passage */ }
  }
  if (location.protocol.startsWith('http') && !location.search.includes('essai')) { verifier(); setInterval(verifier, 120000); }

  window.cartes = { montrer, cacher, verifier };
})();
