// =========================================================================
// 1. DONNÉES ASTROPHYSIQUES RÉELLES (SYSTÈME SOLAIRE & ORBITES DE KEPLER)
// =========================================================================
const CELESTIAL_BODIES = [
    {
        id: 'sun',
        name: 'Soleil',
        type: 'Étoile (Naine jaune)',
        color: '#fbbf24',
        glowColor: 'rgba(251, 191, 36, 0.45)',
        radiusPx: 26,
        orbitRadiusRatio: 0,
        orbitalPeriodDays: Infinity,
        orbitalSpeedKms: 0,
        eccentricity: 0,
        perihelionArgDeg: 0,
        rotationPeriodDays: 25.38, // ~25 jours à l'équateur
        rotationText: '25,4 j (équateur)',
        rotationSpeedKmh: '7 189 km/h',
        axialTilt: 7.25,
        desc: "Étoile centrale représentant 99,86% de la masse du système solaire, située au foyer commun de toutes les ellipses de Kepler."
    },
    {
        id: 'mercury',
        name: 'Mercure',
        type: 'Planète tellurique',
        color: '#94a3b8',
        radiusPx: 4.5,
        orbitRadiusRatio: 0.13,
        orbitalPeriodDays: 87.97,
        orbitalSpeedKms: 47.36,
        eccentricity: 0.2056,
        perihelionArgDeg: 77,
        meanLongitudeJ2000: 252.25,
        rotationPeriodDays: 58.65,
        rotationText: '58,6 jours',
        rotationSpeedKmh: '10,89 km/h',
        axialTilt: 0.03,
        desc: "La planète la plus proche du Soleil et la plus rapide sur son orbite. Elle possède l'excentricité la plus marquée des 8 planètes (e = 0,2056)."
    },
    {
        id: 'venus',
        name: 'Vénus',
        type: 'Planète tellurique',
        color: '#eab308',
        radiusPx: 7.5,
        orbitRadiusRatio: 0.20,
        orbitalPeriodDays: 224.7,
        orbitalSpeedKms: 35.02,
        eccentricity: 0.0068,
        perihelionArgDeg: 131,
        meanLongitudeJ2000: 181.98,
        rotationPeriodDays: -243.02, // Rétrograde !
        rotationText: '243 j (rétrograde)',
        rotationSpeedKmh: '6,52 km/h',
        axialTilt: 177.36,
        desc: "Son orbite est la plus proche d'un cercle parfait (e = 0,0068). Elle tourne très lentement et dans le sens inverse (rétrograde)."
    },
    {
        id: 'earth',
        name: 'Terre',
        type: 'Planète tellurique',
        color: '#38bdf8',
        radiusPx: 8.5,
        orbitRadiusRatio: 0.28,
        orbitalPeriodDays: 365.25,
        orbitalSpeedKms: 29.78,
        eccentricity: 0.0167,
        perihelionArgDeg: 103,
        meanLongitudeJ2000: 100.46,
        rotationPeriodDays: 0.997, // 23h56m
        rotationText: '23h 56m',
        rotationSpeedKmh: '1 674 km/h',
        axialTilt: 23.44,
        desc: "Son orbite est légèrement elliptique (périhélie début janvier à ~147M km, aphélie début juillet à ~152M km). Son inclinaison de 23,44° crée les saisons."
    },
    {
        id: 'mars',
        name: 'Mars',
        type: 'Planète tellurique',
        color: '#f87171',
        radiusPx: 6,
        orbitRadiusRatio: 0.36,
        orbitalPeriodDays: 687.0,
        orbitalSpeedKms: 24.07,
        eccentricity: 0.0934,
        perihelionArgDeg: 336,
        meanLongitudeJ2000: 355.45,
        rotationPeriodDays: 1.026, // 24h37m
        rotationText: '24h 37m',
        rotationSpeedKmh: '868 km/h',
        axialTilt: 25.19,
        desc: "Après Mercure, Mars a l'orbite la plus elliptique (e = 0,0934), ce qui rend les saisons de l'hémisphère sud nettement plus contrastées."
    },
    {
        id: 'jupiter',
        name: 'Jupiter',
        type: 'Géante gazeuse',
        color: '#d97706',
        radiusPx: 17,
        orbitRadiusRatio: 0.50,
        orbitalPeriodDays: 4332.6, // ~11,86 ans
        orbitalSpeedKms: 13.07,
        eccentricity: 0.0489,
        perihelionArgDeg: 15,
        meanLongitudeJ2000: 34.40,
        rotationPeriodDays: 0.4135, // ~9h55m
        rotationText: '9h 55m (la plus rapide)',
        rotationSpeedKmh: '45 583 km/h',
        axialTilt: 3.13,
        desc: "La plus massive des planètes possède aussi la rotation propre la plus rapide : un jour y dure moins de 10 heures."
    },
    {
        id: 'saturn',
        name: 'Saturne',
        type: 'Géante gazeuse',
        color: '#fcd34d',
        radiusPx: 14,
        orbitRadiusRatio: 0.65,
        orbitalPeriodDays: 10759.0, // ~29,46 ans
        orbitalSpeedKms: 9.68,
        eccentricity: 0.0565,
        perihelionArgDeg: 92,
        meanLongitudeJ2000: 49.94,
        rotationPeriodDays: 0.444, // ~10h39m
        rotationText: '10h 39m',
        rotationSpeedKmh: '36 840 km/h',
        axialTilt: 26.73,
        hasRings: true,
        desc: "Célèbre pour ses anneaux inclinés à 26,7°. Elle boucle une orbite elliptique complète en presque 30 années terrestres."
    },
    {
        id: 'uranus',
        name: 'Uranus',
        type: 'Géante de glaces',
        color: '#67e8f9',
        radiusPx: 10.5,
        orbitRadiusRatio: 0.79,
        orbitalPeriodDays: 30688.0, // ~84 ans
        orbitalSpeedKms: 6.80,
        eccentricity: 0.0457,
        perihelionArgDeg: 171,
        meanLongitudeJ2000: 313.23,
        rotationPeriodDays: -0.718, // 17h14m rétrograde
        rotationText: '17h 14m (rétrograde)',
        rotationSpeedKmh: '9 320 km/h',
        axialTilt: 97.77,
        desc: "Inclinée à 97,8°, elle roule littéralement sur son orbite, provoquant 42 ans de jour suivis de 42 ans de nuit aux pôles !"
    },
    {
        id: 'neptune',
        name: 'Neptune',
        type: 'Géante de glaces',
        color: '#3b82f6',
        radiusPx: 10,
        orbitRadiusRatio: 0.92,
        orbitalPeriodDays: 60182.0, // ~164,8 ans
        orbitalSpeedKms: 5.43,
        eccentricity: 0.0113,
        perihelionArgDeg: 45,
        meanLongitudeJ2000: 304.88,
        rotationPeriodDays: 0.671, // 16h06m
        rotationText: '16h 06m',
        rotationSpeedKmh: '9 660 km/h',
        axialTilt: 28.32,
        desc: "La planète la plus lointaine et la plus lente : il lui faut près de 165 années terrestres pour faire un seul tour du Soleil."
    }
];

// 5 planètes naines officiellement reconnues par l'UAI (affichées à la demande)
const DWARF_PLANETS = [
    {
        id: 'ceres',
        name: 'Cérès',
        type: 'Planète naine (ceinture d\'astéroïdes)',
        color: '#cbd5e1',
        radiusPx: 3.5,
        orbitRadiusRatio: 0.42,
        orbitalPeriodDays: 1681.6, // ~4,6 ans
        orbitalSpeedKms: 17.9,
        eccentricity: 0.0758,
        perihelionArgDeg: 73,
        meanLongitudeJ2000: 153.9,
        rotationPeriodDays: 0.378, // ~9h 04m
        rotationText: '9h 04m',
        rotationSpeedKmh: '333 km/h',
        axialTilt: 4.0,
        isDwarf: true,
        desc: "La seule planète naine située dans le système solaire interne, entre Mars et Jupiter, au cœur de la ceinture d'astéroïdes."
    },
    {
        id: 'pluto',
        name: 'Pluton',
        type: 'Planète naine (ceinture de Kuiper)',
        color: '#e2c4a8',
        radiusPx: 4.5,
        orbitRadiusRatio: 1.08,
        orbitalPeriodDays: 90560, // ~248 ans
        orbitalSpeedKms: 4.67,
        eccentricity: 0.2488,
        perihelionArgDeg: 114,
        meanLongitudeJ2000: 238.9,
        rotationPeriodDays: -6.387, // Rétrograde
        rotationText: '6,4 j (rétrograde)',
        rotationSpeedKmh: '47 km/h',
        axialTilt: 122.5,
        isDwarf: true,
        desc: "Ex-neuvième planète, son orbite très elliptique (e = 0,25) l'amène temporairement plus près du Soleil que Neptune."
    },
    {
        id: 'haumea',
        name: 'Hauméa',
        type: 'Planète naine (ceinture de Kuiper)',
        color: '#a5b4fc',
        radiusPx: 4,
        orbitRadiusRatio: 1.18,
        orbitalPeriodDays: 103774, // ~284 ans
        orbitalSpeedKms: 4.48,
        eccentricity: 0.1912,
        perihelionArgDeg: 240,
        meanLongitudeJ2000: 209.5,
        rotationPeriodDays: 0.163, // ~3h 55m
        rotationText: '3h 55m (très rapide)',
        rotationSpeedKmh: '1 150 km/h',
        axialTilt: 28.0,
        isDwarf: true,
        desc: "Planète naine de forme allongée (ovale) due à sa rotation sur elle-même extrêmement rapide : moins de 4 heures !"
    },
    {
        id: 'makemake',
        name: 'Makémaké',
        type: 'Planète naine (ceinture de Kuiper)',
        color: '#fca5a5',
        radiusPx: 4,
        orbitRadiusRatio: 1.28,
        orbitalPeriodDays: 111845, // ~306 ans
        orbitalSpeedKms: 4.42,
        eccentricity: 0.1559,
        perihelionArgDeg: 295,
        meanLongitudeJ2000: 158.1,
        rotationPeriodDays: 0.951, // ~22h 50m
        rotationText: '22h 50m',
        rotationSpeedKmh: '197 km/h',
        axialTilt: 29.0,
        isDwarf: true,
        desc: "Objet transneptunien glacé et rougeâtre, un peu plus petit que Pluton, situé loin au-delà de l'orbite de Neptune."
    },
    {
        id: 'eris',
        name: 'Éris',
        type: 'Planète naine (disque dispersé)',
        color: '#f1f5f9',
        radiusPx: 4.5,
        orbitRadiusRatio: 1.48,
        orbitalPeriodDays: 203830, // ~558 ans
        orbitalSpeedKms: 3.43,
        eccentricity: 0.4407,
        perihelionArgDeg: 151,
        meanLongitudeJ2000: 19.8,
        rotationPeriodDays: 1.079, // ~25h 54m
        rotationText: '25h 54m',
        rotationSpeedKmh: '283 km/h',
        axialTilt: 78.0,
        isDwarf: true,
        desc: "La plus massive et la plus excentrique (e = 0,44) des 5 planètes naines reconnues. Elle met 558 ans à faire un tour du Soleil !"
    }
];

