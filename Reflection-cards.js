tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'sans-serif'], serif: ['Lora', 'serif'] },
            colors: {
                sage: { 50: '#f4f7f6', 100: '#e3e8e1', 300: '#aabcb2', 500: '#8da399', 700: '#5a6d64', 900: '#3a4741' },
                earth: { 50: '#fdfbf7', 100: '#f5f1ea', 200: '#e8e0d5', 500: '#d4c5b9', 800: '#7a6f66' },
                terracotta: { 400: '#e08f7b' }
            }
        }
    }
};

if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    document.getElementById('toast-message').innerText = msg;
    toast.classList.remove('opacity-0', 'pointer-events-none');
    toast.classList.add('opacity-100');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0', 'pointer-events-none');
    }, 3000);
}

const prompts = [
    "What went well today, what felt challenging, and what did I learn from it?",
    "What is a small detail in your current environment you Kanso't noticed before?",
    "If your current mood was a weather pattern, what would it be?",
    "What is a tiny expectation you can let go of right now?",
    "Who is someone you appreciate but Kanso't told recently?",
    "What is one thing your body is asking for right now—water, rest, stretch, or fresh air?"
];

const avatars = [
    { id: 'avatar1', name: 'Companion I', normalImg: 'assets/avatars/avatar1-normal.png', color: '#b39ddb' },
    { id: 'avatar2', name: 'Companion II', normalImg: 'assets/avatars/avatar2-normal.png', color: '#4fc3f7' },
    { id: 'avatar3', name: 'Companion III', normalImg: 'assets/avatars/avatar3-normal.png', color: '#8da399' },
    { id: 'avatar4', name: 'Companion IV', normalImg: 'assets/avatars/avatar4-normal.png', color: '#e08f7b' }
];

const allBadges = [
    // --- 75% (Most Common) ---
    {
        id: 'folder-stars',
        name: 'Starry Folder',
        rarity: '75%',
        weight: 75,
        img: 'assets/badges/folder-stars.png',
        affirmation: 'Testing yourself instead of re-reading notes forces synaptic branching. Active struggle builds long-term memory twice as fast.'
    },
    {
        id: 'folder-ice',
        name: 'Clear RAM Folder',
        rarity: '75%',
        weight: 75,
        img: 'assets/badges/folder-ice.png',
        affirmation: 'Our working memory can only hold about 4 items at once. Closing extra tabs isn\'t quitting; it\'s clearing your mental RAM.'
    },
    {
        id: 'folder-bee',
        name: 'Busy Bee Folder',
        rarity: '75%',
        weight: 75,
        img: 'assets/badges/folder-bee.png',
        affirmation: 'Switching between different problem types prevents autopilot and helps your brain spot underlying patterns. Keep buzzing.'
    },

    // --- 30% (Uncommon) ---
    {
        id: 'sprout',
        name: 'Neural Sprout',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/sprout.png',
        affirmation: 'Your brain physically grows new neural connections when you encounter difficult mistakes. Confusion is literally your mind expanding.'
    },
    {
        id: 'sneaker',
        name: 'BDNF Walker',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/sneaker.png',
        affirmation: 'A 10-minute walk floods your hippocampus with BDNF, the protein responsible for growing new brain cells and improving memory retention.'
    },
    {
        id: 'house',
        name: 'Rest Cottage',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/house.png',
        affirmation: 'Chronic high stress triggers the amygdala, shutting down creative problem-solving. Securing your downtime is a biological necessity.'
    },
    {
        id: 'yinyang',
        name: '90-Min Rhythm',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/yinyang.png',
        affirmation: 'Human focus naturally peaks in 90-minute blocks before requiring recovery. Ignoring your body\'s rhythm leads to diminishing returns.'
    },
    {
        id: 'open-book',
        name: 'Spacing Curve',
        rarity: '30%',
        weight: 30,
        img: 'assets/badges/open-book.png',
        affirmation: 'Reviewing material just as you start to forget it permanently upgrades your neural pathways. Spacing beats cramming every single time.'
    },

    // --- 15% (Rare) ---
    {
        id: 'sun',
        name: 'Circadian Sun',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/sun.png',
        affirmation: 'Getting early sunlight exposure sets your circadian clock, regulating melatonin production so you sleep deeper when night arrives.'
    },
    {
        id: 'key',
        name: 'Gestalt Lock',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/key.png',
        affirmation: 'Aha moments require a sudden shift in neural perspective. If you\'re stuck, the fastest key is stepping away to let your subconscious untangle it.'
    },
    {
        id: 'energy-drink',
        name: 'Adenosine Mask',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/energy-drink.png',
        affirmation: 'Caffeine only blocks sleep pressure chemicals temporarily; it doesn\'t replace rest. When the crash hits, your brain needs actual offline time.'
    },
    {
        id: 'pawn',
        name: 'Metacognitive Move',
        rarity: '15%',
        weight: 15,
        img: 'assets/badges/pawn.png',
        affirmation: 'Being strategic means planning your recovery schedule before you\'re forced into burnout. You are managing your energy like an asset.'
    },

    // --- 5% (Most Rare) ---
    {
        id: 'wings-white',
        name: 'Daydream Wings',
        rarity: '5%',
        weight: 5,
        img: 'assets/badges/wings-white.png',
        affirmation: 'When you daydream or step away, your brain\'s Default Mode Network turns on to solve complex problems in the background.'
    },
    {
        id: 'wings-blue',
        name: 'Vagal Reset',
        rarity: '5%',
        weight: 5,
        img: 'assets/badges/wings-blue.png',
        affirmation: 'Taking three slow, deep exhales activates your vagus nerve, immediately dropping your heart rate and lowering cognitive panic.'
    }
];

