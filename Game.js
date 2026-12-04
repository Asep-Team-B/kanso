tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'sans-serif'], serif: ['Lora', 'serif'] },
            colors: {
                sage: { 50: '#f4f7f6', 100: '#e3e8e1', 300: '#aabcb2', 500: '#8da399', 700: '#5a6d64', 900: '#3a4741' },
                earth: { 50: '#fdfbf7', 100: '#f5f1ea', 200: '#e8e0d5', 500: '#d4c5b9', 800: '#7a6f66' }
            }
        }
    }
};

if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

const avatars = {
    avatar1: { normal: 'assets/avatars/avatar1-normal.png', badge: 'assets/avatars/avatar1-badge.png', color: '#b39ddb' },
    avatar2: { normal: 'assets/avatars/avatar2-normal.png', badge: 'assets/avatars/avatar2-badge.png', color: '#4fc3f7' },
    avatar3: { normal: 'assets/avatars/avatar3-normal.png', badge: 'assets/avatars/avatar3-badge.png', color: '#8da399' },
    avatar4: { normal: 'assets/avatars/avatar4-normal.png', badge: 'assets/avatars/avatar4-badge.png', color: '#e08f7b' }
};

const badgePool = [
    {
        id: 'folder-stars',
        name: 'Starry Folder',
        rarity: '75%',
        weight: 75,
        img: 'assets/badges/folder-stars.png',
        affirmation: "Testing yourself instead of re-reading notes forces synaptic branching. Active struggle builds long-term memory twice as fast."
    },
    {
        id: 'folder-ice',
        name: 'Clear RAM Folder',
        rarity: '75%',
        weight: 75,
        img: 'assets/badges/folder-ice.png',
        affirmation: "Our working memory can only hold about 4 items at once. Closing extra tabs isn't quitting; it's clearing your mental RAM."
    },
    {
        id: 'folder-bee',
        name: 'Busy Bee Folder',
        rarity: '75%',
        weight: 75,
        img: 'assets/badges/folder-bee.png',
        affirmation: "Switching between different problem types prevents autopilot and helps your brain spot underlying patterns. Keep buzzing."
    },
    {
        id: 'sprout',
        name: 'Neural Sprout',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/sprout.png',
        affirmation: "Your brain physically grows new neural connections when you encounter difficult mistakes. Confusion is literally your mind expanding."
    },
    {
        id: 'sneaker',
        name: 'BDNF Walker',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/sneaker.png',
        affirmation: "A 10-minute walk floods your hippocampus with BDNF, the protein responsible for growing new brain cells and improving memory retention."
    },
    {
        id: 'house',
        name: 'Rest Cottage',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/house.png',
        affirmation: "Chronic high stress triggers the amygdala, shutting down creative problem-solving. Securing your downtime is a biological necessity."
    },
    {
        id: 'yinyang',
        name: '90-Min Rhythm',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/yinyang.png',
        affirmation: "Human focus naturally peaks in 90-minute blocks before requiring recovery. Ignoring your body's rhythm leads to diminishing returns."
    },
    {
        id: 'open-book',
        name: 'Spacing Curve',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/open-book.png',
        affirmation: "Reviewing material just as you start to forget it permanently upgrades your neural pathways. Spacing beats cramming every single time."
    },
    {
        id: 'sun',
        name: 'Circadian Sun',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/sun.png',
        affirmation: "Getting early sunlight exposure sets your circadian clock, regulating melatonin production so you sleep deeper when night arrives."
    },
    {
        id: 'key',
        name: 'Gestalt Lock',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/key.png',
        affirmation: "Aha moments require a sudden shift in neural perspective. If you're stuck, the fastest key is stepping away to let your subconscious untangle it."
    },
    {
        id: 'energy-drink',
        name: 'Adenosine Mask',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/energy-drink.png',
        affirmation: "Caffeine only blocks sleep pressure chemicals temporarily; it doesn't replace rest. When the crash hits, your brain needs actual offline time."
    },
    {
        id: 'pawn',
        name: 'Metacognitive Move',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/pawn.png',
        affirmation: "Being strategic means planning your recovery schedule before you're forced into burnout. You are managing your energy like an asset."
    },
    {
        id: 'wings-white',
        name: 'Daydream Wings',
        rarity: '5%',
        weight: 5,
        img: 'assets/badges/wings-white.png',
        affirmation: "When you daydream or step away, your brain's Default Mode Network turns on to solve complex problems in the background."
    },
    {
        id: 'wings-blue',
        name: 'Vagal Reset',
        rarity: '5%',
        weight: 5,
        img: 'assets/badges/wings-blue.png',
        affirmation: "Taking three slow, deep exhales activates your vagus nerve, immediately dropping your heart rate and lowering cognitive panic."
    }
];