// =========================================================================
// 2. ÉTAT GLOBAL DE L'APPLICATION & ÉPHÉMÉRIDES J2000.0
// =========================================================================
const J2000_UTC_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const startDate = new Date(); // Date réelle du visiteur à l'ouverture

function getDaysSinceJ2000(date) {
    return (date.getTime() - J2000_UTC_MS) / 86400000;
}

function getDayOfYearFromDate(date) {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    return Math.floor((date - startOfYear) / 86400000);
}

function formatRealDateBadge(date) {
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// Calcule l'anomalie moyenne réelle (en radians) à une date donnée depuis J2000.0
function computeRealMeanAnomalies(referenceDate) {
    const d = getDaysSinceJ2000(referenceDate);
    const angles = {};
    [...CELESTIAL_BODIES, ...DWARF_PLANETS].forEach(body => {
        if (body.id === 'sun') return;
        const meanAnomalyJ2000Deg = (body.meanLongitudeJ2000 - body.perihelionArgDeg);
        const meanMotionDegPerDay = 360 / body.orbitalPeriodDays;
        const meanAnomalyDeg = (meanAnomalyJ2000Deg + meanMotionDegPerDay * d) % 360;
        // Le signe négatif correspond à notre repère canvas anti-horaire
        angles[body.id] = -(meanAnomalyDeg * Math.PI) / 180;
    });
    return angles;
}

let currentMode = 'solar'; // 'solar' ou 'earth'
let isPlaying = true;
let showLabels = true;
let showDwarfPlanets = false;
let showLagrange = false;
let simDays = 0; // Jours écoulés depuis la date réelle d'ouverture
let daysPerSecond = 30; // Vitesse par défaut (30 j/s)
let eccExaggeration = 1.0; // Multiplicateur d'excentricité (1x réelle par défaut)
let selectedBodyId = 'earth';
let instantSpeeds = {}; // Stocke la vitesse orbitale instantanée (km/s) de chaque planète

// État du mode Focus Terre (initialisé au jour réel de l'année du visiteur)
let earthDayOfYear = getDayOfYearFromDate(startDate);
let earthTiltDeg = 23.44;
let earthSpinAngle = 0;
let isEarthOrbitPlaying = true;
let selectedLat = 48.85;

// Caméra pseudo-3D à vues imposées (Focus Terre)
let earthViewMode = '3d'; // '3d' | 'profile' | 'angles'
let earthCamYaw = 0.0;
let earthCamPitch = 0.42;

// Angles orbitaux et de rotation propres initiaux (éphémérides J2000.0)
let initialOrbitAngles = computeRealMeanAnomalies(startDate);
let bodyScreenPositions = {};

// Champ d'étoiles en arrière-plan
const stars = Array.from({ length: 180 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.4 + 0.3,
    alpha: Math.random() * 0.7 + 0.2
}));

// Vignettes locales des astres (sans dépendance externe)
const NASA_PHOTO_URLS = {
    sun: 'images/sun.webp',
    mercury: 'images/mercury.webp',
    venus: 'images/venus.webp',
    earth: 'images/earth.webp',
    mars: 'images/mars.webp',
    jupiter: 'images/jupiter.webp',
    saturn: 'images/saturn.webp',
    uranus: 'images/uranus.webp',
    neptune: 'images/neptune.webp',
    ceres: 'images/ceres.webp',
    pluto: 'images/pluto.webp',
    haumea: 'images/haumea.webp',
    makemake: 'images/makemake.webp',
    eris: 'images/eris.webp'
};

const solarCanvas = document.getElementById('solarCanvas');
const solarCtx = solarCanvas.getContext('2d');
const earthCanvas = document.getElementById('earthCanvas');
const earthCtx = earthCanvas.getContext('2d');

// =========================================================================
// 3. UTILITAIRES MATHÉMATIQUES & KEPLER
// =========================================================================
function getVisibleBodies() {
    return showDwarfPlanets ? [...CELESTIAL_BODIES, ...DWARF_PLANETS] : CELESTIAL_BODIES;
}

function getAllBodies() {
    return [...CELESTIAL_BODIES, ...DWARF_PLANETS];
}

// Conversion logarithmique curseur [0..100] <-> vitesse [0.2 .. 3652.5 j/s]
function sliderToDaysPerSec(val) {
    const minLog = Math.log10(0.2);
    const maxLog = Math.log10(3652.5);
    return Math.pow(10, minLog + (val / 100) * (maxLog - minLog));
}

function daysPerSecToSlider(dps) {
    const minLog = Math.log10(0.2);
    const maxLog = Math.log10(3652.5);
    const clamped = Math.max(0.2, Math.min(3652.5, dps));
    return Math.round(((Math.log10(clamped) - minLog) / (maxLog - minLog)) * 100);
}

function formatSpeedLabel(dps) {
    if (dps >= 365) {
        return `${(dps / 365.25).toFixed(1)} ans / s`;
    }
    return `${dps.toFixed(1)} jours / s`;
}

// Résolution de l'équation de Kepler M = E - e*sin(E) par Newton-Raphson
function solveKepler(M, e) {
    let E = M;
    for (let i = 0; i < 6; i++) {
        E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    }
    return E;
}

function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [solarCanvas, earthCanvas].forEach(canvas => {
        if (!canvas || !canvas.parentElement) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
            const ctx = canvas.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
    });
    if (currentMode === 'solar') drawSolarSystem();
    if (currentMode === 'earth') drawEarthFocus();
}

