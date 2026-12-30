# Système Solaire & Inclinaison de la Terre

Application Web interactive **100 % Vanilla HTML/CSS/JS** (sans dépendance externe) simulant les orbites elliptiques de Kepler, les éphémérides astronomiques depuis J2000.0, les marées Terre–Lune–Soleil et l'impact de l'inclinaison de la Terre (23,44°) sur les saisons, l'ensoleillement et le climat.

- **Démo en ligne (FR)** : [gaillard-thierry.fr/outils/systeme-solaire/](https://www.gaillard-thierry.fr/outils/systeme-solaire/)
- **Live Demo (EN)** : [gaillard-thierry.com/tools/solar-system/](https://www.gaillard-thierry.com/tools/solar-system/)

## Fonctionnalités

- **Système Solaire (Kepler & Lagrange)** : vitesses orbitales et rotations propres proportionnelles à la réalité, éphémérides J2000.0, curseur de vitesse (1 j/s à 10 ans/s), exagération de l'excentricité (1× à 4×) avec points de *Périhélie* / *Aphélie*, **Ceinture principale d'astéroïdes** et **Ceinture de Kuiper**, 5 planètes naines UAI (Cérès, Pluton, Hauméa, Makémaké, Éris) et points de Lagrange L1–L5.
- **Focus Terre (23,4°)** :
  - **Vues 3D, Profil et Angles** : contours continentaux réels (*Natural Earth 110m Land*), terminateur jour/nuit exact, calcul de la durée du jour, de la hauteur solaire maximale et de l'insolation selon la date, la latitude et l'inclinaison (0° à 90°).
  - **Lune proportionnelle** : rayon à 27 %, orbite à 27,32 j (e = 0,0549, inclinaison 5,14°) et assombrissement réaliste lors du passage dans l'ombre de la Terre (éclipse lunaire).
  - **4ᵉ vue « Effet de marée »** : verrouillage gravitationnel de la Lune, deux bourrelets océaniques opposés, repère mobile `📍 Plage` avec contrôle manuel 0–24 h, et option **+ Effet du Soleil** pour comparer *vives-eaux* (alignés) et *mortes-eaux* (à 90°).
- **Onglet Explications (FR & EN)** : 10 sections pédagogiques avec sommaire cliquable et sources scientifiques vérifiées (Observatoire de Paris / IMCCE, CEA, SHOM, NASA, ESA, NOAA).
- **Autonome & accessible** : fonctionne directement en local (`index.html`), vignettes planétaires locales en `.webp`, modale `<dialog>` native et prise en charge de `prefers-reduced-motion`.

## Licence

MIT — © Thierry P. Gaillard