function handleImgError(imgEl, color = '#8da399') {
    imgEl.onerror = null;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="${color}" opacity="0.25"/><circle cx="8" cy="8" r="4" fill="${color}"/></svg>`;
    imgEl.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function checkDailyLockout() {
    const todayStr = new Date().toDateString();
    const lastReflected = localStorage.getItem('Kanso_last_reflection');

    if (lastReflected === todayStr) {
        document.getElementById('prompt-text').innerText = "You’ve done your daily reflection for today, come back tomorrow for another";
        document.getElementById('reflection-form').classList.add('hidden');
        document.getElementById('locked-actions').classList.remove('hidden');
    }
}

function shufflePrompt() {
    const textEl = document.getElementById('prompt-text');
    let newPrompt;
    do {
        newPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    } while (textEl.innerText === newPrompt && prompts.length > 1);
    
    textEl.style.opacity = 0;
    setTimeout(() => {
        textEl.innerText = newPrompt;
        textEl.style.transition = 'opacity 0.3s';
        textEl.style.opacity = 1;
    }, 250);
}

function saveReflection() {
    const text = document.getElementById('reflection-input').value.trim();
    const promptUsed = document.getElementById('prompt-text').innerText;
    if (!text) return showToast("Please write a short reflection first.");

    const journalEntries = JSON.parse(localStorage.getItem('Kanso_vjournal')) || [];
    journalEntries.unshift({
        title: "Daily Reflection",
        date: new Date().toLocaleString(),
        desc: `Prompt: "${promptUsed}"\n\n${text}`
    });
    localStorage.setItem('Kanso_vjournal', JSON.stringify(journalEntries));

    localStorage.setItem('Kanso_last_reflection', new Date().toDateString());

    const currentLevel = parseInt(localStorage.getItem('Kanso_level')) || 1;
    localStorage.setItem('Kanso_level', (currentLevel + 1).toString());

    window.location.href = "Game.html";
}

function updateFloatingAvatar() {
    const savedId = localStorage.getItem('Kanso_avatar') || 'avatar1';
    const av = avatars.find(a => a.id === savedId) || avatars[0];
    const level = localStorage.getItem('Kanso_level') || '1';
    
    const imgEl = document.getElementById('floating-avatar-img');
    if (imgEl) {
        imgEl.onerror = () => handleImgError(imgEl, av.color);
        imgEl.src = av.normalImg;
    }
    const lvlEl = document.getElementById('floating-level-badge');
    if (lvlEl) lvlEl.innerText = `Lv.${level}`;
}

function openBadgesModal() {
    const modal = document.getElementById('badges-modal');
    if (!modal) return;

    const unlockedIds = JSON.parse(localStorage.getItem('Kanso_badges')) || [];
    const level = localStorage.getItem('Kanso_level') || '1';
    
    document.getElementById('badges-level-tag').innerText = `Level ${level}`;
    document.getElementById('badges-progress-text').innerText = `Unlocked ${unlockedIds.length} of ${allBadges.length} badges. Tap an unlocked badge to read its affirmation!`;

    const grid = document.getElementById('badges-grid');
    grid.innerHTML = allBadges.map(badge => {
        const isUnlocked = unlockedIds.includes(badge.id);
        return `
            <div onclick="${isUnlocked ? `showBadgeAffirmation('${badge.id}')` : `showToast('Keep reflecting daily to unlock this badge!')`}" 
                 class="bg-white dark:bg-gray-900 p-4 rounded-2xl border ${isUnlocked ? 'border-sage-300 dark:border-sage-600 cursor-pointer hover:shadow-md' : 'border-earth-100 dark:border-gray-700 opacity-75'} flex flex-col items-center text-center transition-all">
                <div class="w-16 h-16 flex items-center justify-center mb-2">
                    <img src="${badge.img}" onerror="handleImgError(this, '#8da399')" alt="${badge.name}" class="w-14 h-14 object-contain pixel-art ${isUnlocked ? '' : 'badge-locked'}">
                </div>
                <span class="text-xs font-medium text-sage-900 dark:text-gray-200 line-clamp-1">${isUnlocked ? badge.name : '???'}</span>
                <span class="text-[10px] text-earth-400 mt-1">${badge.rarity} Chance</span>
            </div>
        `;
    }).join('');

    modal.classList.remove('hidden');
}

function closeBadgesModal() {
    const modal = document.getElementById('badges-modal');
    if (modal) modal.classList.add('hidden');
}

function showBadgeAffirmation(badgeId) {
    const badge = allBadges.find(b => b.id === badgeId);
    if (badge) showToast(`${badge.name}: "${badge.affirmation}"`);
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

    checkDailyLockout();
    updateFloatingAvatar();
});