// =========================================================================
// 4. RENDU VUE 1 : SYSTÈME SOLAIRE (KEPLER & LAGRANGE)
// =========================================================================
function drawStarfield(ctx, w, h) {
    ctx.fillStyle = '#0b1021';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawSolarSystem() {
    const rect = solarCanvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;

    const ctx = solarCtx;
    drawStarfield(ctx, w, h);

    const isCompact = w < 768;
    const controlsBar = document.getElementById('solar-controls-bar');
    const controlsVisible = controlsBar && !controlsBar.classList.contains('hidden');
    const cx = isCompact ? w * 0.5 : w * 0.44;
    const cy = isCompact ? (controlsVisible ? h * 0.38 : h * 0.51) : h * 0.48;
    const maxRatio = showDwarfPlanets ? 1.55 : 1.0;
    const scaleFactor = isCompact ? (controlsVisible ? 0.38 : 0.44) : 0.43;
    const scaleR = (Math.min(w, h) * scaleFactor) / maxRatio;

    const bodies = getVisibleBodies();
    bodyScreenPositions = {};

    // 1. Tracé des orbites elliptiques de Kepler
    bodies.forEach(body => {
        if (body.id === 'sun') return;
        const a = body.orbitRadiusRatio * scaleR;
        const e = Math.min(0.85, body.eccentricity * eccExaggeration);
        const b = a * Math.sqrt(1 - e * e);
        const c = a * e;
        const omega = -(body.perihelionArgDeg * Math.PI) / 180;
        const isSelected = body.id === selectedBodyId;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(omega);

        // Cercle de référence en pointillés pour l'astre sélectionné si excentricité exagérée
        if (isSelected && e > 0.03) {
            ctx.beginPath();
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
            ctx.lineWidth = 1;
            ctx.arc(0, 0, a, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Ellipse réelle (Soleil au foyer en (0,0), centre de l'ellipse en (-c, 0))
        ctx.beginPath();
        ctx.ellipse(-c, 0, a, b, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected
            ? 'rgba(34, 211, 238, 0.7)'
            : (body.isDwarf ? 'rgba(192, 132, 252, 0.22)' : 'rgba(148, 163, 184, 0.22)');
        ctx.lineWidth = isSelected ? 1.6 : 1;
        if (body.isDwarf && !isSelected) ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Repères Périhélie & Aphélie pour l'astre sélectionné
        let apsesToLabel = null;
        if (isSelected) {
            const periX = a - c;
            const aphX = -a - c;
            ctx.fillStyle = '#fb923c';
            ctx.beginPath();
            ctx.arc(periX, 0, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#60a5fa';
            ctx.beginPath();
            ctx.arc(aphX, 0, 3, 0, Math.PI * 2);
            ctx.fill();
            if (showLabels) {
                apsesToLabel = { periX, aphX, omega };
            }
        }

        ctx.restore();

        if (apsesToLabel) {
            const cosO = Math.cos(apsesToLabel.omega);
            const sinO = Math.sin(apsesToLabel.omega);
            const drawApseLabel = (localX, text, color, dirSign) => {
                const sx = cx + localX * cosO;
                const sy = cy + localX * sinO;
                const ox = dirSign * cosO * 9;
                const oy = dirSign * sinO * 9;
                ctx.font = '500 9.5px Inter, sans-serif';
                ctx.fillStyle = color;
                ctx.textAlign = Math.abs(cosO) > 0.35 ? (dirSign * cosO > 0 ? 'left' : 'right') : 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(text, sx + ox, sy + oy);
            };
            drawApseLabel(apsesToLabel.periX, 'Périhélie', '#fb923c', 1);
            drawApseLabel(apsesToLabel.aphX, 'Aphélie', '#60a5fa', -1);
        }
    });

    // 2. Soleil au centre (foyer commun)
    const sun = CELESTIAL_BODIES[0];
    const sunR = showDwarfPlanets ? sun.radiusPx * 0.78 : sun.radiusPx;
    const sunGrad = ctx.createRadialGradient(cx, cy, sunR * 0.2, cx, cy, sunR * 3.2);
    sunGrad.addColorStop(0, '#fef08a');
    sunGrad.addColorStop(0.28, '#fbbf24');
    sunGrad.addColorStop(0.55, 'rgba(249, 115, 22, 0.35)');
    sunGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, sunR * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
    ctx.fill();

    bodyScreenPositions.sun = { x: cx, y: cy, r: sunR + 6 };

    // 3. Planètes et planètes naines
    let earthPos = null;
    bodies.forEach(body => {
        if (body.id === 'sun') return;

        const a = body.orbitRadiusRatio * scaleR;
        const e = Math.min(0.85, body.eccentricity * eccExaggeration);
        const b = a * Math.sqrt(1 - e * e);
        const omega = -(body.perihelionArgDeg * Math.PI) / 180;

        // Anomalie moyenne M(t)
        const M0 = initialOrbitAngles[body.id] || 0;
        const meanMotion = -(2 * Math.PI) / body.orbitalPeriodDays;
        const M = M0 + meanMotion * simDays;
        const E = solveKepler(M, e);

        // Coordonnées dans le repère de l'ellipse
        const lx = a * (Math.cos(E) - e);
        const ly = b * Math.sin(E);

        // Rotation par l'argument du périhélie
        const cosO = Math.cos(omega);
        const sinO = Math.sin(omega);
        const px = cx + lx * cosO - ly * sinO;
        const py = cy + lx * sinO + ly * cosO;

        // Vitesse orbitale instantanée (approximation vis-viva avec e réelle)
        const rRatio = 1 - body.eccentricity * Math.cos(E);
        instantSpeeds[body.id] = body.orbitalSpeedKms * Math.sqrt(Math.max(0.1, 2 / rRatio - 1));

        const r = showDwarfPlanets ? Math.max(3, body.radiusPx * 0.8) : body.radiusPx;
        bodyScreenPositions[body.id] = { x: px, y: py, r: Math.max(r + 7, 12) };
        if (body.id === 'earth') earthPos = { x: px, y: py, dist: Math.hypot(px - cx, py - cy), angle: Math.atan2(py - cy, px - cx) };

        // Anneaux de Saturne
        if (body.hasRings) {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(-0.35);
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 1.9, r * 0.65, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        // Halo de sélection
        if (body.id === selectedBodyId) {
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(px, py, r + 5, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Corps de la planète
        ctx.fillStyle = body.color;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();

        // Étiquette
        if (showLabels) {
            ctx.font = body.id === selectedBodyId ? '600 11px Inter, sans-serif' : '500 10px Inter, sans-serif';
            ctx.fillStyle = body.id === selectedBodyId ? '#67e8f9' : (body.isDwarf ? '#d8b4fe' : '#cbd5e1');
            ctx.textAlign = 'center';
            ctx.fillText(body.name, px, py - r - 6);
        }
    });

    // 4. Points de Lagrange Soleil-Terre (L1 à L5)
    if (showLagrange && earthPos) {
        const { dist, angle } = earthPos;
        const lagrangePts = [
            { label: 'L1', x: cx + Math.cos(angle) * (dist * 0.85), y: cy + Math.sin(angle) * (dist * 0.85) },
            { label: 'L2', x: cx + Math.cos(angle) * (dist * 1.15), y: cy + Math.sin(angle) * (dist * 1.15) },
            { label: 'L3', x: cx - Math.cos(angle) * dist, y: cy - Math.sin(angle) * dist },
            { label: 'L4', x: cx + Math.cos(angle - Math.PI / 3) * dist, y: cy + Math.sin(angle - Math.PI / 3) * dist },
            { label: 'L5', x: cx + Math.cos(angle + Math.PI / 3) * dist, y: cy + Math.sin(angle + Math.PI / 3) * dist }
        ];

        lagrangePts.forEach(pt => {
            ctx.fillStyle = '#34d399';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = '600 10px monospace';
            ctx.fillStyle = '#6ee7b7';
            ctx.textAlign = 'center';
            ctx.fillText(pt.label, pt.x, pt.y - 6);
        });
    }
}

// =========================================================================
// 5. RENDU VUE 2 : FOCUS TERRE (PSEUDO-3D, UNE SEULE TERRE EN ORBITE)
// =========================================================================
// Polylignes géographiques des continents (lat°, lon° — sans frontières de pays)
const CONTINENT_POLYGONS = [
    // Amérique du Nord & Centrale
    [[65,-166],[70,-156],[69,-135],[70,-95],[62,-78],[58,-64],[47,-53],[44,-66],[41,-70],[35,-75],[25,-80],[29,-85],[29,-95],[20,-97],[21,-87],[15,-84],[9,-79],[8,-83],[14,-92],[20,-105],[32,-117],[40,-124],[49,-125],[58,-136],[60,-150],[55,-162]],
    // Groenland
    [[60,-44],[65,-40],[72,-22],[81,-18],[83,-35],[78,-68],[70,-54],[64,-52]],
    // Amérique du Sud
    [[11,-75],[10,-62],[5,-52],[0,-50],[-5,-35],[-15,-39],[-23,-42],[-34,-53],[-42,-65],[-54,-68],[-52,-74],[-40,-73],[-18,-71],[-5,-81],[5,-77]],
    // Afrique
    [[35,-6],[37,10],[32,15],[31,32],[22,37],[12,44],[11,51],[2,45],[-10,40],[-25,33],[-34,25],[-34,18],[-22,14],[-6,12],[4,9],[5,-4],[12,-17],[22,-17],[30,-10]],
    // Madagascar
    [[-12,49],[-16,50],[-25,47],[-25,44],[-17,44]],
    // Eurasie (Europe détaillée + Asie)
    [[36,-9],[43,-9],[43,-2],[46,-1],[48,-5],[50,2],[52,4],[54,8],[57,8],[55,12],[54,14],[55,20],[60,29],[65,22],[62,17],[58,16],[56,13],[58,11],[59,10],[58,6],[62,5],[68,15],[71,26],[69,42],[72,70],[76,105],[72,140],[66,170],[60,164],[52,156],[54,140],[42,131],[35,129],[38,122],[31,122],[22,114],[20,106],[12,109],[9,105],[13,100],[2,103],[8,98],[16,96],[22,91],[16,81],[8,77],[22,69],[25,62],[26,56],[29,48],[13,43],[28,35],[31,33],[36,36],[37,27],[41,29],[44,29],[46,35],[44,40],[41,41],[41,29],[39,26],[38,22],[40,20],[45,14],[42,14],[38,16],[40,15],[44,9],[43,3],[40,0],[36,-5]],
    // Îles Britanniques
    [[50,-5],[52,-5],[54,-3],[58,-5],[58,-2],[53,1],[51,1]],
    // Japon
    [[31,130],[35,136],[40,141],[44,145],[42,140],[35,140],[33,133]],
    // Australie
    [[-12,131],[-12,136],[-15,136],[-12,142],[-20,149],[-28,153],[-38,148],[-38,140],[-33,135],[-34,115],[-22,114],[-15,124]],
    // Antarctique
    [[-70,0],[-71,30],[-68,60],[-67,90],[-68,120],[-70,150],[-74,175],[-76,-150],[-73,-120],[-72,-90],[-65,-62],[-75,-45],[-72,-20]]
];

function drawGlobeContinents(ctx, cx, cy, R, nx, ny, nz, u1x, u1y, u1z, u2x, u2y, u2z, spinAngle, rotateFn) {
    ctx.fillStyle = 'rgba(16, 185, 129, 0.65)';
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.45)';
    ctx.lineWidth = 0.9;

    CONTINENT_POLYGONS.forEach(poly => {
        const pts = poly.map(([latDeg, lonDeg]) => {
            const latR = (latDeg * Math.PI) / 180;
            const lon = (lonDeg * Math.PI) / 180 + spinAngle;
            const cosL = Math.cos(latR), sinL = Math.sin(latR);
            const cLon = Math.cos(lon), sLon = Math.sin(lon);
            const wx = R * (cosL * (cLon * u1x + sLon * u2x) + sinL * nx);
            const wy = R * (cosL * (cLon * u1y + sLon * u2y) + sinL * ny);
            const wz = R * (cosL * (cLon * u1z + sLon * u2z) + sinL * nz);
            return rotateFn(wx, wy, wz);
        });

        // Découpage sur l'hémisphère visible (z >= 0)
        const clipped = [];
        for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            const b = pts[(i + 1) % pts.length];
            const aIn = a.z >= 0;
            const bIn = b.z >= 0;
            if (aIn) clipped.push({ x: a.x, y: a.y, rim: false });
            if (aIn !== bIn) {
                const t = a.z / (a.z - b.z);
                const ix = a.x + (b.x - a.x) * t;
                const iy = a.y + (b.y - a.y) * t;
                const len = Math.hypot(ix, iy) || 1;
                clipped.push({ x: (ix / len) * R, y: (iy / len) * R, rim: true });
            }
        }
        if (clipped.length < 3) return;

        ctx.beginPath();
        for (let i = 0; i < clipped.length; i++) {
            const p = clipped[i];
            if (i === 0) {
                ctx.moveTo(cx + p.x, cy - p.y);
            } else {
                const prev = clipped[i - 1];
                if (prev.rim && p.rim) {
                    const a1 = Math.atan2(prev.y, prev.x);
                    let a2 = Math.atan2(p.y, p.x);
                    let da = a2 - a1;
                    while (da > Math.PI) da -= Math.PI * 2;
                    while (da < -Math.PI) da += Math.PI * 2;
                    const steps = 6;
                    for (let s = 1; s <= steps; s++) {
                        const ang = a1 + (da * s) / steps;
                        ctx.lineTo(cx + Math.cos(ang) * R, cy - Math.sin(ang) * R);
                    }
                } else {
                    ctx.lineTo(cx + p.x, cy - p.y);
                }
            }
        }
        const last = clipped[clipped.length - 1];
        const first = clipped[0];
        if (last.rim && first.rim) {
            const a1 = Math.atan2(last.y, last.x);
            let a2 = Math.atan2(first.y, first.x);
            let da = a2 - a1;
            while (da > Math.PI) da -= Math.PI * 2;
            while (da < -Math.PI) da += Math.PI * 2;
            const steps = 6;
            for (let s = 1; s <= steps; s++) {
                const ang = a1 + (da * s) / steps;
                ctx.lineTo(cx + Math.cos(ang) * R, cy - Math.sin(ang) * R);
            }
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    });
}

function drawEarthAnglesView(ctx, w, h) {
    drawStarfield(ctx, w, h);

    const isCompact = w < 768 || h < 360;
    const cx = isCompact ? w * 0.58 : w * 0.53;
    const cy = isCompact ? h * 0.50 : h * 0.53;
    const availH = Math.max(120, h - (isCompact ? 96 : 60));
    const R = isCompact
        ? Math.max(50, Math.min(w * 0.24, availH * 0.38, 120))
        : Math.max(90, Math.min(w * 0.28, h * 0.38, 220));

    const seasonAngle = ((earthDayOfYear - 80) / 365.25) * Math.PI * 2;
    const declDeg = earthTiltDeg * Math.sin(seasonAngle);
    const declRad = (declDeg * Math.PI) / 180;
    // Inclinaison apparente face à des rayons arrivant de la gauche :
    // été N (decl > 0) -> pôle Nord penché à gauche (-declRad)
    const tiltView = -declRad;

    // 1. Rayons solaires parallèles arrivant de la gauche
    const rayEndX = cx - R - 26;
    const rayStartX = Math.max(12, cx - R * 3.2);
    const rayCount = 7;

    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'left';
    ctx.fillText('☀ Rayons solaires', rayStartX, cy - R * 0.92 - 14);

    for (let i = 0; i < rayCount; i++) {
        const ry = cy - R * 0.85 + (i / (rayCount - 1)) * (R * 1.7);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rayStartX, ry);
        ctx.lineTo(rayEndX, ry);
        ctx.stroke();

        // Petite flèche le long du rayon
        const arrowX = rayStartX + (rayEndX - rayStartX) * 0.82;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(arrowX + 5, ry);
        ctx.lineTo(arrowX - 3, ry - 3);
        ctx.lineTo(arrowX - 3, ry + 3);
        ctx.closePath();
        ctx.fill();
    }

    // 2. Globe terrestre (base océanique, continents, parallèles et ombre nocturne)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    const oceanGrad = ctx.createRadialGradient(
        cx - R * 0.3, cy - R * 0.15, R * 0.1,
        cx, cy, R * 1.1
    );
    oceanGrad.addColorStop(0, '#38bdf8');
    oceanGrad.addColorStop(0.6, '#0284c7');
    oceanGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Repère incliné pour les continents, l'équateur, les tropiques et la latitude
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tiltView);

    // Continents réalistes en rotation (repère incliné de tiltView)
    drawGlobeContinents(ctx, 0, 0, R, 0, 1, 0, 1, 0, 0, 0, 0, 1, earthSpinAngle, (wx, wy, wz) => ({ x: wx, y: wy, z: wz }));

    // Équateur
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-R, 0);
    ctx.lineTo(R, 0);
    ctx.stroke();

    // Tropiques
    if (earthTiltDeg > 1) {
        const tropY = R * Math.sin((earthTiltDeg * Math.PI) / 180);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(-R, -tropY);
        ctx.lineTo(R, -tropY);
        ctx.moveTo(-R, tropY);
        ctx.lineTo(R, tropY);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Latitude observée
    const latRad = (selectedLat * Math.PI) / 180;
    const latY = -R * Math.sin(latRad);
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-R, latY);
    ctx.lineTo(R, latY);
    ctx.stroke();

    ctx.restore(); // Fin du repère incliné

    // Ombre nocturne (moitié droite du globe)
    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.fillRect(cx, cy - R, R, R * 2);

    // Ligne de terminateur jour / nuit
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.stroke();

    ctx.restore(); // Fin du clip circulaire

    // Contour atmosphérique
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Axe des pôles N - S
    const axisLen = R * 1.28;
    const nx = Math.sin(tiltView) * axisLen;
    const ny = -Math.cos(tiltView) * axisLen;

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - nx, cy - ny);
    ctx.lineTo(cx + nx, cy + ny);
    ctx.stroke();

    ctx.font = '700 13px Inter, sans-serif';
    ctx.fillStyle = '#67e8f9';
    ctx.textAlign = 'center';
    ctx.fillText('N', cx + nx * 1.09, cy + ny * 1.09 + 4);
    ctx.fillText('S', cx - nx * 1.09, cy - ny * 1.09 + 5);

    // 4. Rayon incident & angle de frappe à la latitude observée (midi solaire)
    const lx = -R * Math.cos(latRad);
    const ly = -R * Math.sin(latRad);
    const hitX = cx + lx * Math.cos(tiltView) - ly * Math.sin(tiltView);
    const hitY = cy + lx * Math.sin(tiltView) + ly * Math.cos(tiltView);
    const maxAltDeg = Math.max(0, 90 - Math.abs(selectedLat - declDeg));

    if (hitX <= cx + 2) {
        // Rayon doré mis en valeur jusqu'au point d'impact
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(hitX - 58, hitY);
        ctx.lineTo(hitX, hitY);
        ctx.stroke();

        // Point d'impact lumineux
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(hitX, hitY, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '700 12px Inter, sans-serif';
        ctx.fillStyle = '#fde047';
        ctx.textAlign = 'right';
        ctx.fillText(`Angle ${Math.round(maxAltDeg)}°`, hitX - 10, hitY - 8);
    } else {
        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.textAlign = 'center';
        ctx.fillText('Nuit polaire (0°)', cx, cy + R + 22);
    }
}

function rotateToCam(wx, wy, wz) {
    const cosY = Math.cos(earthCamYaw);
    const sinY = Math.sin(earthCamYaw);
    const cosP = Math.cos(earthCamPitch);
    const sinP = Math.sin(earthCamPitch);

    const x1 = wx * cosY - wz * sinY;
    const z1 = wx * sinY + wz * cosY;
    const y1 = wy;

    const y2 = y1 * cosP - z1 * sinP;
    const z2 = y1 * sinP + z1 * cosP;
    return { x: x1, y: y2, z: z2 };
}

function drawEarthFocus() {
    const rect = earthCanvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;

    const ctx = earthCtx;
    if (earthViewMode === 'angles') {
        drawEarthAnglesView(ctx, w, h);
        return;
    }
    drawStarfield(ctx, w, h);

    const isCompact = w < 560 || h < 340;
    const cx = w * 0.5;
    const cy = isCompact ? h * 0.51 : h * 0.5;
    const orbitR = isCompact
        ? Math.min(w * 0.36, h * 0.33, 180)
        : Math.min(w * 0.40, h * 0.38, 300);
    const sunR = isCompact
        ? Math.max(20, Math.min(34, orbitR * 0.21))
        : Math.max(28, Math.min(50, orbitR * 0.19));
    const earthR = isCompact
        ? Math.max(24, Math.min(40, orbitR * 0.25))
        : Math.max(36, Math.min(64, orbitR * 0.25));
    const tiltRad = (earthTiltDeg * Math.PI) / 180;

    // Angle orbital : 0 = 21 Mars (devant, +Z), π/2 = 21 Juin (droite, +X),
    // π = 23 Sept (derrière, -Z), 3π/2 = 21 Déc (gauche, -X)
    const seasonAngle = ((earthDayOfYear - 80) / 365.25) * Math.PI * 2;
    const earthWx = orbitR * Math.sin(seasonAngle);
    const earthWz = orbitR * Math.cos(seasonAngle);
    const earthCam = rotateToCam(earthWx, 0, earthWz);
    const earthSx = cx + earthCam.x;
    const earthSy = cy - earthCam.y;

    // 1. Tracé de l'orbite elliptique projetée en 3D
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * Math.PI * 2;
        const p = rotateToCam(orbitR * Math.sin(a), 0, orbitR * Math.cos(a));
        const sx = cx + p.x;
        const sy = cy - p.y;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Repères discrets des 4 saisons sur l'orbite
    const seasonMarkers = [
        { angle: 0, title: '21 Mars', sub: 'Équinoxe' },
        { angle: Math.PI / 2, title: '21 Juin', sub: 'Été (N)' },
        { angle: Math.PI, title: '23 Sept.', sub: 'Équinoxe' },
        { angle: (3 * Math.PI) / 2, title: '21 Déc.', sub: 'Hiver (N)' }
    ];
    seasonMarkers.forEach(m => {
        const p = rotateToCam(orbitR * Math.sin(m.angle), 0, orbitR * Math.cos(m.angle));
        const sx = cx + p.x;
        const sy = cy - p.y;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'center';
        const sideShift = isCompact ? 18 : 32;
        const labelOffsetY = m.angle === Math.PI ? -18 : (m.angle === 0 ? 18 : -14);
        const labelOffsetX = m.angle === Math.PI / 2 ? sideShift : (m.angle === (3 * Math.PI) / 2 ? -sideShift : 0);
        ctx.fillText(m.title, sx + labelOffsetX, sy + labelOffsetY);
        ctx.font = '400 10px Inter, sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(m.sub, sx + labelOffsetX, sy + labelOffsetY + 12);
    });

    // Fonction pour dessiner le Soleil
    const drawSun = () => {
        const grad = ctx.createRadialGradient(cx, cy, sunR * 0.2, cx, cy, sunR * 2.8);
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.35, '#fbbf24');
        grad.addColorStop(0.65, 'rgba(249, 115, 22, 0.28)');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, sunR * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 12px Inter, sans-serif';
        ctx.fillStyle = '#fde68a';
        ctx.textAlign = 'center';
        ctx.fillText('Soleil', cx, cy + sunR + 16);
    };

    // Fonction pour dessiner la Terre avec éclairage 3D exact et axe constant
    const drawEarth = () => {
        // Rayons solaires du Soleil vers la Terre
        const dx = earthSx - cx;
        const dy = earthSy - cy;
        const dLen = Math.hypot(dx, dy) || 1;
        const ux = dx / dLen;
        const uy = dy / dLen;
        const px = -uy;
        const py = ux;

        if (dLen > sunR + earthR + 10) {
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
            ctx.lineWidth = 1.2;
            for (let k = -2; k <= 2; k++) {
                const off = k * (earthR * 0.32);
                ctx.beginPath();
                ctx.moveTo(cx + ux * (sunR + 6) + px * off * 0.4, cy + uy * (sunR + 6) + py * off * 0.4);
                ctx.lineTo(earthSx - ux * (earthR + 8) + px * off, earthSy - uy * (earthR + 8) + py * off);
                ctx.stroke();
            }
        }

        // Halo bleu de sélection autour de la Terre
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.6)';
        ctx.lineWidth = 1.4;
        ctx.arc(earthSx, earthSy, earthR + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Base océanique de la Terre (face éclairée)
        ctx.save();
        ctx.beginPath();
        ctx.arc(earthSx, earthSy, earthR, 0, Math.PI * 2);
        ctx.clip();

        const oceanGrad = ctx.createRadialGradient(
            earthSx - earthR * 0.25, earthSy - earthR * 0.25, earthR * 0.1,
            earthSx, earthSy, earthR
        );
        oceanGrad.addColorStop(0, '#38bdf8');
        oceanGrad.addColorStop(0.65, '#0284c7');
        oceanGrad.addColorStop(1, '#0c4a6e');
        ctx.fillStyle = oceanGrad;
        ctx.fillRect(earthSx - earthR, earthSy - earthR, earthR * 2, earthR * 2);

        // Repère 3D de la Terre : axe Nord N = (-sin(tilt), cos(tilt), 0)
        // Base orthonormée (E1, E2, N) tournant avec earthSpinAngle
        const nx = -Math.sin(tiltRad), ny = Math.cos(tiltRad), nz = 0;
        const u1x = Math.cos(tiltRad), u1y = Math.sin(tiltRad), u1z = 0;
        const u2x = 0, u2y = 0, u2z = 1;

        // Tracé d'un cercle de latitude en 3D (face visible uniquement)
        const drawLatitudeCircle = (latDeg, strokeStyle, lineWidth, dashed = false) => {
            const latR = (latDeg * Math.PI) / 180;
            const cosL = Math.cos(latR);
            const sinL = Math.sin(latR);
            ctx.beginPath();
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = lineWidth;
            if (dashed) ctx.setLineDash([3, 3]);
            let drawing = false;
            for (let i = 0; i <= 72; i++) {
                const lon = (i / 72) * Math.PI * 2;
                const cLon = Math.cos(lon);
                const sLon = Math.sin(lon);
                const wx = earthR * (cosL * (cLon * u1x + sLon * u2x) + sinL * nx);
                const wy = earthR * (cosL * (cLon * u1y + sLon * u2y) + sinL * ny);
                const wz = earthR * (cosL * (cLon * u1z + sLon * u2z) + sinL * nz);
                const camP = rotateToCam(wx, wy, wz);
                if (camP.z >= 0) {
                    const sx = earthSx + camP.x;
                    const sy = earthSy - camP.y;
                    if (!drawing) { ctx.moveTo(sx, sy); drawing = true; }
                    else ctx.lineTo(sx, sy);
                } else {
                    drawing = false;
                }
            }
            ctx.stroke();
            ctx.setLineDash([]);
        };

        // Continents réalistes en rotation 3D
        drawGlobeContinents(ctx, earthSx, earthSy, earthR, nx, ny, nz, u1x, u1y, u1z, u2x, u2y, u2z, earthSpinAngle, rotateToCam);

        // Équateur, Tropiques et Latitude observée
        drawLatitudeCircle(0, 'rgba(255, 255, 255, 0.75)', 1.4);
        if (earthTiltDeg > 1) {
            drawLatitudeCircle(earthTiltDeg, 'rgba(251, 191, 36, 0.45)', 1, true);
            drawLatitudeCircle(-earthTiltDeg, 'rgba(251, 191, 36, 0.45)', 1, true);
        }
        drawLatitudeCircle(selectedLat, '#fb7185', 2.2);

        // Ombre 3D exacte (terminateur jour / nuit)
        // Vecteur lumière unitaire du centre de la Terre vers le Soleil : L = (-sin(seasonAngle), 0, -cos(seasonAngle))
        const Lcam = rotateToCam(-Math.sin(seasonAngle), 0, -Math.cos(seasonAngle));
        const phi = Math.atan2(-Lcam.y, Lcam.x); // Angle écran vers le Soleil
        const lz = Math.max(-1, Math.min(1, Lcam.z));

        ctx.save();
        ctx.translate(earthSx, earthSy);
        ctx.rotate(phi);

        ctx.beginPath();
        // Demi-cercle côté nuit (-X) de +π/2 à +3π/2
        ctx.arc(0, 0, earthR + 1, Math.PI / 2, (3 * Math.PI) / 2, false);
        // Courbe du terminateur exacte : x = -lz * R * cos(t), y = R * sin(t) pour t de -π/2 à +π/2
        for (let i = 0; i <= 48; i++) {
            const t = -Math.PI / 2 + (i / 48) * Math.PI;
            ctx.lineTo(-lz * earthR * Math.cos(t), earthR * Math.sin(t));
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(2, 6, 23, 0.76)';
        ctx.fill();
        ctx.restore();

        ctx.restore(); // Fin du clip du globe

        // Contour atmosphérique subtil
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(earthSx, earthSy, earthR, 0, Math.PI * 2);
        ctx.stroke();

        // Axe de rotation des pôles (strictement parallèle quelle que soit la position)
        const axisLen = earthR * 1.48;
        const northCam = rotateToCam(nx * axisLen, ny * axisLen, nz * axisLen);
        const southCam = rotateToCam(-nx * axisLen, -ny * axisLen, -nz * axisLen);

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(earthSx + southCam.x, earthSy - southCam.y);
        ctx.lineTo(earthSx + northCam.x, earthSy - northCam.y);
        ctx.stroke();

        ctx.font = '700 12px Inter, sans-serif';
        ctx.fillStyle = '#67e8f9';
        ctx.textAlign = 'center';
        ctx.fillText('N', earthSx + northCam.x * 1.12, earthSy - northCam.y * 1.12 + 4);

        // Étiquette date & hauteur solaire sous la Terre
        const dayLabel = formatDayOfYear(earthDayOfYear);
        const solarDecl = earthTiltDeg * Math.sin(seasonAngle);
        const maxSunAlt = Math.max(0, 90 - Math.abs(selectedLat - solarDecl));

        ctx.font = '700 12px Inter, sans-serif';
        ctx.fillStyle = '#fde047';
        ctx.textAlign = 'center';
        ctx.fillText(dayLabel, earthSx, earthSy + earthR + 22);
        ctx.font = '500 11px Inter, sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(`Hauteur max : ${Math.round(maxSunAlt)}°`, earthSx, earthSy + earthR + 36);
    };

    // Tri en profondeur (z > 0 = devant le Soleil, z < 0 = derrière le Soleil)
    if (earthCam.z < 0) {
        drawEarth();
        drawSun();
    } else {
        drawSun();
        drawEarth();
    }
}

// =========================================================================
// 6. INTERFACES : PANNEAU SYSTÈME SOLAIRE & BARRE RAPIDE
// =========================================================================
function buildPlanetQuickBar() {
    const bar = document.getElementById('planet-quick-bar');
    if (!bar) return;
    bar.replaceChildren();

    getVisibleBodies().forEach(body => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = body.id === selectedBodyId;
        btn.className = isActive
            ? 'px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-cyan-500/25 text-cyan-200 border border-cyan-400/50 transition shrink-0 flex items-center gap-1.5'
            : 'px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-white/10 transition shrink-0 flex items-center gap-1.5';
        const dot = document.createElement('span');
        dot.className = 'w-2 h-2 rounded-full shrink-0';
        dot.style.background = body.color;
        const label = document.createElement('span');
        label.textContent = body.name;
        btn.append(dot, label);
        btn.addEventListener('click', () => selectBody(body.id));
        bar.appendChild(btn);
    });
}

function selectBody(id) {
    selectedBodyId = id;
    const body = getAllBodies().find(b => b.id === id) || CELESTIAL_BODIES[3];
    updateInfoPanel(body);
    buildPlanetQuickBar();
}

function updateInfoPanel(body) {
    const setTxt = (elId, txt) => {
        const el = document.getElementById(elId);
        if (el) el.textContent = txt;
    };

    setTxt('info-name', body.name);
    setTxt('info-type', body.type);
    setTxt('info-desc', body.desc);

    const dot = document.getElementById('info-dot');
    if (dot) dot.style.backgroundColor = body.color;

    const photo = document.getElementById('info-photo');
    if (photo) {
        photo.style.display = 'block';
        photo.src = NASA_PHOTO_URLS[body.id] || '';
        photo.alt = body.name;
    }

    if (body.id === 'sun') {
        setTxt('info-orbital-period', '~230 M ans (galaxie)');
        setTxt('info-orbital-speed', '230 km/s (galaxie)');
        setTxt('info-eccentricity', '—');
        setTxt('info-perihelion-arg', 'Foyer central');
        setTxt('info-speed-ratio', '100%');
        const bar = document.getElementById('info-speed-bar');
        if (bar) bar.style.width = '100%';
    } else {
        const periodText = body.orbitalPeriodDays >= 1000
            ? `${(body.orbitalPeriodDays / 365.25).toFixed(1).replace('.', ',')} ans`
            : `${body.orbitalPeriodDays.toFixed(1).replace('.', ',')} j`;
        setTxt('info-orbital-period', periodText);
        setTxt('info-orbital-speed', `${body.orbitalSpeedKms.toFixed(2).replace('.', ',')} km/s`);
        setTxt('info-eccentricity', body.eccentricity.toFixed(4).replace('.', ','));
        setTxt('info-perihelion-arg', `${body.perihelionArgDeg}°`);

        const ratioPct = Math.min(100, Math.round((body.orbitalSpeedKms / 47.36) * 100));
        setTxt('info-speed-ratio', `${ratioPct}%`);
        const bar = document.getElementById('info-speed-bar');
        if (bar) bar.style.width = `${ratioPct}%`;
    }

    setTxt('info-rotation-period', body.rotationText);
    setTxt('info-rotation-speed', body.rotationSpeedKmh);
    setTxt('info-tilt', `${body.axialTilt.toFixed(2).replace('.', ',')}°`);
}

// =========================================================================
// 7. INTERFACE FOCUS TERRE (CALCULS CLIMATIQUES & SAISONS)
// =========================================================================
function formatDayOfYear(day) {
    const d = new Date(2026, 0, 1);
    d.setDate(1 + Math.floor(day));
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

function formatHours(h) {
    const clamped = Math.max(0, Math.min(24, h));
    const hrs = Math.floor(clamped);
    const mins = Math.round((clamped - hrs) * 60);
    if (mins === 60) return `${hrs + 1}h 00m`;
    return `${hrs}h ${String(mins).padStart(2, '0')}m`;
}

function highlightTiltPreset(val) {
    document.querySelectorAll('.tilt-preset-btn').forEach(btn => {
        const isMatch = Math.abs(Number(btn.dataset.tilt) - val) < 0.1;
        btn.className = isMatch
            ? 'tilt-preset-btn py-1.5 rounded-lg text-xs font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 transition'
            : 'tilt-preset-btn py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 border border-white/10 transition';
    });
}

function updateEarthFocusUI() {
    const seasonAngle = ((earthDayOfYear - 80) / 365.25) * Math.PI * 2;
    const declDeg = earthTiltDeg * Math.sin(seasonAngle);
    const declRad = (declDeg * Math.PI) / 180;
    const latRad = (selectedLat * Math.PI) / 180;

    // Durée du jour astronomique
    const cosH0 = -Math.tan(latRad) * Math.tan(declRad);
    let dayHours = 12;
    let polarMsg = 'Cycle jour / nuit normal';
    if (cosH0 <= -1) {
        dayHours = 24;
        polarMsg = '☀️ Soleil de minuit (jour polaire 24h)';
    } else if (cosH0 >= 1) {
        dayHours = 0;
        polarMsg = '🌌 Nuit polaire (0h de soleil)';
    } else {
        const H0 = Math.acos(cosH0);
        dayHours = (2 * H0 * 12) / Math.PI;
    }
    const nightHours = 24 - dayHours;

    // Hauteur solaire max à midi & énergie relative
    const maxAltDeg = Math.max(0, 90 - Math.abs(selectedLat - declDeg));
    const insolationPct = Math.round(Math.sin((maxAltDeg * Math.PI) / 180) * 100);

    // Libellé de saison
    let seasonText = 'Printemps (Nord) / Automne (Sud)';
    if (earthDayOfYear >= 135 && earthDayOfYear < 225) seasonText = 'Été (Nord) / Hiver (Sud)';
    else if (earthDayOfYear >= 225 && earthDayOfYear < 315) seasonText = 'Automne (Nord) / Printemps (Sud)';
    else if (earthDayOfYear >= 315 || earthDayOfYear < 45) seasonText = 'Hiver (Nord) / Été (Sud)';

    const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
    };

    setTxt('earth-date-badge', formatDayOfYear(earthDayOfYear));
    setTxt('earth-season-badge', seasonText);
    setTxt('tilt-value-label', `${earthTiltDeg.toFixed(2)}°`);
    setTxt('lat-badge', `${Math.abs(selectedLat).toFixed(1)}° ${selectedLat >= 0 ? 'N' : 'S'}`);
    setTxt('metric-day-length', formatHours(dayHours));
    setTxt('metric-night-length', `Nuit : ${formatHours(nightHours)}`);
    setTxt('metric-insolation', `${insolationPct}%`);
    setTxt('metric-sun-angle', `Hauteur max : ${maxAltDeg.toFixed(1)}°`);
    setTxt('polar-status', polarMsg);

    const barDay = document.getElementById('bar-day');
    const barNight = document.getElementById('bar-night');
    if (barDay) barDay.style.width = `${(dayHours / 24) * 100}%`;
    if (barNight) barNight.style.width = `${(nightHours / 24) * 100}%`;

    // Conséquence de l'inclinaison
    let tiltDesc = '';
    if (earthTiltDeg < 2) {
        tiltDesc = "Sans inclinaison (0°), il n'y aurait aucune saison : 12h de jour et 12h de nuit toute l'année, et un climat figé selon la latitude.";
    } else if (earthTiltDeg <= 30) {
        tiltDesc = "Inclinaison modérée (comme les 23,44° actuels) : saisons bien équilibrées, propices à la biodiversité et à l'agriculture.";
    } else if (earthTiltDeg <= 60) {
        tiltDesc = "Forte inclinaison : les saisons deviendraient extrêmes, avec des étés torrides et des hivers glaciaux jusque sous les tropiques.";
    } else {
        tiltDesc = "Inclinaison extrême (comme Uranus à 97,8°) : les pôles subissent 6 mois de soleil au zénith puis 6 mois de nuit glaciale totale.";
    }
    setTxt('tilt-consequence-text', tiltDesc);

    // Impact sur la vie
    const lifeEl = document.getElementById('life-impact-content');
    if (lifeEl) {
        lifeEl.innerHTML = `
            <p>• <strong>Rayonnement :</strong> avec un soleil culminant à <strong>${maxAltDeg.toFixed(0)}°</strong>, l'énergie reçue au sol atteint <strong>${insolationPct}%</strong> du maximum tropical.</p>
            <p>• <strong>Écosystèmes :</strong> la durée du jour (${formatHours(dayHours)}) rythme la photosynthèse, la floraison et les migrations animales.</p>
        `;
    }
}

// =========================================================================
// 8. NAVIGATION & GESTIONNAIRES D'ÉVÉNEMENTS
// =========================================================================
function switchMode(mode) {
    currentMode = mode;
    const views = {
        solar: document.getElementById('view-solar'),
        earth: document.getElementById('view-earth'),
        guide: document.getElementById('view-guide')
    };

    Object.entries(views).forEach(([key, el]) => {
        if (!el) return;
        if (key === mode) {
            el.classList.remove('hidden');
            if (key === 'earth') el.classList.add('flex');
        } else {
            el.classList.add('hidden');
            if (key === 'earth') el.classList.remove('flex');
        }
    });

    // Style des 3 boutons du bandeau haut
    const navBtns = {
        solar: document.getElementById('btn-mode-solar'),
        earth: document.getElementById('btn-mode-earth'),
        guide: document.getElementById('btn-mode-guide')
    };
    const activeCls = 'px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-sm';
    const inactiveCls = 'px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 text-slate-400 hover:text-white border border-transparent';

    Object.entries(navBtns).forEach(([key, btn]) => {
        if (btn) btn.className = key === mode ? activeCls : inactiveCls;
    });

    // Garder l'espace du badge horloge pour que les 3 boutons ne bougent jamais
    const clockBadge = document.getElementById('solar-clock-badge');
    if (clockBadge) {
        clockBadge.style.visibility = mode === 'solar' ? 'visible' : 'hidden';
    }

    requestAnimationFrame(() => resizeCanvases());
}

function setToggleStyle(btn, active) {
    if (!btn) return;
    const dot = btn.querySelector('.toggle-dot');
    if (active) {
        btn.className = 'w-full px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between gap-2 bg-cyan-500/15 text-cyan-200 border border-cyan-400/25';
        if (dot) dot.className = 'toggle-dot w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all';
    } else {
        btn.className = 'w-full px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between gap-2 text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent';
        if (dot) dot.className = 'toggle-dot w-2 h-2 rounded-full bg-slate-600 transition-all';
    }
}

function initEventListeners() {
    // Navigation principale
    document.getElementById('btn-mode-solar')?.addEventListener('click', () => switchMode('solar'));
    document.getElementById('btn-mode-earth')?.addEventListener('click', () => switchMode('earth'));
    document.getElementById('btn-mode-guide')?.addEventListener('click', () => switchMode('guide'));
    document.getElementById('btn-panel-focus-earth')?.addEventListener('click', () => switchMode('earth'));

    const infoPhoto = document.getElementById('info-photo');
    infoPhoto?.addEventListener('error', () => {
        infoPhoto.style.display = 'none';
    });

    // Play / Pause & Reset Système Solaire
    const btnPlay = document.getElementById('btn-play-pause');
    btnPlay?.addEventListener('click', () => {
        isPlaying = !isPlaying;
        const icon = document.getElementById('icon-play-pause');
        const txt = document.getElementById('text-play-pause');
        if (icon) icon.textContent = isPlaying ? '⏸' : '▶';
        if (txt) txt.textContent = isPlaying ? 'Pause' : 'Lecture';
    });

    document.getElementById('btn-reset-solar')?.addEventListener('click', () => {
        simDays = 0;
        daysPerSecond = 30;
        eccExaggeration = 1.0;
        const speedSlider = document.getElementById('speed-slider');
        if (speedSlider) speedSlider.value = daysPerSecToSlider(daysPerSecond);
        const speedLabel = document.getElementById('speed-label');
        if (speedLabel) speedLabel.textContent = formatSpeedLabel(daysPerSecond);
        const eccSlider = document.getElementById('ecc-slider');
        if (eccSlider) eccSlider.value = 1;
        const eccLabel = document.getElementById('ecc-label');
        if (eccLabel) eccLabel.textContent = '1× (réelle)';
        selectBody('earth');
    });

    // Toggles Étiquettes / Planètes naines / Lagrange
    const btnLabels = document.getElementById('btn-toggle-labels');
    btnLabels?.addEventListener('click', () => {
        showLabels = !showLabels;
        setToggleStyle(btnLabels, showLabels);
    });

    const btnDwarfs = document.getElementById('btn-toggle-dwarfs');
    btnDwarfs?.addEventListener('click', () => {
        showDwarfPlanets = !showDwarfPlanets;
        setToggleStyle(btnDwarfs, showDwarfPlanets);
        buildPlanetQuickBar();
    });

    const btnLagrange = document.getElementById('btn-toggle-lagrange');
    btnLagrange?.addEventListener('click', () => {
        showLagrange = !showLagrange;
        setToggleStyle(btnLagrange, showLagrange);
    });

    // Curseur & préréglages vitesse
    const speedSlider = document.getElementById('speed-slider');
    const speedLabel = document.getElementById('speed-label');
    const highlightSpeedPreset = (dps) => {
        document.querySelectorAll('.speed-preset-btn').forEach(b => {
            const match = Math.abs(Number(b.dataset.dps) - dps) < 0.5;
            b.className = match
                ? 'speed-preset-btn flex-1 py-0.5 rounded bg-amber-500/25 text-amber-200 border border-amber-400/60 text-[10px] font-semibold transition'
                : 'speed-preset-btn flex-1 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 border border-white/10 transition';
        });
    };

    speedSlider?.addEventListener('input', () => {
        daysPerSecond = sliderToDaysPerSec(Number(speedSlider.value));
        if (speedLabel) speedLabel.textContent = formatSpeedLabel(daysPerSecond);
        highlightSpeedPreset(daysPerSecond);
    });

    document.querySelectorAll('.speed-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            daysPerSecond = Number(btn.dataset.dps);
            if (speedSlider) speedSlider.value = daysPerSecToSlider(daysPerSecond);
            if (speedLabel) speedLabel.textContent = formatSpeedLabel(daysPerSecond);
            highlightSpeedPreset(daysPerSecond);
        });
    });

    // Curseur excentricité
    const eccSlider = document.getElementById('ecc-slider');
    const eccLabel = document.getElementById('ecc-label');
    eccSlider?.addEventListener('input', () => {
        eccExaggeration = Number(eccSlider.value);
        if (eccLabel) {
            eccLabel.textContent = eccExaggeration === 1 ? '1× (réelle)' : `${eccExaggeration.toFixed(1)}×`;
        }
    });

    // Masquer / Afficher la barre de contrôles & panneau info
    const controlsBar = document.getElementById('solar-controls-bar');
    const btnShowFloating = document.getElementById('btn-show-controls-floating');
    document.getElementById('btn-toggle-controls')?.addEventListener('click', () => {
        controlsBar?.classList.add('hidden');
        btnShowFloating?.classList.remove('hidden');
    });
    btnShowFloating?.addEventListener('click', () => {
        controlsBar?.classList.remove('hidden');
        btnShowFloating?.classList.add('hidden');
    });

    const btnToggleInfo = document.getElementById('btn-toggle-info');
    const infoBody = document.getElementById('solar-info-body');
    const infoHeader = document.getElementById('solar-info-header');
    btnToggleInfo?.addEventListener('click', () => {
        if (!infoBody) return;
        const isHidden = infoBody.classList.toggle('hidden');
        btnToggleInfo.textContent = isHidden ? 'Afficher' : 'Masquer';
        if (infoHeader) infoHeader.classList.toggle('mb-3', !isHidden);
    });

    // Modale Aide (<dialog> natif avec fallbacks feature-détectés)
    const helpModal = document.getElementById('help-modal');
    if (helpModal) {
        if (!('commandForElement' in HTMLButtonElement.prototype)) {
            document.getElementById('btn-open-help')?.addEventListener('click', () => helpModal.showModal());
            document.getElementById('btn-close-help')?.addEventListener('click', () => helpModal.close());
            document.getElementById('btn-ok-help')?.addEventListener('click', () => helpModal.close());
        }
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const outside = (e) => {
                const r = helpModal.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            let pressedOutside = false;
            helpModal.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
            helpModal.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) helpModal.close(); });
        }
    }

    // Clic / double-clic sur le canvas Système Solaire
    solarCanvas?.addEventListener('click', (e) => {
        const rect = solarCanvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        for (const [id, pos] of Object.entries(bodyScreenPositions)) {
            if (Math.hypot(mx - pos.x, my - pos.y) <= pos.r) {
                selectBody(id);
                break;
            }
        }
    });
    solarCanvas?.addEventListener('dblclick', (e) => {
        const rect = solarCanvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const earthPos = bodyScreenPositions.earth;
        if (earthPos && Math.hypot(mx - earthPos.x, my - earthPos.y) <= earthPos.r + 6) {
            switchMode('earth');
        }
    });

    // Contrôles Focus Terre
    const btnOrbitPlay = document.getElementById('btn-earth-orbit-play');
    const btnOrbitSliderPlay = document.getElementById('btn-orbit-slider-play');
    const updateOrbitPlayBtn = () => {
        if (btnOrbitPlay) {
            btnOrbitPlay.textContent = isEarthOrbitPlaying ? '⏸ Pause orbite' : '▶ Animer l\'orbite';
        }
        if (btnOrbitSliderPlay) {
            btnOrbitSliderPlay.textContent = isEarthOrbitPlaying ? '⏸' : '▶';
            const label = isEarthOrbitPlaying
                ? 'Mettre en pause l\'animation de l\'année'
                : 'Relancer l\'animation de l\'année';
            btnOrbitSliderPlay.setAttribute('aria-label', label);
            btnOrbitSliderPlay.title = label;
        }
    };
    const toggleEarthOrbit = () => {
        isEarthOrbitPlaying = !isEarthOrbitPlaying;
        updateOrbitPlayBtn();
    };
    btnOrbitPlay?.addEventListener('click', toggleEarthOrbit);
    btnOrbitSliderPlay?.addEventListener('click', toggleEarthOrbit);

    const orbitSlider = document.getElementById('orbit-day-slider');
    orbitSlider?.addEventListener('input', () => {
        isEarthOrbitPlaying = false;
        updateOrbitPlayBtn();
        earthDayOfYear = Number(orbitSlider.value);
        updateEarthFocusUI();
    });

    document.querySelectorAll('.season-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            isEarthOrbitPlaying = false;
            updateOrbitPlayBtn();
            earthDayOfYear = Number(btn.dataset.day);
            if (orbitSlider) orbitSlider.value = earthDayOfYear;
            updateEarthFocusUI();
        });
    });

    const tiltSlider = document.getElementById('tilt-slider');
    tiltSlider?.addEventListener('input', () => {
        earthTiltDeg = Number(tiltSlider.value);
        highlightTiltPreset(earthTiltDeg);
        updateEarthFocusUI();
    });

    document.querySelectorAll('.tilt-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            earthTiltDeg = Number(btn.dataset.tilt);
            if (tiltSlider) tiltSlider.value = earthTiltDeg;
            highlightTiltPreset(earthTiltDeg);
            updateEarthFocusUI();
        });
    });

    const latSelect = document.getElementById('latitude-select');
    latSelect?.addEventListener('change', () => {
        selectedLat = Number(latSelect.value);
        updateEarthFocusUI();
    });

    // Boutons de vues imposées (Focus Terre)
    const btnDefaultCam = document.getElementById('btn-reset-earth-cam');
    const btnProfileCam = document.getElementById('btn-profile-earth-cam');
    const btnAnglesCam = document.getElementById('btn-angles-earth-cam');
    const anglesNote = document.getElementById('earth-angles-note');
    const anglesNoteMobile = document.getElementById('earth-angles-note-mobile');
    const activeCamCls = 'glass-panel px-2.5 py-1 rounded-lg text-[11px] font-semibold text-cyan-200 hover:text-white border border-cyan-400/50 bg-cyan-500/20 transition';
    const inactiveCamCls = 'glass-panel px-2.5 py-1 rounded-lg text-[11px] text-slate-300 hover:text-white border border-white/10 transition';

    const setEarthViewMode = (mode) => {
        earthViewMode = mode;
        if (mode === '3d') {
            earthCamYaw = 0.0;
            earthCamPitch = 0.42;
        } else if (mode === 'profile') {
            earthCamYaw = 0.0;
            earthCamPitch = 0.0;
        }
        if (btnDefaultCam) btnDefaultCam.className = mode === '3d' ? activeCamCls : inactiveCamCls;
        if (btnProfileCam) btnProfileCam.className = mode === 'profile' ? activeCamCls : inactiveCamCls;
        if (btnAnglesCam) btnAnglesCam.className = mode === 'angles' ? activeCamCls : inactiveCamCls;
        if (anglesNote) anglesNote.classList.toggle('hidden', mode !== 'angles');
        if (anglesNoteMobile) anglesNoteMobile.classList.toggle('hidden', mode !== 'angles');
    };

    btnDefaultCam?.addEventListener('click', () => setEarthViewMode('3d'));
    btnProfileCam?.addEventListener('click', () => setEarthViewMode('profile'));
    btnAnglesCam?.addEventListener('click', () => setEarthViewMode('angles'));

    window.addEventListener('resize', () => {
        applyResponsivePanelState();
        resizeCanvases();
    });
}

