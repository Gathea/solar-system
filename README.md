# Système Solaire & Inclinaison de la Terre

Application Web interactive **100 % Vanilla HTML/CSS/JS** (sans dépendance externe) simulant les orbites elliptiques de Kepler, les éphémérides astronomiques depuis J2000.0, les marées Terre–Lune–Soleil et l'impact de l'inclinaison de la Terre (23,44°) sur les saisons, l'ensoleillement et le climat.

- **Démo en ligne (FR)** : [gaillard-thierry.fr/outils/systeme-solaire/](https://www.gaillard-thierry.fr/outils/systeme-solaire/)
- **Live Demo (EN)** : [gaillard-thierry.com/tools/solar-system/](https://www.gaillard-thierry.com/tools/solar-system/)

## Fonctionnalités

- **Système Solaire (Kepler & Lagrange)** : vitesses orbitales et rotations propres proportionnelles à la réalité, éphémérides J2000.0, curseur de vitesse (1 j/s à 10 ans/s), exagération de l'excentricité (1× à 4×) avec points de *Périhélie* / *Aphélie*, **Ceinture principale d'astéroïdes** et **Ceinture de Kuiper**, 5 planètes naines UAI (Cérès, Pluton, Hauméa, Makémaké, Éris) et points de Lagrange L1–L5.
- **Focus Terre (23,4°)** :
  - **Vues 3D, Profil et Angles** : contours continentaux réels (*Natural Earth 110m Land*), terminateur jour/nuit exact, calcul de la durée du jour, de la hauteur solaire maximale et de l'insolation selon la date, la latitude et l'inclinaison (0° à 90°), avec bloc synthétique *Repères clés*.
  - **Lune proportionnelle** : rayon à 27 %, orbite à 27,32 j (e = 0,0549, inclinaison 5,14°) et assombrissement réaliste lors du passage dans l'ombre de la Terre (éclipse lunaire).
  - **4ᵉ vue « Effet de marée »** : verrouillage gravitationnel de la Lune, deux bourrelets océaniques opposés, repère mobile `📍 Plage` (positionnement radial continu sans à-coup), curseur manuel 0–24 h synchronisé avec l'angle relatif plage/bourrelet, et option **+ Effet du Soleil** (rayons solaires fixes à gauche) pour comparer *vives-eaux* (Lune alignée) et *mortes-eaux* (Lune à 90°).
- **Onglet Explications (FR & EN)** : 10 sections pédagogiques avec sommaire en pilules (`.headline-tags` et transition `:hover` dorée), et sources scientifiques vérifiées (Observatoire de Paris / IMCCE, CEA, SHOM, NASA, ESA, NOAA).
- **Autonome & accessible** : fonctionne directement en local (`index.html`), vignettes planétaires locales en `.webp`, modale `<dialog>` native et prise en charge de `prefers-reduced-motion`.

## Dernières évolutions intégrées

- **Modèle physique des marées Lune–Soleil corrigé** : rayons solaires fixes à gauche (`☀ Rayons solaires`) pour éviter toute illusion géocentrique, déplacement de la Lune selon le régime (*Vives-eaux* / *Mortes-eaux*), étiquette `📍 Plage` dégagée et synchronisation exacte du cycle `0 h → 24 h` (`updateTidesPanelUI` / `getTidesPanelMetrics`).
- **Sommaire harmonisé** : adoption du modèle officiel `.headline-tags-title` + `.headline-tags` / `.headline-tag` sur les onglets *Explications* (FR) et *Explanations* (EN).
- **Intégration complète FR / EN & SEO** : pages de présentation dédiées avec sélecteur `🌐 FR` / `🌐 EN`, recommandation plein écran, indexation `index, follow` explicite, présence dans `/outils/`, `/tools/`, les pages d'accueil, `mapsite.xml`, `plan-de-site.html` et `sitemap.html`, validées par `build-production.py` et `check-preprod.py` (0 erreur).

## Licence

MIT — © Thierry P. Gaillard