function handleImgError(imgEl, color = '#8da399', isStarry = false) {
    if (!imgEl) return;
    imgEl.onerror = null;
    const eyeColor = isStarry ? '%23ffd54f' : '%233a322d';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="${color}" opacity="0.25"/><rect x="4" y="4" width="8" height="8" fill="%23f5d0b5"/><rect x="5" y="7" width="2" height="2" fill="${eyeColor}"/><rect x="9" y="7" width="2" height="2" fill="${eyeColor}"/></svg>`;
    imgEl.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function rollWeightedBadge() {
    const totalWeight = badgePool.reduce((sum, b) => sum + b.weight, 0);
    let random = Math.random() * totalWeight;
    for (const badge of badgePool) {
        if (random < badge.weight) return badge;
        random -= badge.weight;
    }
    return badgePool[0];
}

let activeBadge = null;
let activeAffirmation = "";

function initReward() {
    activeBadge = rollWeightedBadge();
    activeAffirmation = activeBadge.affirmation;

    const unlocked = JSON.parse(localStorage.getItem('Kanso_badges')) || [];
    if (!unlocked.includes(activeBadge.id)) {
        unlocked.push(activeBadge.id);
        localStorage.setItem('Kanso_badges', JSON.stringify(unlocked));
    }

    const level = localStorage.getItem('Kanso_level') || '2';
    const levelPill = document.getElementById('new-level-pill');
    const badgeName = document.getElementById('reward-badge-name');
    const badgeRarity = document.getElementById('reward-badge-rarity');
    const affirmationText = document.getElementById('affirmation-text');
    const badgeImgEl = document.getElementById('reward-badge-img');

    if (levelPill) levelPill.innerText = `Level ${level}`;
    if (badgeName) badgeName.innerText = activeBadge.name;
    if (badgeRarity) badgeRarity.innerText = `${activeBadge.rarity} Chance`;
    if (affirmationText) affirmationText.innerText = `"${activeAffirmation}"`;

    if (badgeImgEl) {
        badgeImgEl.onerror = () => handleImgError(badgeImgEl, '#e08f7b', true);
        badgeImgEl.src = activeBadge.img;
    }

    playSequence();
}

function playSequence() {
    const savedId = localStorage.getItem('Kanso_avatar') || 'avatar1';
    const av = avatars[savedId] || avatars.avatar1;

    const avatarImg = document.getElementById('reward-avatar-img');
    const avatarStage = document.getElementById('avatar-stage');
    const glow = document.getElementById('avatar-glow');
    const header = document.getElementById('levelup-header');
    const badgePop = document.getElementById('badge-pop');
    const badgeLabel = document.getElementById('badge-label-box');
    const affirmationCard = document.getElementById('affirmation-card');
    const actions = document.getElementById('reward-actions');

    if (avatarImg) {
        avatarImg.onerror = () => handleImgError(avatarImg, av.color, false);
        avatarImg.src = av.normal;
    }
    if (avatarStage) avatarStage.classList.remove('animate-anticipate', 'animate-float');
    if (glow) glow.classList.remove('bg-amber-200/60', 'dark:bg-amber-400/30');
    if (header) header.classList.add('opacity-0', 'translate-y-4');
    if (badgePop) badgePop.classList.add('opacity-0', 'scale-0');
    if (badgeLabel) badgeLabel.classList.add('opacity-0', 'translate-y-3');
    if (affirmationCard) affirmationCard.classList.add('opacity-0', 'translate-y-4');
    if (actions) actions.classList.add('opacity-0');

    setTimeout(() => {
        if (avatarStage) avatarStage.classList.add('animate-anticipate');
        if (glow) glow.classList.add('bg-amber-200/60', 'dark:bg-amber-400/30');
    }, 600);

    setTimeout(() => {
        if (avatarImg) {
            avatarImg.onerror = () => handleImgError(avatarImg, av.color, true);
            avatarImg.src = av.badge;
        }
        if (avatarStage) {
            avatarStage.classList.remove('animate-anticipate');
            avatarStage.classList.add('animate-float');
        }
        if (header) header.classList.remove('opacity-0', 'translate-y-4');
        if (badgePop) badgePop.classList.remove('opacity-0', 'scale-0');
        if (badgeLabel) badgeLabel.classList.remove('opacity-0', 'translate-y-3');
    }, 1400);

    setTimeout(() => {
        if (affirmationCard) affirmationCard.classList.remove('opacity-0', 'translate-y-4');
        if (actions) actions.classList.remove('opacity-0');
    }, 2200);
}

function replayAnimation() {
    playSequence();
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

    initReward();
});