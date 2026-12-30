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
        distanceAU: 0.387,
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
        distanceAU: 0.723,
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
        distanceAU: 1.000,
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
        distanceAU: 1.524,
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
        distanceAU: 5.204,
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
        distanceAU: 9.582,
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
        distanceAU: 19.201,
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
        distanceAU: 30.047,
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
        distanceAU: 2.768,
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
        distanceAU: 39.482,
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
        distanceAU: 43.218,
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
        distanceAU: 45.715,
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
        distanceAU: 67.864,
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
let tidesDays = 0;
let showTidesSun = false;
let tidesSunOffsetDeg = 0;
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

// Ceinture principale d'astéroïdes (entre Mars et Jupiter) et ceinture de Kuiper (au-delà de Neptune)
const asteroidBelt = Array.from({ length: 240 }, (_, i) => ({
    ratio: 0.395 + ((i * 37) % 100) * 0.00055,
    angle: (i * 2.39996) % (Math.PI * 2),
    r: (i % 3 === 0 ? 1.1 : 0.7),
    alpha: 0.16 + ((i * 13) % 10) * 0.02
}));
const kuiperBelt = Array.from({ length: 1100 }, (_, i) => ({
    ratio: 0.98 + ((i * 73) % 200) * 0.0019,
    angle: (i * 2.39996 + 0.7) % (Math.PI * 2),
    r: (i % 4 === 0 ? 1.45 : (i % 2 === 0 ? 1.0 : 0.7)),
    alpha: 0.22 + ((i * 17) % 12) * 0.022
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

function drawCurvedLabel(ctx, text, cx, cy, radius, centerAngle, color, font = '500 9.5px Inter, sans-serif') {
    if (radius <= 20) return;
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = [...text];
    const widths = chars.map(ch => ctx.measureText(ch).width + 0.6);
    const totalAngle = widths.reduce((sum, w) => sum + w, 0) / radius;
    let curAngle = centerAngle - totalAngle / 2;
    for (let i = 0; i < chars.length; i++) {
        const charAngle = curAngle + widths[i] / (2 * radius);
        ctx.save();
        ctx.translate(cx + Math.cos(charAngle) * radius, cy + Math.sin(charAngle) * radius);
        ctx.rotate(charAngle + Math.PI / 2);
        ctx.fillText(chars[i], 0, 0);
        ctx.restore();
        curAngle += widths[i] / radius;
    }
    ctx.restore();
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

    // 0. Ceinture d'astéroïdes principale & Ceinture de Kuiper
    const drawBelt = (belt, colorRgb, angularSpeed) => {
        for (let i = 0; i < belt.length; i++) {
            const pt = belt[i];
            const rad = pt.ratio * scaleR;
            const ang = pt.angle - simDays * angularSpeed;
            ctx.fillStyle = `rgba(${colorRgb}, ${pt.alpha})`;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, pt.r, 0, Math.PI * 2);
            ctx.fill();
        }
    };
    drawBelt(asteroidBelt, '148, 163, 184', 0.0037);
    if (showLabels) {
        drawCurvedLabel(ctx, "Ceinture d'astéroïdes", cx, cy, 0.456 * scaleR, -Math.PI / 2, '#94a3b8');
    }
    if (showDwarfPlanets) {
        ctx.save();
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.055)';
        ctx.lineWidth = (1.36 - 0.98) * scaleR;
        ctx.beginPath();
        ctx.arc(cx, cy, 1.17 * scaleR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        drawBelt(kuiperBelt, '196, 181, 253', 0.00007);
        if (showLabels) {
            drawCurvedLabel(ctx, 'Ceinture de Kuiper', cx, cy, 1.14 * scaleR, -Math.PI * 0.30, '#c4b5fd', '500 10px Inter, sans-serif');
        }
    }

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
// Contours continentaux réels (Natural Earth 110m Land, domaine public, sans frontières)
const CONTINENT_POLYGONS = [[[-80.0,-59.6],[-80.5,-59.9],[-81.0,-60.2],[-80.9,-62.3],[-80.9,-64.5],[-80.6,-65.7],[-80.5,-65.7],[-80.3,-66.3],[-80.3,-64.0],[-80.4,-61.9],[-80.0,-61.1],[-79.6,-60.6]],[[-79.5,-159.2],[-79.6,-161.1],[-79.3,-162.4],[-78.9,-163.0],[-78.9,-163.1],[-78.6,-163.7],[-78.6,-163.7],[-78.2,-163.1],[-78.4,-161.2],[-78.7,-160.2],[-79.0,-159.5]],[[-78.0,-45.2],[-78.5,-43.9],[-79.1,-43.5],[-79.5,-43.4],[-80.0,-43.3],[-80.3,-44.9],[-80.6,-46.5],[-80.8,-48.4],[-81.0,-50.5],[-81.0,-52.9],[-80.6,-54.2],[-80.2,-54.0],[-79.9,-51.9],[-79.6,-51.0],[-79.2,-50.4],[-78.8,-49.9],[-78.5,-49.3],[-78.0,-48.7],[-78.0,-48.7],[-78.0,-48.2],[-77.8,-46.7]],[[-73.5,-121.2],[-73.7,-119.9],[-73.5,-118.7],[-73.8,-119.3],[-74.1,-120.2],[-74.0,-121.6],[-73.7,-122.6],[-73.7,-122.6],[-73.3,-122.4]],[[-73.5,-125.6],[-73.9,-124.0],[-73.8,-124.6],[-73.7,-125.9],[-73.5,-127.3],[-73.5,-127.3],[-73.2,-126.6]],[[-71.9,-99.0],[-72.1,-97.9],[-72.0,-96.8],[-72.5,-96.2],[-72.4,-97.0],[-72.5,-98.2],[-72.4,-99.4],[-72.5,-100.8],[-72.3,-101.8],[-71.9,-102.3],[-71.9,-102.3],[-71.7,-101.7],[-71.9,-100.4]],[[-71.0,-68.5],[-71.4,-68.3],[-71.8,-68.5],[-72.2,-68.8],[-72.3,-70.0],[-72.5,-71.1],[-72.5,-72.4],[-72.1,-71.9],[-72.2,-73.1],[-72.4,-74.2],[-72.1,-75.0],[-71.7,-75.0],[-71.3,-73.9],[-71.3,-73.9],[-71.2,-73.2],[-71.2,-72.1],[-70.7,-71.8],[-70.3,-71.7],[-69.5,-71.7],[-69.0,-71.2],[-68.9,-70.3],[-69.3,-69.7],[-69.6,-69.5],[-70.1,-69.1],[-70.5,-68.7]],[[-64.2,-58.6],[-64.4,-59.0],[-64.2,-59.8],[-64.3,-60.6],[-64.5,-61.3],[-64.8,-62.0],[-65.1,-62.5],[-65.5,-62.6],[-65.9,-62.6],[-66.2,-62.1],[-66.4,-62.8],[-66.5,-63.7],[-66.8,-64.3],[-67.2,-64.9],[-67.6,-65.5],[-68.0,-65.7],[-68.4,-65.3],[-68.7,-64.8],[-68.9,-64.0],[-69.2,-63.2],[-69.6,-62.8],[-70.0,-62.6],[-70.4,-62.3],[-70.7,-61.8],[-71.1,-61.5],[-72.0,-61.4],[-72.4,-61.1],[-72.8,-61.0],[-73.2,-60.7],[-73.7,-60.8],[-74.1,-61.4],[-74.4,-62.0],[-74.6,-63.3],[-74.9,-63.7],[-75.3,-64.4],[-75.6,-65.9],[-75.8,-67.2],[-76.0,-68.4],[-76.2,-69.8],[-76.6,-70.6],[-76.7,-72.2],[-76.6,-74.0],[-76.7,-75.6],[-76.7,-77.2],[-77.1,-76.9],[-77.3,-75.4],[-77.6,-74.3],[-77.9,-73.7],[-78.2,-74.8],[-78.1,-76.5],[-78.4,-77.9],[-78.8,-78.0],[-79.2,-78.0],[-79.5,-76.8],[-79.9,-76.6],[-80.3,-75.4],[-80.4,-73.2],[-80.7,-71.4],[-81.0,-70.0],[-81.3,-68.2],[-81.5,-65.7],[-81.7,-63.3],[-82.0,-61.6],[-82.4,-59.7],[-82.8,-58.7],[-83.2,-58.2],[-82.9,-57.0],[-82.6,-55.4],[-82.3,-53.6],[-82.0,-51.5],[-81.7,-49.8],[-81.7,-47.3],[-81.8,-44.8],[-82.1,-42.8],[-81.7,-42.2],[-81.4,-40.8],[-81.3,-38.2],[-81.1,-36.3],[-80.9,-34.4],[-80.8,-32.3],[-80.6,-30.1],[-80.3,-28.5],[-80.0,-29.3],[-79.6,-29.7],[-79.3,-29.7],[-79.3,-31.6],[-79.5,-33.7],[-79.5,-35.6],[-79.1,-35.9],[-78.3,-35.8],[-78.1,-35.3],[-77.9,-33.9],[-77.7,-32.2],[-77.4,-31.0],[-77.1,-29.8],[-76.7,-28.9],[-76.5,-27.5],[-76.4,-26.2],[-76.3,-25.5],[-76.2,-23.9],[-76.1,-22.5],[-75.9,-21.2],[-75.7,-20.0],[-75.4,-18.9],[-75.1,-17.5],[-74.8,-16.6],[-74.5,-15.7],[-74.1,-15.4],[-73.9,-16.5],[-73.5,-16.1],[-73.1,-15.4],[-73.0,-14.4],[-72.7,-13.3],[-72.4,-12.3],[-72.0,-11.5],[-71.5,-11.0],[-71.3,-10.3],[-71.3,-9.1],[-71.7,-8.6],[-71.7,-7.4],[-71.3,-7.4],[-70.9,-6.9],[-71.0,-5.8],[-71.4,-5.5],[-71.5,-4.3],[-71.3,-3.0],[-71.2,-1.8],[-71.2,-0.7],[-71.6,-0.2],[-71.3,0.9],[-71.1,1.9],[-71.0,3.0],[-70.9,4.1],[-70.6,5.2],[-70.5,6.3],[-70.2,7.1],[-69.9,7.7],[-70.1,8.5],[-70.0,9.5],[-70.5,10.2],[-70.8,10.8],[-70.6,12.0],[-70.2,12.4],[-70.0,13.4],[-70.0,14.7],[-70.4,15.1],[-70.0,15.9],[-69.9,17.0],[-69.9,18.2],[-69.9,19.3],[-70.0,20.4],[-70.1,21.5],[-70.4,21.9],[-70.7,22.6],[-70.5,23.7],[-70.5,24.8],[-70.5,26.0],[-70.5,27.1],[-70.3,28.1],[-70.2,29.2],[-69.9,30.0],[-69.8,31.0],[-69.7,32.0],[-69.4,32.8],[-68.8,33.3],[-68.5,33.9],[-68.7,34.9],[-69.0,35.3],[-69.2,36.2],[-69.2,37.2],[-69.5,37.9],[-69.8,38.6],[-69.5,39.7],[-69.1,40.0],[-68.9,40.9],[-68.6,42.0],[-68.5,42.9],[-68.3,44.1],[-68.1,44.9],[-67.8,45.7],[-67.6,46.5],[-67.7,47.4],[-67.4,48.3],[-67.1,49.0],[-67.1,49.9],[-66.9,50.8],[-66.5,50.9],[-66.2,51.8],[-66.1,52.6],[-65.9,53.6],[-65.8,54.5],[-65.9,55.4],[-66.0,56.4],[-66.2,57.2],[-66.7,57.3],[-67.0,58.1],[-67.3,58.7],[-67.4,59.9],[-67.7,60.6],[-68.0,61.4],[-68.0,62.4],[-67.8,63.2],[-67.4,64.1],[-67.6,65.0],[-67.7,66.0],[-67.9,66.9],[-67.9,67.9],[-67.9,68.9],[-69.0,69.7],[-69.2,69.7],[-69.7,69.6],[-69.9,68.6],[-70.3,67.8],[-70.7,67.9],[-70.7,69.1],[-71.1,68.9],[-71.4,68.4],[-71.9,67.9],[-72.2,68.7],[-72.3,69.9],[-72.1,71.0],[-71.7,71.6],[-71.3,71.9],[-71.0,72.5],[-70.7,73.1],[-70.4,73.3],[-69.9,73.9],[-69.8,74.5],[-69.7,75.6],[-69.6,76.6],[-69.5,77.6],[-69.1,78.1],[-68.7,78.4],[-68.3,79.1],[-68.1,80.1],[-67.9,80.9],[-67.5,81.5],[-67.4,82.1],[-67.2,82.8],[-67.3,83.8],[-67.2,84.7],[-67.1,85.7],[-67.2,86.8],[-66.9,87.5],[-66.2,88.0],[-66.5,88.4],[-67.0,88.8],[-67.2,89.7],[-67.2,90.6],[-67.1,91.6],[-67.2,92.6],[-67.2,93.5],[-67.1,94.2],[-67.2,95.0],[-67.4,95.8],[-67.2,96.7],[-67.2,97.8],[-67.1,98.7],[-67.2,99.7],[-66.9,100.4],[-66.6,100.9],[-66.3,101.6],[-65.6,102.8],[-65.7,103.5],[-66.0,104.2],[-66.3,104.9],[-66.9,106.2],[-67.0,107.2],[-67.0,108.1],[-66.8,109.2],[-66.7,110.2],[-66.4,111.1],[-66.1,111.7],[-66.1,112.9],[-65.9,113.6],[-66.1,114.4],[-66.4,114.9],[-66.7,115.6],[-66.7,116.7],[-66.9,117.4],[-67.2,118.6],[-67.3,119.8],[-67.2,120.9],[-66.9,121.7],[-66.6,122.3],[-66.5,123.2],[-66.6,124.1],[-66.7,125.2],[-66.6,126.1],[-66.6,127.0],[-66.7,127.9],[-66.8,128.8],[-66.6,129.7],[-66.4,130.8],[-66.4,131.8],[-66.4,132.9],[-66.3,133.9],[-66.2,134.8],[-65.7,135.0],[-65.3,135.1],[-65.6,135.7],[-66.0,135.9],[-66.4,136.2],[-66.8,136.6],[-67.0,137.5],[-66.9,138.6],[-66.9,139.9],[-66.8,140.8],[-66.8,142.1],[-66.8,143.1],[-66.8,144.4],[-66.9,145.5],[-67.2,146.2],[-67.6,146.0],[-67.9,146.6],[-68.1,147.7],[-68.4,148.8],[-68.6,150.1],[-68.7,151.5],[-68.9,152.5],[-68.9,153.6],[-68.6,154.3],[-68.8,155.2],[-69.1,155.9],[-69.4,156.8],[-69.5,158.0],[-69.6,159.2],[-70.0,159.7],[-70.2,160.8],[-70.6,161.6],[-70.7,162.7],[-70.7,163.8],[-70.8,164.9],[-70.8,166.1],[-70.8,167.3],[-71.0,168.4],[-71.2,169.5],[-71.4,170.5],[-71.7,171.2],[-72.1,171.1],[-72.4,170.6],[-72.9,170.1],[-73.2,169.8],[-73.7,169.3],[-73.8,168.0],[-74.2,167.4],[-74.4,166.1],[-74.8,165.6],[-75.1,165.0],[-75.5,164.2],[-75.9,163.8],[-76.2,163.6],[-76.7,163.5],[-77.1,163.5],[-77.5,164.1],[-77.8,164.3],[-78.2,164.7],[-78.3,166.6],[-78.8,167.0],[-78.9,165.2],[-79.1,163.7],[-79.2,161.8],[-79.7,160.9],[-80.2,160.7],[-80.6,160.3],[-80.9,159.8],[-81.3,161.1],[-81.7,161.6],[-82.1,162.5],[-82.4,163.7],[-82.7,165.1],[-83.0,166.6],[-83.3,168.9],[-83.8,169.4],[-84.0,172.3],[-84.1,172.5],[-84.4,173.2],[-84.2,176.0],[-84.5,178.3],[-84.7,180],[-90,180],[-90,-180],[-84.7,-180],[-84.7,-179.9],[-84.1,-179.1],[-84.5,-177.3],[-84.4,-177.1],[-84.3,-176.9],[-84.2,-176.5],[-84.1,-176.2],[-84.1,-176.1],[-84.1,-175.9],[-84.1,-175.8],[-84.5,-174.4],[-84.1,-173.1],[-84.1,-172.9],[-83.9,-170.0],[-84.1,-169.0],[-84.2,-168.5],[-84.6,-167.0],[-84.8,-164.2],[-85.1,-161.9],[-85.4,-158.1],[-85.1,-155.2],[-85.3,-150.9],[-85.6,-148.5],[-85.3,-145.9],[-85.0,-143.1],[-84.6,-142.9],[-84.5,-146.8],[-84.3,-150.1],[-83.9,-150.9],[-83.7,-153.6],[-83.2,-153.4],[-82.8,-153.0],[-82.5,-152.7],[-82.0,-152.9],[-81.8,-154.5],[-81.4,-155.3],[-81.1,-156.8],[-81.2,-154.4],[-81.0,-152.1],[-81.3,-150.6],[-81.0,-148.9],[-80.7,-147.2],[-80.3,-146.4],[-79.9,-146.8],[-79.7,-148.1],[-79.4,-149.5],[-79.3,-151.6],[-79.2,-153.4],[-79.1,-155.3],[-78.7,-156.0],[-78.4,-157.3],[-78.0,-158.1],[-76.9,-158.4],[-77.0,-157.9],[-77.3,-157.0],[-77.2,-155.3],[-77.1,-153.7],[-77.5,-152.9],[-77.4,-151.3],[-77.2,-150.0],[-76.9,-148.7],[-76.6,-147.6],[-76.5,-146.1],[-76.1,-146.1],[-75.7,-146.5],[-75.4,-146.2],[-75.2,-144.9],[-75.5,-144.3],[-75.3,-142.8],[-75.1,-141.6],[-75.1,-140.2],[-75.0,-138.9],[-74.7,-137.5],[-74.5,-136.4],[-74.3,-135.2],[-74.4,-134.4],[-74.4,-133.7],[-74.3,-132.3],[-74.5,-130.9],[-74.5,-129.6],[-74.3,-128.2],[-74.4,-126.9],[-74.5,-125.4],[-74.5,-124.0],[-74.5,-122.6],[-74.5,-121.1],[-74.5,-119.7],[-74.2,-118.7],[-74.0,-117.5],[-74.2,-116.2],[-74.1,-115.0],[-73.7,-113.9],[-74.0,-113.3],[-74.4,-112.9],[-74.7,-112.3],[-74.4,-111.3],[-74.8,-110.1],[-74.9,-108.7],[-75.2,-107.6],[-75.1,-106.1],[-74.9,-104.9],[-75.0,-103.4],[-75.1,-102.0],[-75.3,-100.6],[-74.9,-100.1],[-74.5,-100.8],[-74.2,-101.3],[-74.1,-102.5],[-73.7,-103.1],[-73.4,-103.3],[-72.6,-103.7],[-72.8,-102.9],[-72.8,-101.6],[-72.8,-100.3],[-72.9,-99.1],[-73.2,-98.1],[-73.6,-97.7],[-73.6,-96.3],[-73.5,-95.0],[-73.3,-93.7],[-73.2,-92.4],[-73.4,-91.4],[-73.3,-90.1],[-72.6,-89.2],[-73.0,-88.4],[-73.2,-87.3],[-73.1,-86.0],[-73.5,-85.2],[-73.5,-83.9],[-73.6,-82.7],[-73.9,-81.5],[-73.5,-80.7],[-73.1,-80.3],[-73.5,-79.3],[-73.4,-77.9],[-73.6,-76.9],[-74.0,-76.2],[-73.9,-74.9],[-73.7,-73.9],[-73.4,-72.8],[-73.3,-71.6],[-73.1,-70.2],[-73.0,-68.9],[-72.8,-68.0],[-72.5,-67.4],[-72.0,-67.1],[-71.6,-67.3],[-71.2,-67.6],[-70.9,-67.9],[-70.5,-68.2],[-70.1,-68.5],[-69.7,-68.5],[-69.3,-68.4],[-69.0,-68.0],[-68.5,-67.6],[-68.1,-67.4],[-67.7,-67.6],[-67.3,-67.7],[-66.9,-67.3],[-66.6,-66.7],[-66.2,-66.1],[-65.9,-65.4],[-65.6,-64.6],[-65.2,-64.2],[-64.9,-63.6],[-64.6,-63.0],[-64.6,-62.0],[-64.3,-61.4],[-64.1,-60.7],[-64.0,-59.9],[-63.7,-59.2],[-63.4,-58.6],[-63.3,-57.8],[-63.5,-57.2],[-63.9,-57.6]],[[-53.9,-67.8],[-54.5,-66.5],[-54.7,-65.0],[-55.2,-65.5],[-55.2,-66.5],[-54.9,-67.0],[-55.3,-67.3],[-55.6,-68.1],[-55.5,-69.2],[-55.2,-70.0],[-55.1,-71.0],[-54.5,-72.3],[-54.0,-73.3],[-52.8,-74.7],[-53.0,-73.8],[-53.7,-72.4],[-54.1,-71.1],[-53.6,-70.6],[-52.9,-70.3],[-52.5,-69.3],[-52.6,-68.6],[-52.6,-68.6],[-53.1,-68.2]],[[-51.1,-58.5],[-51.5,-57.8],[-51.9,-58.0],[-52.2,-59.4],[-51.9,-59.9],[-52.3,-60.7],[-51.9,-61.2],[-51.2,-60],[-51.5,-59.1]],[[-49.7,70.3],[-49.8,68.7],[-49.2,68.7],[-48.8,68.9],[-48.6,68.9],[-48.9,69.6],[-49.1,70.5],[-49.3,70.6]],[[-40.8,145.4],[-41.1,146.4],[-41.0,146.9],[-40.8,147.7],[-40.9,148.3],[-42.1,148.4],[-42.4,148.0],[-43.2,147.9],[-42.9,147.6],[-43.6,146.9],[-43.6,146.7],[-43.5,146.0],[-42.7,145.4],[-42.0,145.3],[-41.2,144.7],[-40.7,144.7]],[[-40.9,173.0],[-41.3,173.2],[-40.9,174.0],[-41.3,174.2],[-41.8,174.2],[-42.2,173.9],[-43.0,173.2],[-43.4,172.7],[-43.9,173.1],[-43.9,172.3],[-44.2,171.5],[-44.9,171.2],[-45.9,170.6],[-46.4,169.8],[-46.6,169.3],[-46.6,168.4],[-46.3,167.8],[-46.2,166.7],[-45.9,166.5],[-45.1,167.0],[-44.1,168.3],[-43.9,168.9],[-43.6,169.7],[-43.0,170.5],[-42.5,171.1],[-41.8,171.6],[-41.5,171.9],[-41.0,172.1],[-40.5,172.8]],[[-36.2,174.6],[-37.2,175.3],[-36.5,175.4],[-36.8,175.8],[-37.6,176.0],[-37.9,176.8],[-38.0,177.4],[-37.6,178.0],[-37.7,178.5],[-38.6,178.3],[-39.2,178.0],[-39.1,177.2],[-39.4,176.9],[-39.9,177.0],[-40.1,176.9],[-40.6,176.5],[-41.3,176.0],[-41.7,175.2],[-41.4,175.1],[-41.3,174.7],[-40.5,175.2],[-39.9,174.9],[-39.5,173.8],[-39.1,173.9],[-38.8,174.6],[-38.0,174.7],[-37.4,174.7],[-36.7,174.3],[-36.5,174.3],[-36.1,173.8],[-35.2,173.1],[-34.5,172.6],[-34.5,173.0],[-35.0,173.6],[-35.3,174.3]],[[-22.2,167.1],[-22.4,166.7],[-22.1,166.2],[-21.7,165.5],[-21.1,164.8],[-20.4,164.2],[-20.1,164.0],[-20.1,164.5],[-20.5,165.0],[-20.8,165.5],[-21.1,165.8],[-21.7,166.6]],[[-17.3,178.4],[-17.6,178.7],[-18.2,178.6],[-18.3,177.9],[-18.2,177.4],[-17.7,177.3],[-17.4,177.7],[-17.5,178.1]],[[-16.8,179.4],[-17.0,178.7],[-16.6,178.6],[-16.4,179.1],[-16.4,179.4],[-16.1,180],[-16.6,180]],[[-14.9,167.1],[-15.7,167.3],[-15.6,167.0],[-15.7,166.8],[-15.4,166.6],[-14.6,166.6]],[[-13.6,50.1],[-14.8,50.2],[-15.2,50.5],[-15.7,50.4],[-16.0,50.2],[-15.4,49.9],[-15.7,49.7],[-16.5,49.9],[-16.9,49.8],[-17.1,49.5],[-18.0,49.4],[-19.1,49.0],[-20.5,48.5],[-22.4,47.9],[-23.8,47.5],[-24.9,47.1],[-25.2,46.3],[-25.6,45.4],[-25.3,44.8],[-25.0,44.0],[-24.5,43.8],[-23.6,43.7],[-22.8,43.3],[-22.1,43.3],[-21.3,43.4],[-21.2,43.9],[-20.8,43.9],[-20.1,44.4],[-19.4,44.5],[-19.0,44.2],[-18.3,44.0],[-17.4,44.0],[-16.9,44.3],[-16.2,44.4],[-16.2,44.9],[-16.0,45.5],[-15.8,45.9],[-15.8,46.3],[-15.2,46.9],[-14.6,47.7],[-14.1,48.0],[-13.7,47.9],[-13.8,48.3],[-13.1,48.8],[-12.5,48.9],[-12.0,49.2],[-12.5,49.5],[-12.9,49.8]],[[-13.8,143.6],[-14.5,143.9],[-14.2,144.6],[-14.6,144.9],[-15.0,145.4],[-15.4,145.3],[-16.3,145.5],[-16.8,145.6],[-16.9,145.9],[-17.8,146.2],[-18.3,146.1],[-19.0,146.4],[-19.5,147.5],[-20.0,148.2],[-20.4,148.8],[-20.6,148.7],[-21.3,149.3],[-22.3,149.7],[-22.1,150.1],[-22.6,150.5],[-22.4,150.7],[-23.5,150.9],[-24.1,151.6],[-24.5,152.1],[-25.3,152.9],[-26.1,153.1],[-26.6,153.2],[-27.3,153.1],[-28.1,153.6],[-29.0,153.5],[-29.5,153.3],[-30.4,153.1],[-30.9,153.1],[-31.6,152.9],[-32.6,152.5],[-33.0,151.7],[-33.8,151.3],[-34.3,151.0],[-35.2,150.7],[-35.7,150.3],[-36.4,150.1],[-37.1,149.9],[-37.4,150.0],[-37.8,149.4],[-37.8,148.3],[-38.2,147.4],[-38.6,146.9],[-39.0,146.3],[-38.6,145.5],[-38.4,144.9],[-37.9,145.0],[-38.1,144.5],[-38.8,143.6],[-38.5,142.7],[-38.4,142.2],[-38.3,141.6],[-38.0,140.6],[-37.4,140.0],[-36.6,139.8],[-36.1,139.6],[-35.7,139.1],[-35.6,138.1],[-35.1,138.4],[-34.4,138.2],[-35.1,137.7],[-35.3,136.8],[-34.7,137.4],[-34.1,137.5],[-33.6,137.9],[-32.9,137.8],[-33.8,137.0],[-34.1,136.4],[-34.9,136.0],[-34.5,135.2],[-33.9,135.2],[-33.2,134.6],[-32.8,134.1],[-32.6,134.3],[-32.0,133.0],[-32.0,132.3],[-31.5,131.3],[-31.6,129.5],[-31.9,128.2],[-32.3,127.1],[-32.2,126.1],[-32.7,125.1],[-33.0,124.2],[-33.5,124.0],[-33.9,123.7],[-33.9,122.8],[-34.0,122.2],[-33.8,121.3],[-33.9,120.6],[-34.0,119.9],[-34.5,119.3],[-34.5,119.0],[-34.7,118.5],[-35.1,118.0],[-35.0,117.3],[-35.0,116.6],[-34.4,115.6],[-34.2,115.0],[-33.6,115.0],[-33.5,115.5],[-33.3,115.7],[-32.9,115.7],[-32.2,115.8],[-31.6,115.7],[-30.6,115.2],[-30.0,115.0],[-29.5,115.0],[-28.8,114.6],[-28.5,114.6],[-28.1,114.2],[-27.3,114.0],[-26.5,113.5],[-26.1,113.3],[-26.5,113.8],[-25.6,113.4],[-25.9,113.9],[-26.3,114.2],[-25.8,114.2],[-25.0,113.7],[-24.7,113.6],[-24.4,113.4],[-23.8,113.5],[-23.6,113.7],[-23.1,113.8],[-22.5,113.7],[-21.8,114.1],[-22.5,114.2],[-21.8,114.6],[-21.5,115.5],[-21.1,115.9],[-20.7,116.7],[-20.6,117.2],[-20.7,117.4],[-20.4,118.2],[-20.3,118.8],[-20.0,119.0],[-20.0,119.3],[-20.0,119.8],[-19.7,120.9],[-19.2,121.4],[-18.7,121.7],[-18.2,122.2],[-17.8,122.3],[-17.3,122.3],[-16.4,123.0],[-17.3,123.4],[-17.1,123.9],[-16.6,123.5],[-16.1,123.8],[-16.3,124.3],[-15.6,124.4],[-15.1,124.9],[-14.7,125.2],[-14.5,125.7],[-14.2,125.7],[-14.3,126.1],[-14.1,126.1],[-14.0,126.6],[-13.8,127.1],[-14.3,127.8],[-14.9,128.4],[-14.9,129.0],[-15.0,129.6],[-14.4,129.4],[-13.6,129.9],[-13.4,130.3],[-13.1,130.2],[-12.5,130.6],[-12.2,131.2],[-12.3,131.7],[-12.1,132.6],[-11.6,132.6],[-11.3,131.8],[-11.1,132.4],[-11.4,133.0],[-11.8,133.6],[-12.0,134.4],[-11.9,134.7],[-12.2,135.3],[-12.0,135.9],[-12.0,136.3],[-11.9,136.5],[-12.4,137.0],[-12.9,136.7],[-13.3,136.3],[-13.3,136.0],[-13.7,136.1],[-14.2,135.8],[-14.7,135.4],[-15.0,135.5],[-15.6,136.3],[-15.9,137.1],[-16.2,137.6],[-16.8,138.3],[-16.8,138.6],[-17.1,139.1],[-17.4,139.3],[-17.7,140.2],[-17.4,140.9],[-16.8,141.1],[-16.4,141.3],[-15.8,141.4],[-15.0,141.7],[-14.6,141.6],[-14.3,141.6],[-13.7,141.5],[-12.9,141.7],[-12.7,141.8],[-12.4,141.7],[-11.9,141.9],[-11.3,142.1],[-11.0,142.1],[-10.7,142.5],[-11.2,142.8],[-11.8,142.9],[-11.9,143.1],[-12.3,143.2],[-12.8,143.5],[-13.4,143.6]],[[-10.5,162.1],[-10.8,162.4],[-10.8,161.7],[-10.2,161.3],[-10.4,161.9]],[[-10.2,120.7],[-10.3,120.3],[-9.6,119.0],[-9.4,119.9],[-9.7,120.4],[-10.0,120.8]],[[-9.9,160.9],[-9.9,160.5],[-9.8,159.8],[-9.6,159.6],[-9.2,159.7],[-9.4,160.4],[-9.6,160.7]],[[-9.6,161.7],[-9.8,161.5],[-8.9,160.8],[-8.3,160.6],[-8.3,160.9],[-9.1,161.3]],[[-10.1,124.4],[-10.4,123.6],[-10.2,123.5],[-9.9,123.6],[-9.3,124.0],[-8.9,125.0],[-8.7,125.1],[-8.4,125.9],[-8.4,126.6],[-8.3,127.0],[-8.4,127.3],[-8.7,127.0],[-9.1,125.9],[-9.4,125.1]],[[-8.1,117.9],[-8.4,118.3],[-8.3,118.9],[-8.7,119.1],[-8.9,118.0],[-9.0,117.3],[-9.0,116.7],[-8.5,117.1],[-8.4,117.6]],[[-8.1,122.9],[-8.6,122.8],[-8.9,121.3],[-8.8,119.9],[-8.4,119.9],[-8.2,120.7],[-8.5,121.3],[-8.5,122.0]],[[-8.3,159.9],[-8.5,159.9],[-8.1,159.1],[-7.8,158.6],[-7.4,158.2],[-7.3,158.4],[-7.6,158.8],[-8.0,159.6]],[[-7.3,157.5],[-7.4,157.3],[-7.2,156.9],[-6.8,156.5],[-6.6,156.5],[-7.0,157.1]],[[-6.8,108.6],[-6.9,110.5],[-6.5,110.8],[-6.9,112.6],[-7.6,113.0],[-7.8,114.5],[-8.4,115.7],[-8.8,114.6],[-8.3,113.5],[-8.4,112.6],[-8.3,111.5],[-8.1,110.6],[-7.7,109.4],[-7.6,108.7],[-7.8,108.3],[-7.4,106.5],[-6.9,106.3],[-6.9,105.4],[-5.9,106.1],[-6.0,107.3],[-6.3,108.1],[-6.4,108.5]],[[-6.2,134.7],[-6.9,134.2],[-6.1,134.1],[-5.8,134.3],[-5.4,134.5],[-5.7,134.7]],[[-6.8,155.9],[-6.9,155.6],[-6.5,155.2],[-5.9,154.7],[-5.1,154.5],[-5.0,154.7],[-5.3,154.8],[-5.6,155.1],[-6.2,155.5],[-6.5,156.0]],[[-5.5,152.0],[-5.6,151.5],[-5.8,151.3],[-6.1,150.8],[-6.3,150.2],[-6.3,149.7],[-6.0,148.9],[-5.7,148.3],[-5.4,148.4],[-5.6,149.3],[-5.5,149.8],[-5.0,150.0],[-5.0,150.1],[-5.5,150.2],[-5.5,150.8],[-5.1,151.1],[-4.8,151.6],[-4.2,151.5],[-4.1,152.1],[-4.3,152.3],[-4.9,152.3]],[[-3.5,127.2],[-3.8,126.9],[-3.6,126.2],[-3.2,126.0],[-3.1,127.0]],[[-3.1,130.5],[-3.9,130.8],[-3.4,130.0],[-3.4,129.2],[-3.4,128.6],[-3.4,127.9],[-2.8,128.1],[-2.8,129.4]],[[-4.5,153.1],[-4.8,152.8],[-4.2,152.6],[-3.8,152.4],[-3.5,152.0],[-3.0,151.4],[-2.7,150.7],[-2.5,150.9],[-2.8,151.5],[-3.0,151.8],[-3.2,152.2],[-3.7,152.6],[-4.0,153.0]],[[-1.2,134.1],[-2.8,134.4],[-3.4,135.5],[-2.3,136.3],[-1.7,137.4],[-1.7,138.3],[-2.1,139.2],[-2.4,139.9],[-2.6,141.0],[-3.3,142.7],[-3.9,144.6],[-4.4,145.3],[-4.9,145.8],[-5.5,146.0],[-6.1,147.6],[-6.6,147.9],[-6.7,147.0],[-7.4,147.2],[-8.0,148.1],[-9.1,148.7],[-9.1,149.3],[-9.5,149.3],[-9.7,150.0],[-9.9,149.7],[-10.3,150.8],[-10.6,150.7],[-10.7,150.0],[-10.4,149.8],[-10.3,148.9],[-10.1,147.9],[-9.5,147.1],[-8.9,146.6],[-8.1,146.0],[-7.6,144.7],[-7.9,143.9],[-8.2,143.3],[-9.0,143.4],[-9.3,142.6],[-9.2,142.1],[-9.1,141.0],[-8.3,140.1],[-8.1,139.1],[-8.4,138.9],[-8.4,137.6],[-7.6,138.0],[-7.3,138.7],[-6.2,138.4],[-5.4,137.9],[-4.5,136.0],[-4.5,135.2],[-3.5,133.7],[-4.0,133.4],[-4.1,133.0],[-3.7,132.8],[-3.3,132.8],[-2.8,132.0],[-2.5,133.1],[-2.5,133.8],[-2.2,133.7],[-2.2,132.2],[-1.6,131.8],[-1.4,130.9],[-0.9,130.5],[-0.7,131.9],[-0.4,132.4],[-0.8,134.0]],[[1.4,125.2],[0.4,124.4],[0.2,123.7],[0.4,122.7],[0.4,121.1],[0.2,120.2],[-0.5,120.0],[-1.4,120.9],[-1.0,121.5],[-0.6,123.3],[-1.1,123.3],[-0.9,122.8],[-1.5,122.4],[-1.9,121.5],[-3.2,122.5],[-3.5,122.3],[-4.7,123.2],[-5.3,123.2],[-5.6,122.6],[-5.3,122.2],[-4.5,122.7],[-4.9,121.7],[-4.6,121.5],[-4.2,121.6],[-3.6,120.9],[-2.6,121.0],[-2.9,120.3],[-4.1,120.4],[-5.5,120.4],[-5.7,119.8],[-5.4,119.4],[-4.5,119.7],[-3.5,119.5],[-3.5,119.1],[-2.8,118.8],[-2.1,119.2],[-1.4,119.3],[0.2,119.8],[0.6,120.0],[1.3,120.9],[1.0,121.7],[0.9,122.9],[0.9,124.1],[1.6,125.1]],[[1.1,128.7],[0.3,128.6],[0.4,128.1],[-0.3,128.0],[-0.8,128.4],[-0.9,128.1],[-0.3,127.7],[1.0,127.4],[1.8,127.6],[2.2,127.9],[1.6,128.0],[1.5,128.6]],[[-5.9,105.8],[-5.9,104.7],[-5.0,103.9],[-4.2,102.6],[-3.6,102.2],[-2.8,101.4],[-2.1,100.9],[-0.7,100.1],[0.2,99.3],[1.0,99.0],[1.8,98.6],[2.5,97.7],[3.3,97.2],[3.9,96.4],[5.0,95.4],[5.5,95.3],[5.4,95.9],[5.2,97.5],[4.3,98.4],[3.6,99.1],[3.2,99.7],[2.1,100.6],[2.1,101.7],[1.4,102.5],[0.6,103.1],[0.1,103.8],[-0.7,103.4],[-1.1,104.0],[-1.1,104.4],[-1.8,104.5],[-2.3,104.9],[-2.4,105.6],[-3.1,106.1],[-4.3,105.9]],[[1.8,117.9],[0.9,119.0],[0.8,117.8],[0.1,117.5],[-0.8,117.5],[-1.5,116.6],[-2.5,116.5],[-4.0,116.1],[-3.7,116.0],[-4.1,114.9],[-3.5,114.5],[-3.4,113.8],[-3.1,113.3],[-3.5,112.1],[-3.0,111.7],[-3.0,111.0],[-2.9,110.2],[-1.6,110.1],[-1.3,109.6],[-0.5,109.1],[0.4,109.0],[1.3,109.1],[2.0,109.7],[1.7,110.4],[1.9,111.2],[2.7,111.4],[2.9,111.8],[3.1,113.0],[3.9,113.7],[4.5,114.2],[4.9,114.6],[5.4,115.5],[6.1,116.2],[6.9,116.7],[6.9,117.1],[6.4,117.6],[6.0,117.7],[5.7,118.3],[5.4,119.2],[5.0,119.1],[5.0,118.4],[4.5,118.6],[4.1,117.9],[3.2,117.3],[2.3,118.0]],[[8.4,126.4],[7.8,126.5],[7.2,126.5],[6.3,126.2],[7.3,125.8],[6.8,125.4],[6.0,125.7],[5.6,125.4],[6.2,124.2],[6.9,123.9],[7.4,124.2],[7.8,123.6],[7.4,123.3],[7.5,122.8],[6.9,122.1],[7.2,121.9],[8.0,122.3],[8.3,122.9],[8.7,123.5],[8.2,123.8],[8.5,124.6],[9.0,124.8],[9.0,125.5],[9.8,125.4],[9.3,126.2],[8.8,126.3]],[[6.2,81.2],[6.0,80.3],[6.8,79.9],[8.2,79.7],[9.8,80.1],[9.3,80.8],[8.6,81.3],[7.5,81.8],[6.5,81.6]],[[10.1,-60.9],[10,-61.8],[10.1,-62.0],[10.4,-61.7],[10.8,-61.7],[10.9,-61.1],[10.9,-60.9]],[[10.3,124.0],[10.0,123.6],[9.3,123.3],[9.0,123.0],[9.7,122.4],[10.0,122.6],[10.3,122.8],[10.9,122.9],[10.9,123.5],[10.3,123.3],[11.2,124.1]],[[9.3,118.5],[8.4,117.2],[9.1,117.7],[9.7,118.4],[10.4,119.0],[11.4,119.5],[10.6,119.7],[10.0,119.0]],[[11.9,121.9],[11.6,122.5],[11.6,123.1],[11.2,123.1],[10.7,122.6],[10.4,122.0],[10.9,122.0],[11.4,122.0]],[[12.2,125.5],[11.0,125.8],[11.3,125.0],[11.0,125.0],[10.4,125.3],[10.1,124.8],[10.8,124.8],[10.9,124.5],[11.5,124.3],[11.4,124.9],[11.8,124.9],[12.6,124.3],[12.5,125.2]],[[13.1,121.5],[12.2,121.3],[12.7,120.8],[13.5,120.3],[13.4,121.2]],[[18.5,121.3],[18.2,121.9],[18.5,122.2],[18.2,122.3],[17.8,122.2],[17.1,122.5],[16.3,122.3],[15.9,121.7],[15.1,121.5],[14.3,121.7],[14.2,122.3],[14.3,122.7],[13.8,124.0],[13.2,123.9],[13.0,124.2],[12.5,124.1],[13.0,123.3],[13.6,122.9],[13.2,122.7],[13.8,122.0],[13.6,121.1],[13.9,120.6],[14.3,120.7],[14.5,121.0],[14.8,120.7],[14.4,120.6],[15.0,120.1],[15.4,119.9],[16.4,119.9],[16.0,120.3],[17.6,120.4],[18.5,120.7]],[[18.2,-65.6],[18.0,-65.8],[18.0,-66.6],[17.9,-67.2],[18.4,-67.2],[18.5,-67.1],[18.5,-66.3],[18.4,-65.8]],[[17.9,-76.9],[17.7,-77.2],[17.9,-77.8],[18.2,-78.3],[18.5,-78.2],[18.5,-77.8],[18.5,-77.6],[18.4,-76.9],[18.2,-76.4],[17.9,-76.2]],[[19.9,-72.6],[19.7,-71.7],[19.9,-71.6],[19.9,-70.8],[19.6,-70.2],[19.6,-70.0],[19.3,-69.8],[19.3,-69.2],[19.0,-69.3],[19.0,-68.8],[18.6,-68.3],[18.2,-68.7],[18.4,-69.2],[18.4,-69.6],[18.4,-70.0],[18.2,-70.1],[18.2,-70.5],[18.4,-70.7],[18.3,-71.0],[17.6,-71.4],[17.8,-71.7],[18.0,-71.7],[18.2,-72.4],[18.1,-72.8],[18.2,-73.5],[18.0,-73.9],[18.3,-74.5],[18.7,-74.4],[18.5,-73.4],[18.4,-72.7],[18.7,-72.3],[19.1,-72.8],[19.5,-72.8],[19.6,-73.4],[19.9,-73.2]],[[18.7,110.3],[18.2,109.5],[18.5,108.7],[19.4,108.6],[19.8,109.1],[20.1,110.2],[20.1,110.8],[19.7,111.0],[19.3,110.6]],[[19.1,-155.5],[18.9,-155.7],[19.1,-155.9],[19.3,-155.9],[19.7,-156.1],[19.8,-156.0],[20.0,-155.9],[20.2,-155.9],[20.3,-155.9],[20.2,-155.8],[20.1,-155.4],[20.0,-155.2],[19.9,-155.1],[19.5,-154.8],[19.5,-154.8],[19.2,-155.2]],[[20.6,-156.1],[20.6,-156.4],[20.8,-156.6],[20.9,-156.7],[20.9,-156.7],[21.0,-156.6],[20.9,-156.3],[20.8,-156.0]],[[21.3,-157.7],[21.3,-157.7],[21.3,-157.8],[21.3,-158.1],[21.5,-158.3],[21.6,-158.3],[21.7,-158.0],[21.7,-157.9]],[[22.0,-159.3],[21.9,-159.5],[22.1,-159.8],[22.1,-159.7],[22.2,-159.6],[22.2,-159.4]],[[22.8,-79.7],[22.4,-79.3],[22.5,-78.3],[22.3,-78.0],[21.7,-77.1],[21.2,-76.5],[21.2,-76.2],[21.0,-75.6],[20.7,-75.7],[20.7,-74.9],[20.3,-74.2],[20.1,-74.3],[19.9,-75.0],[19.9,-75.6],[20.0,-76.3],[19.9,-77.8],[20.4,-77.1],[20.7,-77.5],[20.7,-78.1],[21.0,-78.5],[21.6,-78.7],[21.6,-79.3],[21.8,-80.2],[22.0,-80.5],[22.2,-81.8],[22.4,-82.2],[22.6,-81.8],[22.7,-82.8],[22.2,-83.5],[22.2,-83.9],[21.9,-84.1],[21.8,-84.5],[21.9,-85.0],[22.2,-84.4],[22.6,-84.2],[22.8,-83.8],[23.0,-83.3],[23.1,-82.5],[23.2,-82.3],[23.1,-81.4],[23.1,-80.6]],[[23.8,-77.5],[23.7,-77.8],[24.3,-78.0],[24.6,-78.4],[25.2,-78.2],[25.2,-77.9],[24.3,-77.5]],[[22.8,121.2],[22.0,120.7],[22.8,120.2],[23.6,120.1],[24.5,120.7],[25.3,121.5],[25.0,122.0],[24.4,121.8]],[[26.6,-77.8],[26.4,-78.9],[26.8,-79.0],[26.9,-78.5],[26.8,-77.8]],[[26.6,-77],[25.9,-77.2],[26.0,-77.4],[26.5,-77.3],[26.9,-77.8],[27.0,-77.8]],[[34.1,134.6],[33.8,134.8],[33.2,134.2],[33.5,133.8],[33.3,133.3],[32.7,133.0],[33.0,132.4],[33.5,132.4],[34.1,132.9],[33.9,133.5],[34.4,133.9]],[[35.7,34.6],[35.2,33.9],[35.1,34.0],[35.0,34.0],[34.6,33.0],[34.7,32.5],[35.1,32.3],[35.1,32.7],[35.1,32.8],[35.4,32.9],[35.4,33.7]],[[35.7,23.7],[35.4,24.2],[35.4,25.0],[35.4,25.8],[35.2,25.7],[35.3,26.3],[35.0,26.2],[34.9,24.7],[35.1,24.7],[35.3,23.5]],[[38.2,15.5],[37.4,15.2],[37.1,15.3],[36.6,15.1],[37.0,14.3],[37.1,13.8],[37.6,12.4],[38.1,12.6],[38.0,13.7],[38.1,14.8]],[[41.2,9.2],[40.5,9.8],[39.2,9.7],[39.2,9.2],[38.9,8.8],[39.2,8.4],[40.4,8.4],[41.0,8.2],[40.9,8.7]],[[37.1,141.0],[36.3,140.6],[35.8,140.8],[35.1,140.3],[34.7,139.0],[34.6,137.2],[33.5,135.8],[33.8,135.1],[34.6,135.1],[34.4,133.3],[33.9,132.2],[33.9,131.0],[33.1,132.0],[31.5,131.3],[31.0,130.7],[31.4,130.2],[32.3,130.4],[32.6,129.8],[33.3,129.4],[33.6,130.4],[34.2,130.9],[34.7,131.9],[35.4,132.6],[35.7,134.6],[35.5,135.7],[37.3,136.7],[36.8,137.4],[37.8,138.9],[38.2,139.4],[39.4,140.1],[40.6,139.9],[41.2,140.3],[41.4,141.4],[40.0,141.9],[39.2,141.9],[38.2,141.0]],[[42.2,9.6],[41.4,9.2],[41.6,8.8],[42.3,8.5],[42.6,8.7],[43.0,9.4]],[[44.2,143.9],[44.0,144.6],[44.4,145.3],[43.3,145.5],[43.0,144.1],[42.0,143.2],[42.7,141.6],[41.6,141.1],[41.6,140.0],[42.6,139.8],[43.3,140.3],[43.4,141.4],[44.8,141.7],[45.6,142.0],[44.5,143.1]],[[46.6,-63.7],[46.4,-62.9],[46.4,-62.0],[46.0,-62.5],[46.0,-62.9],[46.4,-64.1],[46.7,-64.4],[47.0,-64.0]],[[49.1,-61.8],[49.1,-62.3],[49.4,-63.6],[49.9,-64.5],[50.0,-64.2],[49.7,-62.9],[49.3,-61.8]],[[48.5,-123.5],[48.4,-124.0],[48.8,-125.7],[49.2,-126.0],[49.5,-126.9],[49.8,-127.0],[50.0,-128.1],[50.5,-128.4],[50.8,-128.4],[50.6,-127.3],[50.4,-126.7],[50.3,-125.8],[50.0,-125.4],[49.5,-124.9],[49.1,-123.9]],[[50.7,-56.1],[49.8,-56.8],[50.2,-56.1],[49.9,-55.5],[49.6,-55.8],[49.3,-54.9],[49.6,-54.5],[49.2,-53.5],[48.5,-53.8],[48.7,-53.1],[48.2,-53.0],[47.5,-52.6],[46.7,-53.1],[46.6,-53.5],[46.8,-54.2],[47.6,-54.0],[47.8,-54.2],[46.9,-55.4],[46.9,-56.0],[47.4,-55.3],[47.6,-56.3],[47.6,-57.3],[47.6,-59.3],[47.9,-59.4],[48.3,-58.8],[48.5,-59.2],[49.1,-58.4],[50.7,-57.4],[51.3,-56.7],[51.6,-55.9],[51.6,-55.4],[51.3,-55.6]],[[54.0,-132.7],[54.0,-132.7],[54.0,-132.7],[54.0,-132.7],[54.1,-131.7],[53.0,-132.0],[52.2,-131.2],[52.2,-131.6],[52.6,-132.2],[53.1,-132.5],[53.4,-133.1],[53.9,-133.2],[54.2,-133.2]],[[50.7,143.6],[49.0,144.7],[49.3,143.2],[47.9,142.6],[46.8,143.5],[46.1,143.5],[46.7,142.7],[46.0,142.1],[46.8,141.9],[47.8,142.0],[48.9,141.9],[49.6,142.1],[51.0,142.2],[51.9,141.6],[53.3,141.7],[53.8,142.6],[54.2,142.2],[54.4,142.7],[53.7,142.9],[52.7,143.3],[51.8,143.2]],[[52.3,-6.8],[51.7,-8.6],[51.8,-10.0],[52.9,-9.2],[53.9,-9.7],[54.7,-8.3],[55.1,-7.6],[55.2,-6.7],[54.6,-5.7],[53.9,-6.2],[53.2,-6.0]],[[55.6,12.7],[54.8,12.1],[55.4,11.0],[55.8,10.9],[56.1,12.4]],[[57.1,-153.0],[56.7,-154.0],[57.0,-154.5],[57.5,-154.7],[57.8,-153.8],[58.0,-153.2],[57.9,-152.6],[57.6,-152.1]],[[58.6,-3.0],[57.6,-4.1],[57.7,-3.1],[57.7,-2.0],[56.9,-2.2],[56.0,-3.1],[55.9,-2.1],[54.6,-1.1],[54.5,-0.4],[53.3,0.2],[52.9,0.5],[52.7,1.7],[52.1,1.6],[51.8,1.1],[51.3,1.4],[50.8,0.6],[50.8,-0.8],[50.5,-2.5],[50.7,-3.0],[50.2,-3.6],[50.3,-4.5],[50.0,-5.2],[50.2,-5.8],[51.2,-4.3],[51.4,-3.4],[51.6,-5.0],[52.0,-5.3],[52.3,-4.2],[52.8,-4.8],[53.5,-4.6],[53.4,-3.1],[54.0,-2.9],[54.6,-3.6],[54.8,-4.8],[55.1,-5.1],[55.5,-4.7],[55.8,-5.0],[55.3,-5.6],[56.3,-5.6],[56.8,-6.1],[57.8,-5.8],[58.6,-5.0],[58.6,-4.2]],[[59.9,-165.6],[59.8,-166.2],[59.9,-166.8],[60.2,-167.5],[60.4,-166.5],[60.3,-165.7]],[[62.2,-79.3],[61.6,-79.7],[61.7,-80.1],[62.0,-80.4],[62.1,-80.3],[62.4,-79.9],[62.4,-79.5]],[[62.7,-81.9],[62.2,-83.1],[62.2,-83.8],[62.5,-84.0],[62.9,-83.3],[62.9,-81.9]],[[63.8,-171.7],[63.6,-171.1],[63.7,-170.5],[63.4,-169.7],[63.3,-168.7],[63.2,-168.8],[63.0,-169.5],[63.2,-170.3],[63.4,-170.7],[63.3,-171.6],[63.4,-171.8]],[[65.7,-85.2],[65.2,-85.0],[65.4,-84.5],[65.1,-83.9],[64.8,-82.8],[64.5,-81.6],[64.0,-81.6],[64.1,-80.8],[63.7,-80.1],[63.4,-81.0],[63.7,-82.5],[64.1,-83.1],[63.6,-84.1],[63.1,-85.5],[63.6,-85.9],[63.5,-87.2],[64.0,-86.4],[64.8,-86.2],[65.7,-85.9]],[[66.5,-14.5],[65.8,-14.7],[65.1,-13.6],[64.4,-14.9],[63.7,-17.8],[63.5,-18.7],[63.6,-20.0],[64.0,-22.8],[64.4,-21.8],[64.9,-24.0],[65.1,-22.2],[65.4,-22.2],[65.6,-24.3],[66.3,-23.7],[66.4,-22.1],[65.7,-20.6],[66.3,-19.1],[66.0,-17.8],[66.5,-16.2]],[[67.1,-75.9],[67.1,-77.0],[67.6,-77.2],[68.1,-76.8],[68.3,-75.9],[68.0,-75.1],[67.6,-75.1],[67.4,-75.2]],[[66.6,-175.0],[66.3,-174.3],[67.1,-174.6],[66.9,-171.9],[66.0,-169.9],[65.5,-170.9],[65.4,-172.5],[64.5,-172.6],[64.3,-173.0],[64.3,-173.9],[64.6,-174.7],[64.9,-176.0],[65.4,-176.2],[65.5,-177.2],[65.4,-178.4],[65.7,-178.9],[66.1,-178.7],[65.9,-179.9],[65.4,-179.4],[65.0,-180],[69.0,-180],[68.2,-177.6],[67.2,-174.9]],[[69.1,-95.6],[68.8,-96.3],[69.1,-97.6],[69.0,-98.4],[69.4,-99.8],[69.7,-98.9],[70.1,-98.2],[69.9,-97.2],[69.7,-96.6],[69.5,-96.3]],[[70.9,-178.7],[70.8,-180],[71.5,-180],[71.6,-179.9],[71.6,-179.0],[71.3,-177.6],[71.1,-177.7]],[[69.5,-90.5],[68.5,-90.6],[69.3,-89.2],[68.6,-88.0],[67.9,-88.3],[67.2,-87.4],[67.9,-86.3],[68.8,-85.6],[69.9,-85.5],[69.8,-84.1],[69.7,-82.6],[69.2,-81.3],[68.7,-81.2],[68.1,-82.0],[67.6,-81.3],[67.1,-81.4],[66.4,-83.3],[66.3,-84.7],[66.6,-85.8],[66.1,-86.1],[65.2,-87.0],[64.8,-87.3],[64.1,-88.5],[64.0,-89.9],[63.6,-90.7],[63.0,-90.8],[62.8,-91.9],[62.0,-93.2],[60.9,-94.2],[60.1,-94.6],[58.9,-94.7],[58.8,-93.2],[57.8,-92.8],[57.1,-92.3],[57.3,-90.9],[56.9,-89.0],[56.5,-88.0],[56.0,-87.3],[55.7,-86.1],[55.3,-85.0],[55.2,-83.4],[55.1,-82.3],[54.3,-82.4],[53.3,-82.1],[52.2,-81.4],[51.2,-79.9],[51.5,-79.1],[52.6,-78.6],[54.1,-79.1],[54.7,-79.8],[55.1,-78.2],[55.8,-77.1],[56.5,-76.5],[57.2,-76.6],[58.1,-77.3],[58.8,-78.5],[59.9,-77.3],[60.8,-77.8],[62.3,-78.1],[62.6,-77.4],[62.3,-75.7],[62.2,-74.7],[62.4,-73.8],[62.1,-72.9],[61.5,-71.7],[61.1,-71.4],[61.1,-69.6],[60.2,-69.6],[59.0,-69.3],[58.8,-68.4],[58.2,-67.6],[58.8,-66.2],[59.9,-65.2],[60.3,-64.6],[59.4,-63.8],[58.2,-62.5],[57.0,-61.4],[56.3,-61.8],[55.8,-60.5],[55.2,-59.6],[54.9,-58.0],[54.6,-57.3],[53.8,-56.9],[53.6,-56.2],[53.3,-55.8],[52.1,-55.7],[51.8,-56.4],[51.4,-57.1],[51.1,-58.8],[50.2,-60.0],[50.1,-61.7],[50.3,-63.9],[50.3,-65.4],[50.2,-66.4],[49.5,-67.2],[49.1,-68.5],[47.7,-70.0],[46.8,-71.1],[47.0,-70.3],[48.3,-68.7],[49.1,-66.6],[49.2,-65.1],[48.7,-64.2],[48.1,-65.1],[47.0,-64.8],[46.2,-64.5],[45.7,-63.2],[45.9,-61.5],[47.0,-60.5],[46.3,-60.4],[45.9,-59.8],[45.3,-61.0],[44.7,-63.3],[44.3,-64.2],[43.5,-65.4],[43.6,-66.1],[44.5,-66.2],[45.3,-64.4],[45.3,-66.0],[45.1,-67.1],[44.8,-67.0],[44.3,-68.0],[44.0,-69.1],[43.7,-70.1],[43.0,-70.7],[42.9,-70.8],[42.3,-70.8],[41.8,-70.5],[41.8,-70.1],[42.1,-70.2],[41.9,-69.9],[41.6,-70.0],[41.5,-70.6],[41.5,-71.1],[41.3,-71.9],[41.3,-72.3],[41.2,-72.9],[40.9,-73.7],[41.1,-72.2],[40.9,-71.9],[40.6,-73.3],[40.6,-74.0],[40.8,-74.0],[40.5,-74.3],[40.4,-74.0],[39.7,-74.2],[38.9,-74.9],[39.2,-75.0],[39.2,-75.2],[39.5,-75.5],[39.0,-75.3],[38.8,-75.1],[38.4,-75.1],[38.0,-75.4],[37.2,-75.9],[37.3,-76.0],[37.9,-75.7],[38.3,-76.2],[39.2,-76.3],[38.7,-76.5],[38.1,-76.3],[38.2,-77.0],[37.9,-76.3],[37.0,-76.3],[36.9,-76.0],[36.6,-75.9],[35.6,-75.7],[34.8,-76.4],[34.5,-77.4],[33.9,-78.1],[33.9,-78.6],[33.5,-79.1],[33.2,-79.2],[32.5,-80.3],[32.0,-80.9],[31.4,-81.3],[30.7,-81.5],[30.0,-81.3],[29.2,-81.0],[28.5,-80.5],[28.0,-80.5],[26.9,-80.1],[26.2,-80.1],[25.8,-80.1],[25.2,-80.4],[25.1,-80.7],[25.2,-81.2],[25.6,-81.3],[25.9,-81.7],[26.7,-82.2],[27.5,-82.7],[27.9,-82.9],[28.6,-82.7],[29.1,-82.9],[29.9,-83.7],[30.1,-84.1],[29.6,-85.1],[29.7,-85.3],[30.2,-85.8],[30.4,-86.4],[30.3,-87.5],[30.4,-88.4],[30.3,-89.2],[30.2,-89.6],[29.9,-89.4],[29.5,-89.4],[29.3,-89.2],[29.2,-89.4],[29.3,-89.8],[29.1,-90.2],[29.1,-90.9],[29.7,-91.6],[29.6,-92.5],[29.8,-93.2],[29.7,-93.8],[29.5,-94.7],[28.7,-95.6],[28.3,-96.6],[27.8,-97.1],[27.4,-97.4],[26.7,-97.4],[26.2,-97.3],[25.9,-97.1],[25.9,-97.1],[25.9,-97.1],[25.0,-97.5],[24.3,-97.7],[22.9,-97.8],[22.4,-97.9],[21.9,-97.7],[21.4,-97.4],[20.6,-97.2],[19.9,-96.5],[19.3,-96.3],[18.8,-95.9],[18.6,-94.8],[18.1,-94.4],[18.4,-93.5],[18.5,-92.8],[18.7,-92.0],[18.9,-91.4],[19.3,-90.8],[19.9,-90.5],[20.7,-90.5],[21.0,-90.3],[21.3,-89.6],[21.5,-88.5],[21.5,-87.7],[21.5,-87.1],[21.3,-86.8],[20.8,-86.8],[20.3,-87.4],[19.6,-87.6],[19.5,-87.4],[19.0,-87.6],[18.3,-87.8],[18.5,-88.1],[18.5,-88.3],[18.4,-88.3],[18.3,-88.1],[18.1,-88.1],[17.6,-88.3],[17.5,-88.2],[17.1,-88.3],[17.0,-88.2],[16.5,-88.4],[16.3,-88.6],[16.2,-88.7],[15.9,-88.9],[15.7,-88.6],[15.9,-88.5],[15.7,-88.2],[15.7,-88.1],[15.9,-87.9],[15.9,-87.6],[15.8,-87.5],[15.8,-87.4],[15.8,-86.9],[15.8,-86.4],[15.9,-86.1],[16.0,-86.0],[16.0,-85.7],[15.9,-85.4],[15.9,-85.2],[16.0,-85.0],[15.9,-84.5],[15.8,-84.4],[15.6,-84.1],[15.4,-83.8],[15.3,-83.4],[15.0,-83.1],[14.9,-83.2],[14.7,-83.3],[14.3,-83.2],[14.0,-83.4],[13.6,-83.5],[13.1,-83.6],[12.9,-83.5],[12.4,-83.5],[12.3,-83.6],[11.9,-83.7],[11.6,-83.7],[11.4,-83.9],[11.1,-83.8],[10.9,-83.7],[10.4,-83.4],[10.0,-83.0],[9.6,-82.5],[9.2,-82.2],[9.0,-82.2],[9.0,-81.8],[9.0,-81.7],[8.8,-81.4],[8.9,-80.9],[9.1,-80.5],[9.3,-79.9],[9.6,-79.6],[9.6,-79.0],[9.5,-79.1],[9.4,-78.5],[9.2,-78.1],[8.9,-77.7],[8.7,-77.4],[8.6,-76.8],[9.3,-76.1],[9.4,-75.7],[9.8,-75.7],[10.6,-75.5],[11.1,-74.9],[11.1,-74.3],[11.3,-74.2],[11.2,-73.4],[11.7,-72.6],[12.0,-72.2],[12.4,-71.8],[12.4,-71.4],[12.1,-71.1],[11.8,-71.3],[11.5,-71.4],[11.4,-71.9],[11.0,-71.6],[10.4,-71.6],[9.9,-72.1],[9.1,-71.7],[9.1,-71.3],[9.9,-71.0],[10.2,-71.4],[11.0,-71.4],[11.4,-70.2],[11.8,-70.3],[12.2,-69.9],[11.5,-69.6],[11.4,-68.9],[10.9,-68.2],[10.6,-68.2],[10.5,-67.3],[10.6,-66.2],[10.2,-65.7],[10.1,-64.9],[10.4,-64.3],[10.6,-64.3],[10.7,-63.1],[10.7,-61.9],[10.4,-62.7],[9.9,-62.4],[9.9,-61.6],[9.4,-60.8],[8.6,-60.7],[8.6,-60.2],[8.4,-59.8],[8.0,-59.1],[7.3,-58.5],[6.8,-58.5],[6.8,-58.1],[6.3,-57.5],[6.0,-57.1],[5.8,-55.9],[6.0,-55.8],[6.0,-55.0],[5.8,-54.0],[5.6,-53.6],[5.4,-52.9],[4.6,-51.8],[4.2,-51.7],[4.2,-51.3],[3.7,-51.1],[1.9,-50.5],[1.7,-50.0],[1.0,-49.9],[0.2,-50.7],[-0.1,-50.4],[-0.2,-48.6],[-1.2,-48.6],[-0.6,-47.8],[-0.9,-46.6],[-1.6,-44.9],[-2.1,-44.4],[-2.7,-44.6],[-2.4,-43.4],[-2.9,-41.5],[-2.9,-40.0],[-3.7,-38.5],[-4.8,-37.2],[-5.1,-36.5],[-5.1,-35.6],[-5.5,-35.2],[-6.7,-34.9],[-7.3,-34.7],[-9.0,-35.1],[-9.6,-35.6],[-11.0,-37.0],[-12.2,-37.7],[-13.0,-38.4],[-13.1,-38.7],[-13.8,-39.0],[-15.7,-38.9],[-17.2,-39.2],[-17.9,-39.3],[-18.3,-39.6],[-19.6,-39.8],[-20.9,-40.8],[-21.9,-40.9],[-22.4,-41.8],[-23.0,-42.0],[-23.0,-43.1],[-23.4,-44.6],[-23.8,-45.4],[-24.1,-46.5],[-24.9,-47.6],[-25.9,-48.5],[-26.6,-48.6],[-27.2,-48.5],[-28.2,-48.7],[-28.7,-48.9],[-29.2,-49.6],[-31.0,-50.7],[-31.8,-51.6],[-32.2,-52.3],[-33.2,-52.7],[-33.8,-53.4],[-34.4,-53.8],[-35.0,-54.9],[-34.8,-55.7],[-34.9,-56.2],[-34.4,-57.1],[-34.5,-57.8],[-33.9,-58.4],[-34.4,-58.5],[-35.3,-57.2],[-36.0,-57.4],[-36.4,-56.7],[-36.9,-56.8],[-38.2,-57.7],[-38.7,-59.2],[-38.9,-61.2],[-38.8,-62.3],[-39.4,-62.1],[-40.2,-62.3],[-40.7,-62.1],[-41.0,-62.7],[-41.2,-63.8],[-40.8,-64.7],[-41.1,-65.1],[-42.1,-65.0],[-42.4,-64.3],[-42.0,-63.8],[-42.6,-63.5],[-42.9,-64.4],[-43.5,-65.2],[-44.5,-65.3],[-45.0,-65.6],[-45.0,-66.5],[-45.6,-67.3],[-46.3,-67.6],[-47.0,-66.6],[-47.2,-65.6],[-48.1,-66.0],[-48.7,-67.2],[-49.9,-67.8],[-50.3,-68.7],[-50.7,-69.1],[-51.8,-68.8],[-52.3,-68.2],[-52.3,-68.6],[-52.3,-69.5],[-52.5,-69.9],[-52.9,-70.8],[-53.8,-71.0],[-53.9,-71.4],[-53.5,-72.6],[-52.8,-73.7],[-52.3,-74.9],[-51.6,-75.3],[-51.0,-75.0],[-50.4,-75.5],[-48.7,-75.6],[-47.7,-75.2],[-46.9,-74.1],[-46.6,-75.6],[-45.8,-74.7],[-44.1,-74.4],[-44.5,-73.2],[-42.4,-72.7],[-42.1,-73.4],[-43.4,-73.7],[-43.2,-74.3],[-41.8,-74.0],[-39.9,-73.7],[-39.3,-73.2],[-38.3,-73.5],[-37.2,-73.6],[-37.1,-73.2],[-35.5,-72.6],[-33.9,-71.9],[-32.4,-71.4],[-30.9,-71.7],[-30.1,-71.4],[-28.9,-71.5],[-27.6,-70.9],[-25.7,-70.7],[-23.6,-70.4],[-21.4,-70.1],[-19.8,-70.2],[-18.3,-70.4],[-17.8,-71.4],[-17.4,-71.5],[-16.4,-73.4],[-15.3,-75.2],[-14.6,-76.0],[-13.8,-76.4],[-13.5,-76.3],[-12.2,-77.1],[-10.4,-78.1],[-8.4,-79.0],[-7.9,-79.4],[-7.2,-79.8],[-6.5,-80.5],[-6.1,-81.2],[-5.7,-80.9],[-4.7,-81.4],[-4.0,-81.1],[-3.4,-80.3],[-2.7,-79.8],[-2.2,-80.0],[-2.7,-80.4],[-2.2,-81.0],[-2.0,-80.8],[-1.1,-80.9],[-0.9,-80.6],[-0.3,-80.4],[0.4,-80.0],[0.8,-80.1],[1.0,-79.5],[1.4,-78.9],[1.7,-79.0],[1.8,-78.6],[2.3,-78.7],[2.6,-78.4],[2.7,-77.9],[3.3,-77.5],[3.8,-77.1],[4.1,-77.5],[4.7,-77.3],[5.6,-77.5],[5.8,-77.3],[6.7,-77.5],[7.2,-77.9],[7.5,-78.2],[8.1,-78.4],[8.3,-78.2],[8.4,-78.4],[8.7,-78.6],[9.0,-79.1],[8.9,-79.6],[8.6,-79.8],[8.3,-80.2],[8.3,-80.4],[8.1,-80.5],[7.5,-80.0],[7.4,-80.3],[7.3,-80.4],[7.2,-80.9],[7.8,-81.1],[7.6,-81.2],[7.7,-81.5],[8.1,-81.7],[8.2,-82.1],[8.3,-82.4],[8.3,-82.8],[8.1,-82.9],[8.2,-83.0],[8.4,-83.5],[8.7,-83.7],[8.8,-83.6],[9.1,-83.6],[9.3,-83.9],[9.5,-84.3],[9.6,-84.6],[9.9,-84.7],[10.1,-85.0],[9.8,-84.9],[9.6,-85.1],[9.8,-85.3],[9.9,-85.7],[10.1,-85.8],[10.4,-85.8],[10.8,-85.7],[10.9,-85.9],[11.1,-85.7],[11.4,-86.1],[11.8,-86.5],[12.1,-86.7],[12.5,-87.2],[12.9,-87.7],[13.1,-87.6],[12.9,-87.4],[13.0,-87.3],[13.3,-87.5],[13.4,-87.8],[13.1,-87.9],[13.2,-88.5],[13.3,-88.8],[13.5,-89.3],[13.5,-89.8],[13.7,-90.1],[13.9,-90.6],[13.9,-91.2],[14.1,-91.7],[14.5,-92.2],[15.6,-93.4],[15.9,-93.9],[16.2,-94.7],[16.1,-95.3],[15.8,-96.1],[15.7,-96.6],[15.9,-97.3],[16.1,-98.0],[16.6,-98.9],[16.7,-99.7],[17.2,-100.8],[17.6,-101.7],[17.9,-101.9],[18.0,-102.5],[18.3,-103.5],[18.7,-103.9],[19.3,-105.0],[19.9,-105.5],[20.4,-105.7],[20.5,-105.4],[20.8,-105.5],[21.1,-105.3],[21.4,-105.3],[21.9,-105.6],[22.3,-105.7],[22.8,-106.0],[23.8,-106.9],[24.5,-107.9],[25.2,-108.4],[25.6,-109.3],[25.8,-109.4],[26.4,-109.3],[26.7,-109.8],[27.2,-110.4],[27.9,-110.6],[27.9,-111.2],[28.5,-111.8],[29.0,-112.2],[29.3,-112.3],[30.0,-112.8],[30.8,-113.2],[31.2,-113.1],[31.6,-113.9],[31.5,-114.2],[31.8,-114.8],[31.4,-114.9],[30.9,-114.8],[30.2,-114.7],[29.8,-114.3],[29.1,-113.6],[28.8,-113.4],[28.8,-113.3],[28.4,-113.1],[28.4,-113.0],[27.8,-112.8],[27.5,-112.5],[27.2,-112.2],[26.7,-111.6],[25.7,-111.3],[25.3,-111.0],[24.8,-110.7],[24.3,-110.7],[24.3,-110.2],[23.8,-109.8],[23.4,-109.4],[23.2,-109.4],[22.8,-109.9],[22.8,-110.0],[23.4,-110.3],[24.0,-110.9],[24.5,-111.7],[24.7,-112.2],[25.5,-112.1],[26.0,-112.3],[26.3,-112.8],[26.8,-113.5],[26.6,-113.6],[26.9,-113.8],[27.1,-114.5],[27.7,-115.1],[27.8,-115.0],[27.7,-114.6],[28.1,-114.2],[28.6,-114.2],[29.3,-114.9],[29.6,-115.5],[30.2,-115.9],[30.8,-116.3],[31.6,-116.7],[32.5,-117.1],[33.0,-117.3],[33.6,-117.9],[33.7,-118.4],[34.0,-118.5],[34.1,-119.1],[34.3,-119.4],[34.4,-120.4],[34.6,-120.6],[35.2,-120.7],[36.2,-121.7],[37.6,-122.5],[37.8,-122.5],[38.1,-123.0],[39.0,-123.7],[39.8,-123.9],[40.3,-124.4],[41.1,-124.2],[42.0,-124.2],[42.8,-124.5],[43.7,-124.1],[45.5,-123.9],[46.9,-124.1],[47.7,-124.4],[48.2,-124.7],[48.4,-124.6],[48.0,-123.1],[47.1,-122.6],[47.4,-122.3],[48.2,-122.5],[49.0,-122.8],[49.0,-123.0],[50.0,-124.9],[50.4,-125.6],[50.8,-127.4],[51.7,-128.0],[52.3,-127.9],[52.8,-129.1],[53.6,-129.3],[54.3,-130.5],[54.8,-130.5],[55.2,-131.1],[55.5,-132.0],[56.4,-132.2],[57.2,-133.5],[58.1,-134.1],[58.2,-135.0],[58.2,-136.6],[58.5,-137.8],[59.5,-139.9],[59.7,-140.8],[60.1,-142.6],[60.0,-144.0],[60.5,-145.9],[60.9,-147.1],[60.7,-148.2],[60.0,-148.0],[59.9,-148.6],[59.7,-149.7],[59.4,-150.6],[59.2,-151.7],[59.7,-151.9],[60.7,-151.4],[61.0,-150.3],[61.3,-150.6],[60.7,-151.9],[60.1,-152.6],[59.4,-154.0],[58.9,-153.3],[58.1,-154.2],[57.7,-155.3],[57.4,-156.3],[57.0,-156.6],[56.5,-158.1],[56.0,-158.4],[55.6,-159.6],[55.6,-160.3],[55.4,-161.2],[55.0,-162.2],[54.7,-163.1],[54.4,-164.8],[54.6,-164.9],[55.0,-163.8],[55.3,-162.9],[55.9,-161.8],[56.0,-160.6],[56.4,-160.1],[57.0,-158.7],[57.2,-158.5],[57.6,-157.7],[58.3,-157.6],[58.9,-157.0],[58.6,-158.2],[58.8,-158.5],[58.4,-159.1],[58.9,-159.7],[58.6,-160.0],[59.1,-160.4],[58.7,-161.4],[58.7,-162.0],[59.3,-162.1],[59.6,-161.9],[60.0,-162.5],[59.8,-163.8],[60.3,-164.7],[60.5,-165.3],[61.1,-165.4],[61.5,-166.1],[62.1,-165.7],[62.6,-164.9],[63.1,-164.6],[63.2,-163.8],[63.1,-163.1],[63.5,-162.3],[63.5,-161.5],[63.8,-160.8],[64.2,-161.0],[64.4,-161.5],[64.8,-160.8],[64.8,-161.4],[64.6,-162.5],[64.3,-162.8],[64.6,-163.5],[64.4,-165.0],[64.7,-166.4],[65.1,-166.8],[65.7,-168.1],[66.1,-166.7],[66.6,-164.5],[66.6,-163.7],[66.1,-163.8],[66.1,-161.7],[66.7,-162.5],[67.1,-163.7],[67.6,-164.4],[68.0,-165.4],[68.4,-166.8],[68.9,-166.2],[68.9,-164.4],[69.4,-163.2],[69.9,-162.9],[70.3,-161.9],[70.4,-160.9],[70.9,-159.0],[70.8,-158.1],[71.4,-156.6],[71.1,-155.1],[70.7,-154.3],[70.9,-153.9],[70.8,-152.2],[70.6,-152.3],[70.4,-150.7],[70.5,-149.7],[70.2,-147.6],[70.1,-145.7],[70.0,-144.9],[70.2,-143.6],[69.9,-142.1],[69.7,-141.0],[69.5,-139.1],[69.0,-137.5],[68.9,-136.5],[69.3,-135.6],[69.6,-134.4],[69.5,-132.9],[69.9,-131.4],[70.2,-129.8],[69.8,-129.1],[70.0,-128.4],[70.5,-128.1],[70.4,-127.4],[69.5,-125.8],[70.2,-124.4],[69.4,-124.3],[69.6,-123.1],[69.9,-122.7],[69.8,-121.5],[69.4,-119.9],[69.0,-117.6],[68.8,-116.2],[68.9,-115.2],[68.4,-113.9],[67.9,-115.3],[67.7,-113.5],[67.8,-110.8],[68.0,-109.9],[67.4,-108.9],[67.9,-107.8],[68.3,-108.8],[68.7,-108.2],[68.7,-107.0],[68.8,-106.2],[68.6,-105.3],[68.0,-104.3],[68.1,-103.2],[67.6,-101.5],[67.8,-99.9],[67.8,-98.4],[68.4,-98.6],[68.6,-97.7],[68.2,-96.1],[67.3,-96.1],[68.1,-95.5],[68.1,-94.7],[69.1,-94.2],[69.7,-95.3],[70.1,-96.5],[71.2,-96.4],[71.9,-95.2],[71.8,-93.9],[71.3,-92.9],[70.2,-91.5],[69.7,-92.4]],[[73.1,-114.2],[72.7,-114.7],[73.0,-112.4],[72.5,-111.1],[73.0,-109.9],[72.6,-109.0],[71.7,-108.2],[72.1,-107.7],[73.1,-108.4],[73.2,-107.5],[73.1,-106.5],[72.7,-105.4],[71.7,-104.8],[71.0,-104.5],[70.5,-102.8],[70.0,-101.0],[69.6,-101.1],[69.5,-102.7],[69.1,-102.1],[68.8,-102.4],[68.9,-104.2],[69.2,-106.0],[69.1,-107.1],[68.8,-109],[68.6,-112.0],[68.5,-113.3],[69.0,-113.9],[69.3,-115.2],[69.2,-116.1],[70.0,-117.3],[70.1,-116.7],[70.2,-115.1],[70.2,-113.7],[70.4,-112.4],[70.6,-114.3],[70.5,-116.5],[70.5,-117.9],[70.9,-118.4],[71.3,-116.1],[71.3,-117.7],[71.6,-119.4],[72.3,-118.6],[72.7,-117.9],[73.3,-115.2]],[[73.4,-104.5],[72.8,-105.4],[73.5,-106.9],[73.6,-106.6],[73.6,-105.3]],[[73.1,-76.3],[72.8,-76.3],[72.9,-77.3],[72.9,-78.4],[72.7,-79.5],[72.8,-79.8],[73.3,-80.9],[73.7,-80.8],[73.8,-80.4],[73.7,-78.1]],[[73.2,-86.6],[72.5,-85.8],[73.3,-84.9],[73.8,-82.3],[72.7,-80.6],[72.1,-80.7],[72.4,-78.8],[72.7,-77.8],[72.2,-75.6],[71.8,-74.2],[71.3,-74.1],[71.6,-72.2],[70.9,-71.2],[70.5,-68.8],[70.1,-67.9],[69.2,-67.0],[68.7,-68.8],[68.1,-66.4],[67.8,-64.9],[66.9,-63.4],[66.9,-61.9],[66.2,-62.2],[65.0,-63.9],[65.4,-65.1],[66.4,-66.7],[66.3,-68.0],[65.7,-68.1],[65.1,-67.1],[64.6,-65.7],[64.4,-65.3],[63.4,-64.7],[62.7,-65.0],[62.9,-66.3],[63.7,-68.8],[62.9,-67.4],[62.3,-66.3],[61.9,-66.2],[62.3,-68.9],[62.9,-71.0],[63.4,-72.2],[63.7,-71.9],[64.2,-73.4],[64.7,-74.8],[64.4,-74.8],[64.2,-77.7],[64.6,-78.6],[65.3,-77.9],[65.3,-76.0],[65.5,-74.0],[65.8,-74.3],[66.3,-73.9],[67.3,-72.7],[67.7,-72.9],[68.1,-73.3],[68.6,-74.8],[68.9,-76.9],[69.1,-76.2],[69.8,-77.3],[69.8,-78.2],[70.2,-79.0],[69.9,-79.5],[69.7,-81.3],[70.0,-84.9],[70.3,-87.1],[70.4,-88.7],[70.8,-89.5],[71.2,-88.5],[71.2,-89.9],[72.2,-90.2],[73.1,-89.4],[73.5,-88.4],[73.8,-85.8]],[[73.8,-100.4],[73.6,-99.2],[73.8,-97.4],[73.5,-97.1],[73.0,-98.1],[72.6,-96.5],[71.7,-96.7],[71.3,-98.4],[71.4,-99.3],[71.7,-100.0],[72.5,-102.5],[72.8,-102.5],[72.7,-100.4],[73.4,-101.5]],[[73.2,143.6],[73.2,142.1],[73.3,140.0],[73.4,139.9],[73.8,140.8],[73.9,142.1],[73.5,143.5]],[[72.8,-93.2],[72.0,-94.3],[72.1,-95.4],[72.9,-96.0],[73.4,-96.0],[73.9,-95.5],[74.1,-94.5],[74.1,-92.4],[73.9,-90.5],[73.0,-92.0]],[[71.4,-120.5],[70.9,-123.1],[71.3,-123.6],[71.9,-125.9],[72.2,-125.6],[73.0,-124.8],[73.7,-123.9],[74.3,-124.9],[74.4,-121.5],[74.2,-120.1],[74.2,-117.6],[73.9,-116.6],[73.5,-115.5],[73.2,-116.8],[72.5,-119.2],[71.8,-120.5]],[[75.1,150.7],[74.7,149.6],[74.8,148.0],[75.2,146.1],[75.5,146.4],[75.3,148.2]],[[75.0,-93.6],[74.6,-94.2],[74.7,-95.6],[74.9,-96.8],[75.4,-96.3],[75.6,-94.9],[75.3,-94.0]],[[75.6,145.1],[74.8,144.3],[74.8,140.6],[74.6,139.0],[75.3,137.0],[75.9,137.5],[76.1,138.8],[76.1,141.5]],[[76.7,-98.5],[76.3,-97.7],[75.7,-97.7],[75,-98.2],[74.9,-99.8],[75.1,-100.9],[75.6,-100.9],[75.6,-102.5],[76.3,-102.6],[76.3,-101.5],[76.6,-100.0],[76.6,-98.6]],[[76.2,-108.2],[75.8,-107.8],[76.0,-106.9],[76.0,-105.9],[75.5,-105.7],[75.0,-106.3],[74.8,-109.7],[74.4,-112.2],[74.4,-113.7],[74.7,-113.9],[75.2,-111.8],[75.0,-116.3],[75.2,-117.7],[76.2,-116.3],[76.5,-115.4],[76.1,-112.6],[75.5,-110.8],[75.5,-109.1],[76.4,-110.5],[76.8,-109.6],[76.7,-108.5]],[[70.7,57.5],[70.6,56.9],[70.8,53.7],[71.2,53.4],[71.5,51.6],[72.0,51.5],[72.2,52.5],[72.8,52.4],[73.6,54.4],[73.7,53.5],[74.6,55.9],[75.1,55.6],[75.6,57.9],[76.3,61.2],[76.4,64.5],[76.8,66.2],[76.9,68.2],[76.5,68.9],[76.2,68.2],[75.7,64.6],[75.3,61.6],[74.3,58.5],[73.3,57.0],[72.4,55.4],[71.5,55.6]],[[77.1,-94.7],[76.8,-93.6],[76.8,-91.6],[76.4,-90.7],[76.1,-91.0],[75.8,-89.8],[75.6,-89.2],[75.6,-87.8],[75.5,-86.4],[75.7,-84.8],[75.8,-82.8],[75.7,-81.1],[75.3,-80.1],[74.9,-79.8],[74.7,-80.5],[74.4,-81.9],[74.6,-83.2],[74.4,-86.1],[74.4,-88.2],[74.5,-89.8],[74.8,-92.4],[75.4,-92.8],[75.9,-92.9],[76.3,-93.9],[76.4,-96.0],[76.8,-97.1],[77.2,-96.7]],[[77.6,-116.2],[76.9,-116.3],[76.5,-117.1],[76.5,-118.0],[76.1,-119.9],[75.9,-121.5],[76.1,-122.9],[76.1,-122.9],[76.9,-121.2],[77.5,-119.1],[77.5,-117.6]],[[77.0,107.0],[76.5,107.2],[76.7,108.2],[76.7,111.1],[76.2,113.3],[75.8,114.1],[75.3,113.9],[75.0,112.8],[74.5,110.2],[74.2,109.4],[74.0,110.6],[73.8,112.1],[74.0,113.0],[73.3,113.5],[73.6,114.0],[73.8,115.6],[73.6,118.8],[73.1,119.0],[73.0,123.2],[73.7,123.3],[73.6,125.4],[73.6,127.0],[73.0,128.6],[72.4,129.1],[72.0,128.5],[71.2,129.7],[70.8,131.3],[71.8,132.3],[71.4,133.9],[71.7,135.6],[71.3,137.5],[71.6,138.2],[71.5,139.9],[72.4,139.1],[72.8,140.5],[72.2,149.5],[71.6,150.4],[70.8,153.0],[71.0,157.0],[70.9,159.0],[70.5,159.8],[69.7,159.7],[69.4,160.9],[69.6,162.3],[69.7,164.1],[69.5,165.9],[69.6,167.8],[68.7,169.6],[69.0,170.8],[69.7,170.0],[70.1,170.5],[69.8,173.6],[69.9,175.7],[69.4,178.6],[69.0,180],[65.0,180],[65.0,180.0],[64.5,178.7],[64.6,177.4],[64.1,178.3],[63.3,178.9],[63.0,179.4],[62.6,179.5],[62.3,179.2],[62.5,177.4],[61.8,174.6],[61.7,173.7],[61.0,172.2],[60.3,170.7],[59.9,170.3],[60.6,168.9],[59.8,166.3],[60.2,165.8],[59.7,164.9],[59.9,163.5],[59.2,163.2],[58.2,162.0],[57.8,162.1],[57.6,163.2],[56.2,163.1],[56.1,162.1],[55.3,161.7],[54.9,162.1],[54.3,160.4],[53.2,160.0],[53.0,158.5],[51.9,158.2],[51.0,156.8],[51.7,156.4],[53.2,156.0],[55.4,155.4],[56.8,155.9],[57.4,156.8],[57.8,156.8],[58.1,158.4],[59.3,160.2],[60.3,161.9],[61.1,163.7],[62.6,164.5],[62.5,163.3],[61.6,162.7],[60.5,160.1],[61.8,159.3],[61.4,156.7],[59.8,154.2],[59.1,155.0],[58.9,152.8],[58.8,151.3],[59.5,151.3],[59.7,149.8],[59.2,148.5],[59.3,145.5],[59.0,142.2],[57.1,139.0],[54.7,135.1],[54.6,136.7],[54.0,137.2],[53.8,138.2],[54.3,138.8],[54.2,139.9],[53.1,141.3],[52.2,141.4],[51.2,140.6],[50.0,140.5],[48.4,140.1],[47.0,138.6],[46.3,138.2],[45.1,136.9],[44.0,135.5],[43.4,134.9],[42.8,133.5],[42.8,132.9],[43.3,132.3],[42.6,130.9],[42.2,130.8],[42.3,130.4],[41.9,130.0],[41.6,129.7],[40.9,129.7],[40.7,129.2],[40.5,129.0],[40.2,128.6],[40.0,128.0],[39.8,127.5],[39.3,127.5],[39.2,127.4],[39.1,127.8],[38.6,128.3],[37.4,129.2],[36.8,129.5],[35.6,129.5],[35.1,129.1],[34.9,128.2],[34.5,127.4],[34.4,126.5],[34.9,126.4],[35.7,126.6],[36.7,126.1],[36.9,126.9],[37.7,126.2],[37.9,125.7],[37.8,125.6],[37.7,125.3],[37.9,125.2],[37.9,125.0],[38.1,124.7],[38.5,125.0],[38.7,125.2],[38.8,125.1],[39.4,125.4],[39.6,125.3],[39.7,124.7],[39.9,124.3],[39.6,122.9],[39.2,122.1],[38.9,121.1],[39.4,121.6],[39.8,121.4],[40.4,122.2],[40.9,121.6],[40.6,120.8],[39.9,119.6],[39.3,119.0],[39.2,118.0],[38.7,117.5],[38.1,118.1],[37.9,118.9],[37.4,118.9],[37.2,119.7],[37.9,120.8],[37.5,121.7],[37.5,122.4],[36.9,122.5],[36.7,121.1],[36.1,120.6],[35.6,119.7],[34.9,119.2],[34.4,120.2],[33.4,120.6],[32.5,121.2],[31.7,121.9],[30.9,121.9],[30.7,121.3],[30.1,121.5],[29.8,122.1],[29.0,121.9],[28.2,121.7],[28.1,121.1],[27.1,120.4],[25.7,119.6],[24.5,118.7],[23.6,117.3],[22.8,115.9],[22.7,114.8],[22.2,114.2],[22.5,113.8],[22.1,113.2],[21.6,111.8],[21.4,110.8],[20.3,110.4],[20.3,109.9],[21.0,109.6],[21.4,109.9],[21.7,108.5],[21.6,108.1],[20.7,106.7],[19.8,105.9],[19.1,105.7],[18.0,106.4],[16.7,107.4],[16.1,108.3],[15.3,108.9],[13.4,109.3],[11.7,109.2],[11.0,108.4],[10.4,107.2],[9.5,106.4],[8.6,105.2],[9.2,104.8],[9.9,105.1],[10.5,104.3],[10.6,103.5],[11.2,103.1],[12.2,102.6],[12.6,101.7],[12.6,100.8],[13.4,101.0],[13.4,100.1],[12.3,100.0],[10.8,99.5],[10.0,99.2],[9.2,99.2],[9.2,99.9],[8.3,100.3],[7.4,100.5],[6.9,101.0],[6.7,101.6],[6.2,102.1],[6.1,102.4],[5.5,103.0],[4.9,103.4],[4.2,103.4],[3.7,103.3],[3.4,103.4],[2.8,103.5],[2.5,103.9],[1.6,104.2],[1.3,104.2],[1.2,103.5],[2.0,102.6],[2.8,101.4],[3.3,101.3],[3.9,100.7],[4.8,100.6],[5.3,100.2],[6.0,100.3],[6.5,100.1],[6.8,99.7],[7.3,99.5],[7.9,99.0],[8.4,98.5],[7.8,98.3],[8.4,98.2],[9.0,98.3],[9.9,98.6],[10.7,98.5],[11.4,98.8],[12.0,98.4],[13.1,98.5],[13.6,98.1],[14.8,97.8],[16.1,97.6],[16.9,97.2],[16.4,96.5],[15.7,95.4],[15.8,94.8],[16.0,94.2],[17.3,94.5],[18.2,94.3],[19.4,93.5],[19.7,93.7],[19.9,93.1],[20.7,92.4],[21.2,92.1],[21.7,92.0],[22.2,91.8],[22.8,91.4],[22.8,90.5],[22.4,90.6],[21.8,90.3],[22.0,89.8],[21.9,89.7],[22.0,89.4],[22.1,89.0],[21.7,88.9],[21.7,88.2],[21.5,87.0],[20.7,87.0],[20.2,86.5],[19.5,85.1],[18.3,83.9],[17.7,83.2],[17.0,82.2],[16.6,82.2],[16.3,81.7],[16.0,80.8],[15.9,80.3],[15.1,80.0],[13.8,80.2],[13.0,80.3],[12.1,79.9],[10.4,79.9],[10.3,79.3],[9.5,78.9],[9.2,79.2],[8.9,78.3],[8.3,77.9],[8.0,77.5],[8.9,76.6],[10.3,76.1],[11.3,75.7],[11.8,75.4],[12.7,74.9],[14.0,74.6],[14.6,74.4],[16.0,73.5],[17.9,73.1],[19.2,72.8],[20.4,72.8],[21.4,72.6],[20.8,71.2],[20.9,70.5],[22.1,69.2],[22.5,69.6],[22.8,69.3],[23.7,68.2],[23.9,67.4],[24.7,67.1],[25.4,66.4],[25.2,64.5],[25.2,62.9],[25.1,61.5],[25.4,59.6],[25.6,58.5],[25.7,57.4],[27.0,57.0],[27.1,56.5],[27.0,55.7],[26.5,54.7],[26.8,53.5],[27.6,52.5],[27.9,51.5],[28.8,50.9],[30.1,50.1],[30.0,49.6],[30.3,48.9],[29.9,48.6],[30.0,48.0],[29.5,48.2],[29.3,48.1],[28.6,48.4],[27.7,48.8],[27.5,49.3],[27.1,49.5],[26.7,50.2],[26.3,50.2],[25.9,50.1],[25.6,50.2],[25.3,50.5],[25.0,50.7],[24.8,50.8],[25.5,50.7],[26.0,51.0],[26.1,51.3],[25.8,51.6],[25.2,51.6],[24.6,51.4],[24.2,51.6],[24.3,51.8],[24.0,51.8],[24.2,52.6],[24.2,53.4],[24.1,54.0],[24.8,54.7],[25.4,55.4],[26.1,56.1],[26.4,56.4],[26.3,56.5],[25.9,56.4],[25.7,56.3],[24.9,56.4],[24.2,56.8],[23.9,57.4],[23.7,58.1],[23.6,58.7],[23.0,59.2],[22.7,59.5],[22.5,59.8],[22.3,59.8],[21.7,59.4],[21.4,59.3],[21.1,58.9],[20.4,58.5],[20.5,58.0],[20.2,57.8],[19.7,57.7],[19.1,57.8],[18.9,57.7],[18.9,57.2],[18.6,56.6],[18.1,56.5],[17.9,56.3],[17.9,55.7],[17.6,55.3],[17.2,55.3],[17.0,54.8],[17.0,54.2],[16.7,53.6],[16.7,53.1],[16.4,52.4],[15.9,52.2],[15.6,52.2],[15.2,51.2],[14.7,49.6],[14.0,48.7],[13.9,48.2],[14.0,47.9],[13.6,47.4],[13.4,46.7],[13.3,45.9],[13.3,45.6],[13.0,45.4],[13.0,45.1],[12.7,45.0],[12.7,44.5],[12.6,44.2],[12.6,43.5],[13.2,43.2],[13.8,43.3],[14.1,43.1],[14.8,42.9],[15.2,42.6],[15.3,42.8],[15.7,42.7],[15.9,42.8],[16.3,42.8],[16.8,42.6],[17.1,42.3],[17.5,42.3],[17.8,41.8],[18.7,41.2],[19.5,40.9],[20.2,40.2],[20.3,39.8],[21.3,39.1],[22.0,39.0],[22.6,39.1],[23.7,38.5],[24.1,38.0],[24.3,37.5],[24.9,37.2],[25.1,37.2],[25.6,36.9],[25.8,36.6],[26.6,36.2],[27.4,35.6],[28.1,35.1],[28.1,34.6],[28.6,34.8],[29.0,34.8],[29.4,35.0],[29.5,34.9],[29.1,34.6],[28.3,34.4],[27.8,34.2],[27.6,33.9],[28.0,33.6],[28.4,33.1],[29.9,32.4],[29.8,32.3],[28.7,32.7],[27.7,33.3],[26.1,34.1],[25.6,34.5],[25.0,34.8],[23.9,35.7],[23.8,35.5],[23.1,35.5],[22.2,36.7],[22.0,36.9],[21.0,37.2],[20.8,37.0],[19.8,37.1],[18.6,37.5],[18.4,37.9],[18.0,38.4],[16.8,39.0],[15.9,39.3],[15.4,39.8],[14.5,41.2],[13.9,41.7],[13.3,42.3],[13.0,42.6],[12.7,43.1],[12.4,43.3],[12.0,43.3],[11.7,42.7],[11.5,43.1],[11.3,43.5],[10.9,43.7],[10.4,44.1],[10.4,44.6],[10.7,45.6],[10.8,46.6],[11.1,47.5],[11.2,48.0],[11.4,48.4],[11.4,48.9],[11.4,49.3],[11.6,49.7],[11.7,50.3],[12.0,50.7],[12.0,51.1],[11.7,51.1],[11.2,51.0],[10.6,51.0],[10.3,50.8],[9.2,50.6],[8.1,50.1],[6.8,49.5],[5.3,48.6],[4.2,47.7],[2.9,46.6],[2.0,45.6],[1.1,44.1],[0.3,43.1],[-0.9,42.0],[-1.4,41.8],[-1.7,41.6],[-2.1,40.9],[-2.5,40.6],[-2.6,40.3],[-3.3,40.1],[-3.7,39.8],[-4.3,39.6],[-4.7,39.2],[-5.9,38.7],[-6.5,38.8],[-6.8,39.4],[-7.1,39.5],[-7.7,39.2],[-8.0,39.3],[-8.5,39.2],[-9.1,39.5],[-10.1,39.9],[-10.3,40.3],[-10.8,40.5],[-11.8,40.4],[-12.6,40.6],[-14.2,40.6],[-14.7,40.8],[-15.4,40.5],[-16.1,40.1],[-16.7,39.5],[-17.1,38.5],[-17.6,37.4],[-18.7,36.3],[-18.8,35.9],[-19.6,35.2],[-19.8,34.8],[-20.5,34.7],[-21.3,35.2],[-21.8,35.4],[-22.1,35.4],[-22.1,35.6],[-23.1,35.5],[-23.5,35.4],[-23.7,35.6],[-24.1,35.5],[-24.5,35.0],[-24.8,34.2],[-25.4,33.0],[-25.7,32.6],[-26.1,32.7],[-26.2,32.9],[-26.7,32.8],[-27.5,32.6],[-28.3,32.5],[-28.8,32.2],[-29.3,31.5],[-29.4,31.3],[-29.9,30.9],[-30.4,30.6],[-31.1,30.1],[-32.2,28.9],[-32.8,28.2],[-33.2,27.5],[-33.6,26.4],[-33.7,25.9],[-33.9,25.8],[-33.8,25.2],[-34.0,24.7],[-33.8,23.6],[-33.9,23.0],[-33.9,22.6],[-34.3,21.5],[-34.4,20.7],[-34.8,20.1],[-34.8,19.6],[-34.5,19.2],[-34.4,18.9],[-34.0,18.4],[-34.1,18.4],[-33.9,18.2],[-33.3,18.3],[-32.6,17.9],[-32.4,18.2],[-31.7,18.2],[-30.7,17.6],[-29.9,17.1],[-29.9,17.1],[-28.6,16.3],[-27.8,15.6],[-27.1,15.2],[-26.1,15.0],[-25.4,14.7],[-23.9,14.4],[-22.7,14.4],[-22.1,14.3],[-21.7,13.9],[-20.9,13.4],[-19.7,12.8],[-19.0,12.6],[-18.1,11.8],[-17.3,11.7],[-16.7,11.6],[-15.8,11.8],[-14.9,12.1],[-14.4,12.2],[-13.5,12.5],[-13.1,12.7],[-12.5,13.3],[-12.0,13.6],[-11.3,13.7],[-10.7,13.7],[-10.4,13.4],[-9.8,13.1],[-9.2,12.9],[-9.0,12.9],[-8.6,13.2],[-7.6,12.9],[-6.9,12.7],[-6.3,12.2],[-6.1,12.3],[-5.8,12.2],[-5.0,11.9],[-4.0,11.1],[-3.0,10.1],[-2.1,9.4],[-1.1,8.8],[-0.8,8.8],[-0.5,9.0],[0.3,9.3],[1.0,9.5],[1.2,9.3],[2.3,9.6],[3.1,9.8],[3.7,9.4],[3.9,8.9],[4.4,8.7],[4.5,8.5],[4.8,8.5],[4.4,7.5],[4.5,7.1],[4.2,6.7],[4.3,5.9],[4.9,5.4],[5.6,5.0],[6.3,4.3],[6.3,3.6],[6.3,2.7],[6.1,1.9],[5.9,1.1],[5.3,-0.5],[5.0,-1.1],[4.7,-2.0],[5.0,-2.9],[5.0,-3.3],[5.2,-4.0],[5.2,-4.6],[5.0,-5.8],[4.7,-6.5],[4.3,-7.5],[4.4,-7.7],[4.4,-8.0],[4.8,-9.0],[5.6,-9.9],[6.1,-10.8],[6.8,-11.4],[6.9,-11.7],[7.3,-12.4],[7.8,-12.9],[8.2,-13.1],[8.9,-13.2],[9.5,-13.7],[9.9,-14.1],[10.0,-14.3],[10.2,-14.6],[10.7,-14.7],[10.9,-14.8],[11.0,-15.1],[11.5,-15.7],[11.5,-16.1],[11.8,-16.3],[12.0,-16.3],[12.2,-16.6],[12.4,-16.7],[13.2,-16.8],[13.6,-16.7],[14.4,-17.1],[14.7,-17.6],[14.9,-17.2],[15.6,-16.7],[16.1,-16.5],[16.7,-16.5],[17.2,-16.3],[18.1,-16.1],[19.1,-16.3],[19.6,-16.4],[20.1,-16.3],[20.6,-16.5],[21.0,-17.1],[21.4,-17.0],[21.9,-17.0],[22.2,-16.6],[22.7,-16.3],[23.0,-16.3],[23.7,-16.0],[24.4,-15.4],[24.5,-15.1],[25.1,-14.8],[25.6,-14.8],[26.3,-14.4],[26.6,-13.8],[27.6,-13.1],[28.0,-12.6],[28.1,-11.7],[28.8,-10.9],[29.1,-10.4],[29.9,-9.6],[31.2,-9.8],[32.0,-9.4],[32.6,-9.3],[33.2,-8.7],[33.7,-7.7],[34.1,-6.9],[35.1,-6.2],[35.8,-5.9],[35.8,-5.2],[35.3,-4.6],[35.4,-3.6],[35.2,-2.6],[35.2,-2.2],[35.7,-1.2],[35.9,-0.1],[36.3,0.5],[36.6,1.5],[36.8,3.2],[36.9,4.8],[36.7,5.3],[37.1,6.3],[37.1,7.3],[36.9,7.7],[36.9,8.4],[37.4,9.5],[37.2,10.2],[36.7,10.2],[37.1,11.0],[36.9,11.1],[36.4,10.6],[35.9,10.6],[35.7,10.9],[34.8,10.8],[34.3,10.1],[33.8,10.3],[33.8,10.9],[33.3,11.1],[33.1,11.5],[32.8,12.7],[32.9,13.1],[32.7,13.9],[32.3,15.2],[31.4,15.7],[31.2,16.6],[30.8,18.0],[30.3,19.1],[30.5,19.6],[31.0,20.1],[31.8,19.8],[32.2,20.1],[32.7,20.9],[32.8,21.5],[32.6,22.9],[32.2,23.2],[32.2,23.6],[32.0,23.9],[31.9,24.9],[31.6,25.2],[31.6,26.5],[31.3,27.5],[31.0,28.5],[30.9,28.9],[31.2,29.7],[31.5,30.1],[31.6,31.0],[31.4,31.7],[30.9,32.0],[31.3,32.2],[31.0,33.0],[31.0,33.8],[31.2,34.3],[31.5,34.6],[31.6,34.5],[32.1,34.8],[32.8,35.0],[33.1,35.1],[33.1,35.1],[33.9,35.5],[34.6,36.0],[34.6,36.0],[35.4,35.9],[35.8,36.1],[36.3,35.8],[36.7,36.2],[36.6,35.6],[36.8,34.7],[36.2,34.0],[36.1,32.5],[36.6,31.7],[36.7,30.6],[36.3,30.4],[36.1,29.7],[36.7,28.7],[36.7,27.6],[37.7,27.0],[38.2,26.3],[39.0,26.8],[39.5,26.2],[40.4,27.3],[40.5,28.8],[41.2,29.2],[41.1,31.1],[41.7,32.3],[42.0,33.5],[42.0,35.2],[41.3,36.9],[40.9,38.3],[41.1,39.5],[41.0,40.4],[41.5,41.6],[42.0,41.7],[42.6,41.5],[43.0,40.9],[43.1,40.3],[43.4,40.0],[44.3,38.7],[44.7,37.5],[45.2,36.7],[45.4,37.4],[46.2,38.2],[46.6,37.7],[47.0,39.1],[47.3,39.1],[47.1,38.2],[47.0,37.4],[46.7,36.8],[46.6,35.8],[46.3,35.0],[45.7,35.0],[45.4,35.5],[45.5,36.5],[45.1,36.3],[44.9,35.2],[44.4,33.9],[44.6,33.3],[45.0,33.5],[45.3,32.5],[45.5,32.6],[45.9,33.6],[46.1,33.3],[46.3,31.7],[46.7,31.7],[46.6,30.7],[46.0,30.4],[45.3,29.6],[45.0,29.6],[44.8,29.1],[44.9,28.8],[43.7,28.6],[43.3,28.0],[42.6,27.7],[42.0,28.0],[41.6,28.1],[41.3,29.0],[41.1,28.8],[41.0,27.6],[40.7,27.2],[40.2,26.4],[40.6,26.0],[40.8,26.1],[40.9,25.4],[40.9,24.9],[40.7,23.7],[40.1,24.4],[40.0,23.9],[40.0,23.3],[40.5,22.8],[40.3,22.6],[39.7,22.8],[39.2,23.4],[39.0,23.0],[38.5,23.5],[38.2,24.0],[37.7,24.0],[37.9,23.1],[37.4,23.4],[37.3,22.8],[36.4,23.2],[36.4,22.5],[36.8,21.7],[37.6,21.3],[38.3,21.1],[38.8,20.7],[39.3,20.2],[39.6,20.2],[39.7,20.0],[39.9,20.0],[40.3,19.4],[40.7,19.3],[41.4,19.4],[41.7,19.5],[41.9,19.4],[42.0,19.2],[42.3,18.9],[42.5,18.5],[42.9,17.5],[43.2,16.9],[43.5,16.0],[44.2,15.2],[44.3,15.4],[44.7,14.9],[45.1,14.9],[45.2,14.3],[44.8,14.0],[45.1,13.7],[45.5,13.7],[45.5,13.7],[45.6,13.9],[45.7,13.1],[45.4,12.3],[44.9,12.4],[44.6,12.3],[44.1,12.6],[43.6,13.5],[42.8,14.0],[42.0,15.1],[42.0,15.9],[41.7,16.2],[41.5,15.9],[41.2,16.8],[40.9,17.5],[40.4,18.4],[40.2,18.5],[39.8,18.3],[40.3,17.7],[40.4,16.9],[39.8,16.4],[39.4,17.2],[38.9,17.1],[38.8,16.6],[38.0,16.1],[37.9,15.7],[38.2,15.7],[38.8,15.9],[39.0,16.1],[39.5,15.7],[40.0,15.4],[40.2,15.0],[40.6,14.7],[40.8,14.1],[41.2,13.6],[41.3,12.9],[41.7,12.1],[42.4,11.2],[42.9,10.5],[43.9,10.2],[44.0,9.7],[44.4,8.9],[44.2,8.4],[43.8,7.9],[43.7,7.4],[43.1,6.5],[43.4,4.6],[43.1,3.1],[42.5,3.0],[41.9,3.0],[41.2,2.1],[41.0,0.8],[40.7,0.7],[40.1,0.1],[39.3,-0.3],[38.7,0.1],[38.3,-0.5],[37.6,-0.7],[37.4,-1.4],[36.7,-2.1],[36.7,-3.4],[36.7,-4.4],[36.3,-5.0],[35.9,-5.4],[36.0,-5.9],[36.4,-6.2],[36.9,-6.5],[37.1,-7.5],[36.8,-7.9],[37.0,-8.4],[36.9,-8.9],[37.7,-8.7],[38.3,-8.8],[38.4,-9.3],[38.7,-9.5],[39.4,-9.4],[39.8,-9.0],[40.2,-9.0],[40.8,-8.8],[41.2,-8.8],[41.5,-9.0],[41.9,-9.0],[42.6,-9.0],[43.0,-9.4],[43.7,-8.0],[43.6,-6.8],[43.6,-5.4],[43.4,-4.3],[43.5,-3.5],[43.4,-1.9],[44.0,-1.4],[46.0,-1.2],[47.1,-2.2],[47.6,-3.0],[48.0,-4.5],[48.7,-4.6],[48.9,-3.3],[48.6,-1.6],[49.8,-1.9],[49.3,-1.0],[50.1,1.3],[50.9,1.6],[51.1,2.5],[51.3,3.3],[51.6,3.8],[53.1,4.7],[53.5,6.1],[53.5,6.9],[53.7,7.1],[53.7,7.9],[53.5,8.1],[54.0,8.8],[54.4,8.6],[55.0,8.5],[55.5,8.1],[56.5,8.1],[56.8,8.3],[57.1,8.5],[57.2,9.4],[57.4,9.8],[57.7,10.6],[57.2,10.5],[56.9,10.3],[56.6,10.4],[56.5,10.9],[56.1,10.7],[56.2,10.4],[55.5,9.7],[55.0,9.9],[54.6,9.9],[54.4,11.0],[54.0,10.9],[54.2,12.0],[54.5,12.5],[54.1,13.6],[53.8,14.1],[54.1,14.8],[54.5,16.4],[54.9,17.6],[54.7,18.6],[54.4,18.7],[54.4,19.7],[54.9,19.9],[55.2,21.3],[56.0,21.1],[56.8,21.1],[57.4,21.6],[57.8,22.5],[57.0,23.3],[57.0,24.1],[57.8,24.3],[58.4,24.4],[58.3,24.1],[58.6,23.4],[59.2,23.3],[59.5,24.6],[59.6,25.9],[59.4,26.9],[59.5,28.0],[60.0,29.1],[60.5,28.1],[60.4,26.3],[60.1,24.5],[59.8,22.9],[60.4,22.3],[60.7,21.3],[61.7,21.5],[62.6,21.1],[63.2,21.5],[63.8,22.4],[64.9,24.7],[65.1,25.4],[65.5,25.3],[66.0,23.9],[65.7,22.2],[65.0,21.2],[64.4,21.4],[63.6,19.8],[62.7,17.8],[61.3,17.1],[60.6,17.8],[60.1,18.8],[59.0,17.9],[58.7,16.8],[57.0,16.4],[56.1,15.9],[56.2,14.7],[55.4,14.1],[55.4,12.9],[56.3,12.6],[57.4,11.8],[58.9,11.0],[59.5,10.4],[58.3,8.4],[58.1,7.0],[58.6,5.7],[59.7,5.3],[62.0,5.0],[62.6,5.9],[63.5,8.6],[64.5,10.5],[65.9,12.4],[67.8,14.8],[68.6,16.4],[69.8,19.2],[70.3,21.4],[70.2,23.0],[71.0,24.5],[71.0,26.4],[71.2,28.2],[70.5,31.3],[70.2,30.0],[69.6,31.1],[69.9,32.1],[69.3,33.8],[69.1,36.5],[67.9,40.3],[67.5,41.1],[66.8,41.1],[66.3,40.0],[66.0,38.4],[66.8,33.9],[66.6,33.2],[65.9,34.8],[64.4,34.9],[64.1,36.2],[63.8,37.0],[64.3,37.1],[64.8,36.5],[65.1,37.2],[64.5,39.6],[64.8,40.4],[65.5,39.8],[66.5,42.1],[66.4,43.0],[66.1,43.9],[66.8,44.5],[67.4,43.7],[68.0,44.2],[68.6,43.5],[68.3,46.3],[67.7,46.8],[67.6,45.6],[67.0,45.6],[66.7,46.3],[66.9,47.9],[67.5,48.1],[68.0,50.2],[68.9,53.7],[68.8,54.5],[68.2,53.5],[68.1,54.7],[68.4,55.4],[68.5,57.3],[68.9,58.8],[68.3,59.9],[68.9,61.1],[69.5,60.0],[69.9,60.6],[69.5,63.5],[69.2,64.9],[68.1,68.5],[68.6,69.2],[69.1,68.2],[69.4,68.1],[69.5,66.9],[69.9,67.3],[70.7,66.7],[71.0,66.7],[71.9,68.5],[72.8,69.2],[73.0,69.9],[72.8,72.6],[72.2,72.8],[71.4,71.8],[71.1,72.5],[70.4,72.8],[69.0,72.6],[68.4,73.7],[67.7,73.2],[66.3,71.3],[66.2,72.4],[66.5,72.8],[66.8,73.9],[67.3,74.2],[67.8,75.1],[68.3,74.5],[69.0,74.9],[69.1,73.8],[69.6,73.6],[70.6,74.4],[71.4,73.1],[72.1,74.9],[72.8,74.7],[72.9,75.2],[72.3,75.7],[71.3,75.3],[71.2,76.4],[71.9,75.9],[72.3,77.6],[72.3,79.7],[71.8,81.5],[72.6,80.6],[73.6,80.5],[73.9,82.3],[73.8,84.7],[73.9,86.8],[74.5,86.0],[75.1,87.2],[75.1,88.3],[75.6,90.3],[75.8,92.9],[76.0,93.2],[76.1,95.9],[75.9,96.7],[76.4,98.9],[76.4,100.8],[76.9,101.0],[77.3,102.0],[77.7,104.4],[77.4,106.1],[77.1,104.7]],[[77.5,-93.8],[77.5,-94.3],[77.6,-96.2],[77.8,-96.4],[77.8,-94.4],[77.6,-93.7]],[[77.7,-110.2],[77.4,-112.1],[77.7,-113.5],[78.1,-112.7],[78.2,-111.3],[78.0,-109.9]],[[77.9,24.7],[77.4,22.5],[77.7,20.7],[77.9,21.4],[78.3,20.8],[78.5,22.9],[78.1,23.3]],[[78.6,-109.7],[78.4,-110.9],[78.4,-112.5],[78.6,-112.5],[78.8,-111.5],[78.8,-111.0]],[[78.1,-95.8],[77.9,-97.3],[78.1,-98.1],[78.5,-98.6],[78.9,-98.6],[78.8,-97.3],[78.8,-96.8],[78.4,-95.6]],[[78.3,-100.1],[77.9,-99.7],[78.0,-101.3],[78.3,-102.9],[78.4,-105.2],[78.7,-104.2],[78.9,-105.4],[79.3,-105.5],[79.2,-103.5],[78.8,-100.8]],[[78.3,105.1],[77.9,99.4],[79.2,101.3],[79.3,102.1],[79.3,102.8],[78.7,105.4]],[[79.7,18.3],[79.0,21.5],[78.6,19.0],[77.8,18.5],[77.6,17.6],[76.8,17.1],[76.8,15.9],[77.4,13.8],[77.7,14.7],[78.0,13.2],[78.9,11.2],[79.7,10.4],[80.0,13.2],[79.7,13.7],[79.7,15.1],[80.0,15.5],[80.1,17.0]],[[80.4,25.4],[80.1,27.4],[79.5,25.9],[79.4,23.0],[79.6,20.1],[79.8,19.9],[79.9,18.5],[80.3,17.4],[80.6,20.5],[80.4,21.9],[80.7,22.9]],[[80.5,51.1],[80.4,49.8],[80.3,48.9],[80.2,48.8],[80.0,47.6],[80.2,46.5],[80.6,47.1],[80.6,44.8],[80.8,46.8],[80.8,48.3],[80.5,48.5],[80.8,49.1],[80.9,50.0],[80.7,51.5]],[[78.9,99.9],[78.8,97.8],[79.0,95.0],[79.4,93.3],[80.1,92.5],[80.3,91.2],[81.0,93.8],[81.3,95.9],[80.7,97.9],[79.8,100.2]],[[79.7,-87.0],[79.3,-85.8],[79.0,-87.2],[78.3,-89.0],[78.2,-90.8],[78.3,-92.9],[78.8,-94.0],[79.1,-93.9],[79.4,-93.1],[79.4,-95.0],[79.7,-96.1],[80.2,-96.7],[80.6,-96.0],[80.9,-95.3],[81.0,-94.3],[81.2,-94.7],[81.3,-92.4],[80.7,-91.1],[80.5,-89.5],[80.3,-87.8]],[[83.1,-68.5],[83.0,-65.8],[82.9,-63.7],[82.6,-61.9],[82.4,-61.9],[81.9,-64.3],[81.7,-66.8],[81.5,-67.7],[81.5,-65.5],[80.9,-67.8],[80.6,-69.5],[79.8,-71.2],[79.6,-73.2],[79.4,-73.9],[79.3,-76.9],[79.2,-75.5],[79.0,-76.2],[78.5,-75.4],[78.2,-76.3],[77.9,-77.9],[77.5,-78.4],[77.2,-79.8],[77.0,-79.6],[77.0,-77.9],[76.8,-77.9],[76.2,-80.6],[76.5,-83.2],[76.3,-86.1],[76.4,-87.6],[76.5,-89.5],[77.0,-89.6],[77.2,-87.8],[77.9,-88.3],[78.0,-87.7],[77.5,-85.0],[78.2,-86.3],[78.4,-88.0],[78.8,-87.2],[79.0,-85.4],[79.3,-85.1],[79.7,-86.5],[80.3,-86.9],[80.2,-84.2],[80.1,-83.4],[80.5,-81.8],[80.6,-84.1],[80.5,-87.6],[80.9,-89.4],[81.3,-90.2],[81.6,-91.4],[81.9,-91.6],[82.1,-90.1],[82.1,-88.9],[82.3,-87.0],[82.7,-85.5],[82.6,-84.3],[82.3,-83.2],[82.9,-82.4],[83.0,-81.1],[83.1,-79.3],[83.2,-76.2],[83.1,-75.7],[83.2,-72.8],[83.2,-70.7]],[[83.5,-27.1],[82.7,-20.8],[82.3,-22.7],[82.3,-26.5],[82.2,-31.9],[82.0,-31.4],[82.1,-27.9],[81.8,-24.8],[82.1,-22.9],[81.7,-22.1],[81.2,-23.2],[81.5,-20.6],[81.9,-15.8],[81.7,-12.8],[81.3,-12.2],[80.6,-16.3],[80.3,-16.9],[80.2,-20.0],[80.1,-17.7],[79.4,-18.9],[78.8,-19.7],[77.6,-19.7],[77.0,-18.5],[76.9,-20.0],[76.6,-21.7],[76.1,-19.8],[75.2,-19.6],[75.2,-20.7],[74.3,-19.4],[74.2,-21.6],[73.8,-20.4],[73.5,-20.8],[73.3,-22.2],[73.3,-23.6],[72.6,-22.3],[72.2,-22.3],[72.6,-24.3],[72.3,-24.8],[72.1,-23.4],[71.5,-22.1],[70.7,-21.8],[70.5,-23.5],[70.9,-24.3],[71.4,-25.5],[70.8,-25.2],[70.2,-26.4],[70.2,-23.7],[70.1,-22.3],[69.3,-25.0],[68.5,-27.7],[68.1,-30.7],[68.1,-31.8],[67.7,-32.8],[66.7,-34.2],[66.0,-36.4],[65.9,-37.0],[65.7,-38.4],[65.5,-39.8],[64.8,-40.7],[64.1,-40.7],[63.5,-41.2],[62.7,-42.8],[61.9,-42.4],[61.1,-42.9],[60.1,-43.4],[60.0,-44.8],[60.9,-46.3],[60.9,-48.3],[61.4,-49.2],[62.4,-49.9],[63.6,-51.6],[64.3,-52.1],[65.2,-52.3],[66.1,-53.7],[66.8,-53.3],[67.2,-54.0],[68.4,-53.0],[68.7,-51.5],[69.1,-51.1],[69.9,-50.9],[69.6,-52.0],[69.4,-52.6],[69.3,-53.5],[69.6,-54.7],[70.3,-54.8],[70.8,-54.4],[70.8,-53.4],[70.6,-51.4],[71.2,-53.1],[71.5,-54.0],[71.4,-55],[71.7,-55.8],[72.6,-54.7],[73.0,-55.3],[73.6,-56.1],[74.7,-57.3],[75.1,-58.6],[75.5,-58.6],[76.1,-61.3],[76.2,-63.4],[76.1,-66.1],[76.1,-68.5],[76.4,-69.7],[77.0,-71.4],[77.3,-68.8],[77.4,-66.8],[77.6,-71.0],[78.0,-73.3],[78.4,-73.2],[78.9,-69.4],[79.4,-65.7],[79.8,-65.3],[80.1,-68.0],[80.5,-67.2],[81.2,-63.7],[81.3,-62.2],[81.8,-62.7],[82.0,-60.3],[82.2,-57.2],[82.2,-54.1],[81.9,-53.0],[82.4,-50.4],[82.1,-48.0],[82.0,-46.6],[81.7,-44.5],[82.2,-46.9],[82.6,-46.8],[83.2,-43.4],[83.2,-39.9],[83.5,-38.6],[83.6,-35.1]]];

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
            const wx = R * (cosL * (sLon * u1x + cLon * u2x) + sinL * nx);
            const wy = R * (cosL * (sLon * u1y + cLon * u2y) + sinL * ny);
            const wz = R * (cosL * (sLon * u1z + cLon * u2z) + sinL * nz);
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

const MOON_PERIOD_DAYS = 27.321661;
const MOON_ECC = 0.0549;
const MOON_INC_RAD = (5.14 * Math.PI) / 180;

function computeMoonOffset3D(a, days) {
    const b = a * Math.sqrt(1 - MOON_ECC * MOON_ECC);
    const M = (2 * Math.PI * days) / MOON_PERIOD_DAYS;
    const E = solveKepler(M, MOON_ECC);
    const lx = a * (Math.cos(E) - MOON_ECC);
    const lz = -b * Math.sin(E); // Sens anti-horaire vu du pôle Nord
    return {
        x: lx * Math.cos(MOON_INC_RAD),
        y: lx * Math.sin(MOON_INC_RAD),
        z: lz
    };
}

function computeMoonEclipseFactor(moonOffset, earthR, moonR, sunDirX, sunDirY, sunDirZ) {
    const alongShadow = -(moonOffset.x * sunDirX + moonOffset.y * sunDirY + moonOffset.z * sunDirZ);
    if (alongShadow <= 0) return 0;
    const lenSq = moonOffset.x * moonOffset.x + moonOffset.y * moonOffset.y + moonOffset.z * moonOffset.z;
    const perpDist = Math.sqrt(Math.max(0, lenSq - alongShadow * alongShadow));
    if (perpDist >= earthR + moonR) return 0;
    return Math.min(1, (earthR + moonR - perpDist) / (2 * moonR));
}

function drawMoonBody(ctx, mx, my, mr, lightAngleRad, eclipseFactor = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);

    // Ombre côté opposé au Soleil
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(lightAngleRad);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
    ctx.fillRect(-mr - 1, -mr - 1, mr + 1, mr * 2 + 2);
    ctx.restore();

    // Ombre portée de la Terre lors d'une éclipse de Lune
    if (eclipseFactor > 0) {
        ctx.fillStyle = `rgba(2, 6, 23, ${(0.84 * eclipseFactor).toFixed(3)})`;
        ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        ctx.fillStyle = `rgba(153, 27, 27, ${(0.36 * eclipseFactor).toFixed(3)})`;
        ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    }
    ctx.restore();

    ctx.strokeStyle = eclipseFactor > 0.5 ? 'rgba(252, 165, 165, 0.45)' : 'rgba(226, 232, 240, 0.45)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = eclipseFactor > 0.5 ? '#fca5a5' : '#e2e8f0';
    ctx.textAlign = 'center';
    ctx.fillText(eclipseFactor > 0.5 ? 'Lune (éclipse)' : 'Lune', mx, my - mr - 5);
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

    // 1.5 Orbite et position de la Lune (e = 0,0549, inclinaison 5,14°, période 27,32 j)
    const moonA = R * 1.52;
    const moonB = moonA * Math.sqrt(1 - MOON_ECC * MOON_ECC);
    const moonR = Math.max(6, R * 0.27);
    const moonPos = computeMoonOffset3D(moonA, earthDayOfYear);

    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const ox = moonA * (Math.cos(a) - MOON_ECC);
        const px = cx + ox * Math.cos(MOON_INC_RAD);
        const py = cy - ox * Math.sin(MOON_INC_RAD);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const moonEclipseAngles = computeMoonEclipseFactor(moonPos, R, moonR, -1, 0, 0);
    if (moonPos.z < 0) {
        drawMoonBody(ctx, cx + moonPos.x, cy - moonPos.y, moonR, Math.PI, moonEclipseAngles);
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

    if (moonPos.z >= 0) {
        drawMoonBody(ctx, cx + moonPos.x, cy - moonPos.y, moonR, Math.PI, moonEclipseAngles);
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

function computeTidesBulge(moonAng) {
    const lunarAng = moonAng - 0.22;
    const lunarAmp = 0.21;
    if (!showTidesSun) {
        return { bulgeAng: lunarAng, ampFactor: 1.0, sunAng: null };
    }
    const sunAng = moonAng + (tidesSunOffsetDeg * Math.PI) / 180;
    const sunBulgeAng = sunAng - 0.14;
    const sunAmp = 0.095;
    const cx2 = lunarAmp * Math.cos(2 * lunarAng) + sunAmp * Math.cos(2 * sunBulgeAng);
    const cy2 = lunarAmp * Math.sin(2 * lunarAng) + sunAmp * Math.sin(2 * sunBulgeAng);
    const combinedAmp = Math.hypot(cx2, cy2);
    const bulgeAng = 0.5 * Math.atan2(cy2, cx2);
    return { bulgeAng, ampFactor: combinedAmp / lunarAmp, sunAng };
}

function drawEarthTidesView(ctx, w, h) {
    drawStarfield(ctx, w, h);

    const isCompact = w < 640 || h < 360;
    const cx = w * 0.5;
    const cy = isCompact ? h * 0.50 : h * 0.49;
    const orbitR = isCompact
        ? Math.max(105, Math.min(w * 0.38, h * 0.34, 185))
        : Math.max(165, Math.min(w * 0.40, h * 0.39, 310));
    const earthR = isCompact
        ? Math.max(34, Math.min(58, orbitR * 0.32))
        : Math.max(54, Math.min(98, orbitR * 0.32));
    const moonR = Math.max(14, earthR * 0.27);

    // Position orbitale de la Lune (vue de dessus, sens anti-horaire, 27,32 j/tour vs 1 j/tour pour la Terre)
    const moonAng = -((tidesDays / MOON_PERIOD_DAYS) * Math.PI * 2);
    const mx = cx + Math.cos(moonAng) * orbitR;
    const my = cy + Math.sin(moonAng) * orbitR;

    // 1. Orbite lunaire (ellipse e = 0,0549)
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const px = cx + Math.cos(a) * orbitR;
        const py = cy + Math.sin(a) * orbitR * Math.sqrt(1 - MOON_ECC * MOON_ECC);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 2. Axe d'attraction gravitationnelle Terre <-> Lune
    ctx.save();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 3. Niveau moyen de l'océan (pointillés) + Bourrelet océanique exagéré (Marée haute / Marée basse)
    const { bulgeAng, ampFactor, sunAng } = computeTidesBulge(moonAng);
    const meanOceanR = earthR * 1.15;
    const aOcean = meanOceanR + earthR * 0.23 * ampFactor;
    const bOcean = Math.max(earthR * 1.005, meanOceanR - earthR * 0.11 * ampFactor);

    // Direction du Soleil si l'option Vives-eaux / Mortes-eaux est activée
    if (sunAng !== null) {
        const sunDist = orbitR + Math.min(w, h) * 0.095;
        const sx = cx + Math.cos(sunAng) * sunDist;
        const sy = cy + Math.sin(sunAng) * sunDist;
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.stroke();
        ctx.setLineDash([]);

        const sGrad = ctx.createRadialGradient(sx, sy, 2, sx, sy, 16);
        sGrad.addColorStop(0, '#fde047');
        sGrad.addColorStop(0.5, 'rgba(251, 191, 36, 0.65)');
        sGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '700 10.5px Inter, sans-serif';
        ctx.fillStyle = '#fde047';
        ctx.textAlign = 'center';
        ctx.fillText('☀️ Soleil', sx, sy - 16);
        ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, meanOceanR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(bulgeAng);

    const oceanBulgeGrad = ctx.createRadialGradient(0, 0, earthR * 0.75, 0, 0, aOcean * 1.05);
    oceanBulgeGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    oceanBulgeGrad.addColorStop(0.75, 'rgba(34, 211, 238, 0.45)');
    oceanBulgeGrad.addColorStop(1, 'rgba(34, 211, 238, 0.14)');
    ctx.fillStyle = oceanBulgeGrad;
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, aOcean, bOcean, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Libellés Marée haute (axe du bourrelet) et Marée basse (perpendiculaire)
    ctx.font = '600 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#67e8f9';
    ctx.fillText('Marée haute', cx + Math.cos(bulgeAng) * (aOcean + 16), cy + Math.sin(bulgeAng) * (aOcean + 16));
    ctx.fillText('Marée haute', cx - Math.cos(bulgeAng) * (aOcean + 16), cy - Math.sin(bulgeAng) * (aOcean + 16));

    const lowAng = bulgeAng + Math.PI / 2;
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Marée basse', cx + Math.cos(lowAng) * (bOcean + 26), cy + Math.sin(lowAng) * (bOcean + 26));
    ctx.fillText('Marée basse', cx - Math.cos(lowAng) * (bOcean + 26), cy - Math.sin(lowAng) * (bOcean + 26));
    ctx.textBaseline = 'alphabetic';

    // 4. Globe terrestre solide en rotation rapide (~24 h)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
    ctx.clip();

    const earthGrad = ctx.createRadialGradient(cx - earthR * 0.25, cy - earthR * 0.25, earthR * 0.1, cx, cy, earthR);
    earthGrad.addColorStop(0, '#0ea5e9');
    earthGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = earthGrad;
    ctx.fillRect(cx - earthR, cy - earthR, earthR * 2, earthR * 2);

    // Repère de rotation rapide de la Terre (1 tour/jour, 27,32× plus rapide que l'orbite lunaire)
    const fastSpin = -(tidesDays * Math.PI * 2);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(fastSpin) * earthR, cy + Math.sin(fastSpin) * earthR);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '700 10.5px Inter, sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.fillText('Terre (~24 h)', cx, cy + earthR * 0.38);

    // 4.5 Repère "📍 Plage" sur le bord de la Terre + trait vers la surface de l'océan
    const dAng = fastSpin - bulgeAng;
    const oceanRAtBeach = (aOcean * bOcean) / Math.hypot(bOcean * Math.cos(dAng), aOcean * Math.sin(dAng));
    const isHighTide = oceanRAtBeach >= meanOceanR;

    const bx = cx + Math.cos(fastSpin) * earthR;
    const by = cy + Math.sin(fastSpin) * earthR;
    const wx = cx + Math.cos(fastSpin) * oceanRAtBeach;
    const wy = cy + Math.sin(fastSpin) * oceanRAtBeach;

    // Trait vertical local (hauteur d'eau à la plage)
    ctx.strokeStyle = isHighTide ? '#fde047' : '#94a3b8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(wx, wy);
    ctx.stroke();

    // Point Plage sur la Terre + point surface de l'eau
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isHighTide ? '#fde047' : '#cbd5e1';
    ctx.beginPath();
    ctx.arc(wx, wy, 3, 0, Math.PI * 2);
    ctx.fill();

    // Étiquette en direct suivant la plage (positionnement radial continu, sans saut d'alignement)
    ctx.font = '700 10.5px Inter, sans-serif';
    const beachLabel = '📍 Plage';
    const halfLabelW = ctx.measureText(beachLabel).width * 0.5;
    const lx = cx + Math.cos(fastSpin) * (oceanRAtBeach + 14 + halfLabelW);
    const ly = cy + Math.sin(fastSpin) * (oceanRAtBeach + 18);
    ctx.fillStyle = '#6ee7b7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(beachLabel, lx, ly);
    ctx.textBaseline = 'alphabetic';

    // 5. Lune étirée par la Terre & verrouillée gravitationnellement (face fixe)
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(moonAng);

    // Ellipsoïde lunaire exagéré pointé vers la Terre
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, moonR * 1.34, moonR * 0.86, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Repère fixe sur la face tournée vers la Terre (verrouillage 27,32 j = 1 orbite)
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-moonR * 0.92, 0, Math.max(3, moonR * 0.22), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.fillText('Lune (face verrouillée)', mx, my - moonR - 12);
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
    if (earthViewMode === 'tides') {
        drawEarthTidesView(ctx, w, h);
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

    // Orbite et position 3D de la Lune autour de la Terre (e = 0,0549, incl. 5,14°, T = 27,32 j)
    const moonA = earthR * 1.75;
    const moonR = Math.max(4.5, earthR * 0.27);
    const moonOffset = computeMoonOffset3D(moonA, earthDayOfYear);
    const moonCam = rotateToCam(earthWx + moonOffset.x, moonOffset.y, earthWz + moonOffset.z);
    const moonSx = cx + moonCam.x;
    const moonSy = cy - moonCam.y;

    const drawMoonOrbit = () => {
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
            const a = (i / 72) * Math.PI * 2;
            const lx = moonA * (Math.cos(a) - MOON_ECC);
            const lz = -moonA * Math.sqrt(1 - MOON_ECC * MOON_ECC) * Math.sin(a);
            const p = rotateToCam(
                earthWx + lx * Math.cos(MOON_INC_RAD),
                lx * Math.sin(MOON_INC_RAD),
                earthWz + lz
            );
            if (i === 0) ctx.moveTo(cx + p.x, cy - p.y);
            else ctx.lineTo(cx + p.x, cy - p.y);
        }
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.3)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
    };

    const drawMoon = () => {
        const lightAngle = Math.atan2(cy - moonSy, cx - moonSx);
        const eclipseFactor = computeMoonEclipseFactor(
            moonOffset,
            earthR,
            moonR,
            -Math.sin(seasonAngle),
            0,
            -Math.cos(seasonAngle)
        );
        drawMoonBody(ctx, moonSx, moonSy, moonR, lightAngle, eclipseFactor);
    };

    const drawEarthSystem = () => {
        drawMoonOrbit();
        if (moonCam.z < earthCam.z) {
            drawMoon();
            drawEarth();
        } else {
            drawEarth();
            drawMoon();
        }
    };

    // Tri en profondeur (z > 0 = devant le Soleil, z < 0 = derrière le Soleil)
    if (earthCam.z < 0) {
        drawEarthSystem();
        drawSun();
    } else {
        drawSun();
        drawEarthSystem();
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
        setTxt('info-distance', '0 UA (centre)');
        setTxt('info-kepler3', '—');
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

        const distMkm = body.distanceAU * 149.6;
        const distLabel = distMkm >= 1000
            ? `${(distMkm / 1000).toFixed(2).replace('.', ',')} Md km`
            : `${Math.round(distMkm)} M km`;
        setTxt('info-distance', `${body.distanceAU.toFixed(2).replace('.', ',')} UA (${distLabel})`);

        const tYears = body.orbitalPeriodDays / 365.25;
        const k3 = (tYears * tYears) / Math.pow(body.distanceAU, 3);
        setTxt('info-kepler3', `${k3.toFixed(3).replace('.', ',')}`);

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
    const btnTidesPlay = document.getElementById('btn-tides-play');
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
        if (btnTidesPlay) {
            btnTidesPlay.textContent = isEarthOrbitPlaying ? '⏸' : '▶';
            const label = isEarthOrbitPlaying ? 'Mettre en pause la rotation' : 'Relancer la rotation';
            btnTidesPlay.setAttribute('aria-label', label);
            btnTidesPlay.title = label;
        }
    };
    const toggleEarthOrbit = () => {
        isEarthOrbitPlaying = !isEarthOrbitPlaying;
        updateOrbitPlayBtn();
    };
    btnOrbitPlay?.addEventListener('click', toggleEarthOrbit);
    btnOrbitSliderPlay?.addEventListener('click', toggleEarthOrbit);
    btnTidesPlay?.addEventListener('click', toggleEarthOrbit);

    const updateTidesPanelUI = () => {
        const hours = ((tidesDays % 1) + 1) % 1 * 24;
        const hrs = Math.floor(hours);
        const mins = Math.floor((hours - hrs) * 60);
        const hourLabel = document.getElementById('tides-hour-label');
        if (hourLabel) hourLabel.textContent = `${String(hrs).padStart(2, '0')} h ${String(mins).padStart(2, '0')}`;
        const tidesSlider = document.getElementById('tides-hour-slider');
        if (tidesSlider) tidesSlider.value = hours.toFixed(1);

        const moonAng = -((tidesDays / MOON_PERIOD_DAYS) * Math.PI * 2);
        const { bulgeAng, ampFactor } = computeTidesBulge(moonAng);
        const fastSpin = -(tidesDays * Math.PI * 2);
        const rawPct = Math.pow(Math.cos(fastSpin - bulgeAng), 2) * 100;
        const levelPct = Math.min(100, Math.round(rawPct * (showTidesSun ? (ampFactor / 1.45) : 1)));
        const isHigh = rawPct >= 50;

        const statusBadge = document.getElementById('tides-status-badge');
        if (statusBadge) {
            statusBadge.textContent = isHigh ? 'Marée haute' : 'Marée basse';
            statusBadge.className = isHigh ? 'text-xs font-semibold text-amber-300' : 'text-xs font-semibold text-slate-300';
        }
        const heightBar = document.getElementById('tides-height-bar');
        if (heightBar) heightBar.style.width = `${Math.max(8, levelPct)}%`;
    };

    const btnTidesSun = document.getElementById('btn-tides-sun');
    const tidesSunState = document.getElementById('tides-sun-state');
    const tidesSunControls = document.getElementById('tides-sun-controls');
    const tidesSunRegime = document.getElementById('tides-sun-regime');
    const activeSunPresetCls = 'tides-sun-preset py-1 px-2 rounded-lg bg-amber-500/20 text-amber-200 border border-amber-400/40 text-[10px] font-semibold transition';
    const inactiveSunPresetCls = 'tides-sun-preset py-1 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10 text-[10px] transition';

    btnTidesSun?.addEventListener('click', () => {
        showTidesSun = !showTidesSun;
        btnTidesSun.setAttribute('aria-pressed', String(showTidesSun));
        if (tidesSunState) {
            tidesSunState.textContent = showTidesSun ? 'ON' : 'OFF';
            tidesSunState.className = showTidesSun ? 'text-[10px] font-mono text-amber-300 font-bold' : 'text-[10px] font-mono text-slate-400';
        }
        if (tidesSunControls) tidesSunControls.classList.toggle('hidden', !showTidesSun);
        updateTidesPanelUI();
    });

    document.querySelectorAll('.tides-sun-preset').forEach(btn => {
        btn.addEventListener('click', () => {
            tidesSunOffsetDeg = Number(btn.dataset.sunOffset);
            document.querySelectorAll('.tides-sun-preset').forEach(b => {
                b.className = Number(b.dataset.sunOffset) === tidesSunOffsetDeg ? activeSunPresetCls : inactiveSunPresetCls;
            });
            if (tidesSunRegime) {
                tidesSunRegime.textContent = tidesSunOffsetDeg === 0 ? 'Vives-eaux (alignés)' : 'Mortes-eaux (à 90°)';
                tidesSunRegime.className = tidesSunOffsetDeg === 0 ? 'font-semibold text-amber-300' : 'font-semibold text-cyan-300';
            }
            updateTidesPanelUI();
        });
    });

    const tidesSlider = document.getElementById('tides-hour-slider');
    tidesSlider?.addEventListener('input', () => {
        isEarthOrbitPlaying = false;
        updateOrbitPlayBtn();
        const h = Number(tidesSlider.value);
        const moonAng = -((tidesDays / MOON_PERIOD_DAYS) * Math.PI * 2);
        const bulgeAng = moonAng - 0.22;
        // Positionner la plage par rapport au bourrelet actuel pour que 0 h = Marée haute, 6 h = Marée basse
        const targetAngle = bulgeAng - (h / 24) * Math.PI * 2;
        tidesDays = Math.floor(tidesDays) + ((-targetAngle / (Math.PI * 2)) % 1 + 1) % 1;
        updateTidesPanelUI();
    });

    document.querySelectorAll('.tides-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            isEarthOrbitPlaying = false;
            updateOrbitPlayBtn();
            const h = Number(btn.dataset.hour);
            const moonAng = -((tidesDays / MOON_PERIOD_DAYS) * Math.PI * 2);
            const bulgeAng = moonAng - 0.22;
            const targetAngle = bulgeAng - (h / 24) * Math.PI * 2;
            tidesDays = Math.floor(tidesDays) + ((-targetAngle / (Math.PI * 2)) % 1 + 1) % 1;
            updateTidesPanelUI();
        });
    });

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
    const btnTidesCam = document.getElementById('btn-tides-earth-cam');
    const anglesNote = document.getElementById('earth-angles-note');
    const anglesNoteMobile = document.getElementById('earth-angles-note-mobile');
    const dateSeasonBadges = document.getElementById('earth-date-season-badges');
    const seasonsPanel = document.getElementById('earth-seasons-panel');
    const tidesPanel = document.getElementById('earth-tides-panel');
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
        if (btnTidesCam) btnTidesCam.className = mode === 'tides' ? activeCamCls : inactiveCamCls;
        if (anglesNote) anglesNote.classList.toggle('hidden', mode !== 'angles');
        if (anglesNoteMobile) anglesNoteMobile.classList.toggle('hidden', mode !== 'angles');
        if (dateSeasonBadges) dateSeasonBadges.classList.toggle('hidden', mode === 'tides');
        if (seasonsPanel) seasonsPanel.classList.toggle('hidden', mode === 'tides');
        if (tidesPanel) tidesPanel.classList.toggle('hidden', mode !== 'tides');
    };

    btnDefaultCam?.addEventListener('click', () => setEarthViewMode('3d'));
    btnProfileCam?.addEventListener('click', () => setEarthViewMode('profile'));
    btnAnglesCam?.addEventListener('click', () => setEarthViewMode('angles'));
    btnTidesCam?.addEventListener('click', () => setEarthViewMode('tides'));
    document.getElementById('btn-tides-open-guide')?.addEventListener('click', () => {
        switchMode('guide');
        requestAnimationFrame(() => {
            document.getElementById('section-tides-guide')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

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
            tidesDays += dt * 0.16;
            if (timestamp - lastInfoRefresh > 80) {
                lastInfoRefresh = timestamp;
                const orbitSlider = document.getElementById('orbit-day-slider');
                if (orbitSlider) orbitSlider.value = Math.floor(earthDayOfYear);
                updateEarthFocusUI();
                if (earthViewMode === 'tides') {
                    const hours = (((tidesDays % 1) + 1) % 1) * 24;
                    const hrs = Math.floor(hours);
                    const mins = Math.floor((hours - hrs) * 60);
                    const hourLabel = document.getElementById('tides-hour-label');
                    if (hourLabel) hourLabel.textContent = `${String(hrs).padStart(2, '0')} h ${String(mins).padStart(2, '0')}`;
                    const tidesSlider = document.getElementById('tides-hour-slider');
                    if (tidesSlider) tidesSlider.value = hours.toFixed(1);
                    const moonAng = -((tidesDays / MOON_PERIOD_DAYS) * Math.PI * 2);
                    const { bulgeAng, ampFactor } = computeTidesBulge(moonAng);
                    const fastSpin = -(tidesDays * Math.PI * 2);
                    const rawPct = Math.pow(Math.cos(fastSpin - bulgeAng), 2) * 100;
                    const levelPct = Math.min(100, Math.round(rawPct * (showTidesSun ? (ampFactor / 1.45) : 1)));
                    const isHigh = rawPct >= 50;
                    const statusBadge = document.getElementById('tides-status-badge');
                    if (statusBadge) {
                        statusBadge.textContent = isHigh ? 'Marée haute' : 'Marée basse';
                        statusBadge.className = isHigh ? 'text-xs font-semibold text-amber-300' : 'text-xs font-semibold text-slate-300';
                    }
                    const heightBar = document.getElementById('tides-height-bar');
                    if (heightBar) heightBar.style.width = `${Math.max(8, levelPct)}%`;
                }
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