// Adapte automatiquement l'état replié/déplié des panneaux lors du passage mobile <-> desktop
let lastMobileViewport = null;
function applyResponsivePanelState() {
    const isMobile = window.innerWidth < 768;
    if (isMobile === lastMobileViewport) return;
    lastMobileViewport = isMobile;

    const infoBody = document.getElementById('solar-info-body');
    const infoHeader = document.getElementById('solar-info-header');
    const btnToggleInfo = document.getElementById('btn-toggle-info');
    const controlsBar = document.getElementById('solar-controls-bar');
    const btnShowFloating = document.getElementById('btn-show-controls-floating');

    if (isMobile) {
        if (infoBody) infoBody.classList.add('hidden');
        if (infoHeader) infoHeader.classList.remove('mb-3');
        if (btnToggleInfo) btnToggleInfo.textContent = 'Afficher';
        if (controlsBar) controlsBar.classList.add('hidden');
        if (btnShowFloating) btnShowFloating.classList.remove('hidden');
    } else {
        if (infoBody) infoBody.classList.remove('hidden');
        if (infoHeader) infoHeader.classList.add('mb-3');
        if (btnToggleInfo) btnToggleInfo.textContent = 'Masquer';
        if (controlsBar) controlsBar.classList.remove('hidden');
        if (btnShowFloating) btnShowFloating.classList.add('hidden');
    }
}

