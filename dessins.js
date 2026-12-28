// Dessins originaux (pas les vraies cartes du jeu) : ils servent seulement à annoncer CommuCards.
window.CARTES = [
  { nom: 'Le fantôme', fond: '#3A1A66', art: '<circle cx="50" cy="50" r="38" fill="#7A35D6"/><path d="M28 88V48a22 22 0 0 1 44 0v40l-7-7-7 7-8-7-8 7-7-7Z" fill="#FFF3DF"/><circle cx="42" cy="48" r="4" fill="#1B0B30"/><circle cx="58" cy="48" r="4" fill="#1B0B30"/><ellipse cx="50" cy="61" rx="5" ry="7" fill="#1B0B30"/>' },
  { nom: 'Le sorcier', fond: '#7A35D6', art: '<path d="M50 6 72 62H28Z" fill="#1B0B30"/><path d="M50 6c6 0 16 5 20 12-6-2-11-1-14 3Z" fill="#1B0B30"/><ellipse cx="50" cy="63" rx="37" ry="8" fill="#1B0B30"/><path d="M34 53h32l3 8H31Z" fill="#FFB224"/><path d="M34 70h32c0 14-7 22-16 27-9-5-16-13-16-27Z" fill="#FFF3DF"/><path d="m20 22 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM82 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#FFB224"/>' },
  { nom: 'La flamme', fond: '#1B0B30', art: '<path d="M50 97C26 97 14 80 14 62c0-20 17-27 19-54 15 9 22 21 23 34 6-4 9-10 9-17 13 11 21 24 21 38 0 20-14 34-36 34Z" fill="#F2541B"/><path d="M50 91c-13 0-20-9-20-19 0-11 11-16 14-28 9 7 13 15 13 23 4-2 6-5 7-9 5 5 7 10 7 15 0 11-8 18-21 18Z" fill="#FFB224"/>' },
  { nom: 'Le rover', fond: '#F2541B', art: '<circle cx="76" cy="22" r="13" fill="#FFB224"/><path d="M-20 82C2 71 32 75 50 75s42-8 70 4v60H-20Z" fill="#8E2C10"/><path d="M18 66V54l12-3 9-17h24l10 17 10 4v11Z" fill="#FFF3DF"/><path d="m36 50 6-11h17l6 11Z" fill="#3A1A66"/><g fill="#1B0B30"><circle cx="30" cy="71" r="11"/><circle cx="70" cy="71" r="11"/></g><g fill="#FFF3DF"><circle cx="30" cy="71" r="4"/><circle cx="70" cy="71" r="4"/></g><path d="M66 34V18" stroke="#FFF3DF" stroke-width="3"/><circle cx="66" cy="17" r="3" fill="#FFF3DF"/>' },
  { nom: 'Le pilote', fond: '#FFB224', art: '<path d="M14 56a36 36 0 0 1 72 0v22c0 8-5 12-12 12H26c-7 0-12-4-12-12Z" fill="#7A35D6"/><path d="M22 52h56v14c0 5-4 8-9 8H31c-5 0-9-3-9-8Z" fill="#1B0B30"/><path d="m30 58 10-6h8l-14 14c-3-1-4-4-4-8Z" fill="#FFF3DF"/><path d="M45 21h10v28H45Z" fill="#FFF3DF"/>' },
];
window.dessinerCartes = (boite) => {
  boite.innerHTML = window.CARTES.map((c, i) => `<div class="carte" style="--n:${i - 2}">
    <svg viewBox="0 0 100 100" style="background:${c.fond}" aria-hidden="true">${c.art}</svg><b>${c.nom}</b></div>`).join('');
};
