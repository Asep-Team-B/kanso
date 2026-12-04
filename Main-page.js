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

// Apply saved theme immediately before body renders (prevents white flash)
if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

// Toast Helper
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').innerText = msg;
    toast.classList.remove('opacity-0', 'pointer-events-none');
    toast.classList.add('opacity-100');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0', 'pointer-events-none');
    }, 3000);
}

// Avatar Data
const avatars = [
    { id: 'avatar1', name: 'Companion I', normalImg: 'assets/avatars/avatar1-normal.png', color: '#b39ddb' },
    { id: 'avatar2', name: 'Companion II', normalImg: 'assets/avatars/avatar2-normal.png', color: '#4fc3f7' },
    { id: 'avatar3', name: 'Companion III', normalImg: 'assets/avatars/avatar3-normal.png', color: '#8da399' },
    { id: 'avatar4', name: 'Companion IV', normalImg: 'assets/avatars/avatar4-normal.png', color: '#e08f7b' }
];

// All 14 Badges Matched 1-to-1 with Research-Backed Affirmations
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
]

function handleImgError(imgEl, color = '#8da399') {
    imgEl.onerror = null;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="${color}" opacity="0.25"/><circle cx="8" cy="8" r="4" fill="${color}"/></svg>`;
    imgEl.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

let pendingDestination = null;
let tempSelectedAvatar = localStorage.getItem('Kanso_avatar') || 'avatar1';

function handleFloatingBtnClick() {
    const savedAvatar = localStorage.getItem('Kanso_avatar')
    if (!savedAvatar) {
        pendingDestination = null;
        openAvatarPicker();
    } else {
        openBadgesModal();
    }
}

function handleActivityClick(event, destinationUrl) {
    const savedAvatar = localStorage.getItem('Kanso_avatar');
    if (!savedAvatar) {
        event.preventDefault();
        pendingDestination = destinationUrl;
        openAvatarPicker();
    }
}

function openAvatarPicker() {
    tempSelectedAvatar = localStorage.getItem('Kanso_avatar') || 'avatar1';
    renderAvatarPickerGrid();
    document.getElementById('avatar-picker-modal').classList.remove('hidden');
}

function closeAvatarPicker() {
    document.getElementById('avatar-picker-modal').classList.add('hidden');
    pendingDestination = null;
}

function selectAvatarOption(id) {
    tempSelectedAvatar = id;
    renderAvatarPickerGrid();
}

function renderAvatarPickerGrid() {
    const grid = document.getElementById('avatar-picker-grid');
    grid.innerHTML = avatars.map(av => {
        const isSelected = av.id === tempSelectedAvatar;
        return `
            <div onclick="selectAvatarOption('${av.id}')" class="avatar-option ${isSelected ? 'selected' : ''} bg-white dark:bg-gray-900 p-4 rounded-2xl border-2 border-earth-200 dark:border-gray-700 cursor-pointer transition-all flex flex-col items-center">
                <img src="${av.normalImg}" onerror="handleImgError(this, '${av.color}')" alt="${av.name}" class="w-16 h-16 object-contain pixel-art mb-2">
                <span class="text-sm font-medium text-sage-900 dark:text-gray-200">${av.name}</span>
                <span class="text-[11px] mt-1 ${isSelected ? 'text-sage-600 dark:text-sage-400 font-semibold' : 'text-earth-400'}">
                    ${isSelected ? 'Selected' : 'Select'}
                </span>
            </div>
        `;
    }).join('');
}

function confirmAvatarAndGo() {
    localStorage.setItem('Kanso_avatar', tempSelectedAvatar);
    updateFloatingButton();
    const target = pendingDestination;
    closeAvatarPicker();

    if (target) {
        window.location.href = target;
    } else {
        showToast('Companion chosen! Click your avatar anytime to view badges.');
    }
}

function updateFloatingButton() {
    const savedId = localStorage.getItem('Kanso_avatar');
    const btn = document.getElementById('floating-avatar-btn');
    const exclEl = document.getElementById('floating-exclamation');
    const imgEl = document.getElementById('floating-avatar-img');
    const lvlEl = document.getElementById('floating-level-badge');

    if (!savedId) {
        exclEl.classList.remove('hidden');
        imgEl.classList.add('hidden');
        lvlEl.classList.add('hidden');
        btn.title = "Choose your Avatar";
    } else {
        const av = avatars.find(a => a.id === savedId) || avatars[0];
        const level = localStorage.getItem('Kanso_level') || '1';

        exclEl.classList.add('hidden');
        imgEl.classList.remove('hidden');
        lvlEl.classList.remove('hidden');

        imgEl.onerror = () => handleImgError(imgEl, av.color);
        imgEl.src = av.normalImg;
        lvlEl.innerText = `Lv.${level}`;
        btn.title = "View Your Badges";
    }
}

function openBadgesModal() {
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

    document.getElementById('badges-modal').classList.remove('hidden');
}

function closeBadgesModal() {
    document.getElementById('badges-modal').classList.add('hidden');
}

function switchAvatarFromBadges() {
    closeBadgesModal();
    openAvatarPicker();
}

function showBadgeAffirmation(badgeId) {
    const badge = allBadges.find(b => b.id === badgeId);
    if (badge) {
        showToast(`${badge.name}: "${badge.affirmation}"`);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

    updateFloatingButton();
});