// =========================================================================
// 9. BOUCLE D'ANIMATION PRINCIPALE & INITIALISATION
// =========================================================================
let lastFrameTime = 0;
let lastInfoRefresh = 0;

function animate(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastFrameTime) / 1000);
    lastFrameTime = timestamp;

    if (currentMode === 'solar') {
        if (isPlaying) {
            simDays += dt * daysPerSecond;
        }
        const currentDate = new Date(startDate.getTime() + simDays * 86400000);
        const clockEl = document.getElementById('sim-time-display');
        if (clockEl) clockEl.textContent = formatRealDateBadge(currentDate);

        drawSolarSystem();

        if (timestamp - lastInfoRefresh > 150) {
            lastInfoRefresh = timestamp;
            const liveSpeed = instantSpeeds[selectedBodyId];
            const speedEl = document.getElementById('info-orbital-speed');
            if (speedEl && selectedBodyId !== 'sun' && liveSpeed !== undefined) {
                speedEl.textContent = `${liveSpeed.toFixed(2).replace('.', ',')} km/s`;
            }
        }
    } else if (currentMode === 'earth') {
        earthSpinAngle += dt * 1.1;
        if (isEarthOrbitPlaying) {
            earthDayOfYear = (earthDayOfYear + dt * 24) % 365.25;
            if (timestamp - lastInfoRefresh > 80) {
                lastInfoRefresh = timestamp;
                const orbitSlider = document.getElementById('orbit-day-slider');
                if (orbitSlider) orbitSlider.value = Math.floor(earthDayOfYear);
                updateEarthFocusUI();
            }
        }
        drawEarthFocus();
    }

    requestAnimationFrame(animate);
}

window.onload = function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        isPlaying = false;
        isEarthOrbitPlaying = false;
        const icon = document.getElementById('icon-play-pause');
        const txt = document.getElementById('text-play-pause');
        if (icon) icon.textContent = '▶';
        if (txt) txt.textContent = 'Lecture';
        const btnOrbitPlay = document.getElementById('btn-earth-orbit-play');
        if (btnOrbitPlay) btnOrbitPlay.textContent = '▶ Animer l\'orbite';
        const btnOrbitSliderPlay = document.getElementById('btn-orbit-slider-play');
        if (btnOrbitSliderPlay) {
            btnOrbitSliderPlay.textContent = '▶';
            btnOrbitSliderPlay.setAttribute('aria-label', 'Relancer l\'animation de l\'année');
            btnOrbitSliderPlay.title = 'Relancer l\'animation de l\'année';
        }
    }

    buildPlanetQuickBar();
    initEventListeners();
    applyResponsivePanelState();
    resizeCanvases();

    // Synchroniser les valeurs initiales des curseurs
    const orbitSlider = document.getElementById('orbit-day-slider');
    if (orbitSlider) orbitSlider.value = Math.floor(earthDayOfYear);
    const speedSlider = document.getElementById('speed-slider');
    if (speedSlider) speedSlider.value = daysPerSecToSlider(daysPerSecond);
    const speedLabel = document.getElementById('speed-label');
    if (speedLabel) speedLabel.textContent = formatSpeedLabel(daysPerSecond);

    selectBody('earth');
    updateEarthFocusUI();
    requestAnimationFrame(animate);
};
