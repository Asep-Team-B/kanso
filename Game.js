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

const badgePool = {
    en: [
        { id: 'folder-stars', name: 'Starry Folder', rarity: '75%', weight: 75, img: 'assets/badges/folder-stars.png', affirmation: "Testing yourself instead of re-reading notes forces synaptic branching. Active struggle builds long-term memory twice as fast." },
        { id: 'folder-ice', name: 'Clear RAM Folder', rarity: '75%', weight: 75, img: 'assets/badges/folder-ice.png', affirmation: "Our working memory can only hold about 4 items at once. Closing extra tabs isn't quitting; it's clearing your mental RAM." },
        { id: 'folder-bee', name: 'Busy Bee Folder', rarity: '75%', weight: 75, img: 'assets/badges/folder-bee.png', affirmation: "Switching between different problem types prevents autopilot and helps your brain spot underlying patterns. Keep buzzing." },
        { id: 'sprout', name: 'Neural Sprout', rarity: '30%', weight: 30, img: 'assets/badges/sprout.png', affirmation: "Your brain physically grows new neural connections when you encounter difficult mistakes. Confusion is literally your mind expanding." },
        { id: 'sneaker', name: 'BDNF Walker', rarity: '30%', weight: 30, img: 'assets/badges/sneaker.png', affirmation: "A 10-minute walk floods your hippocampus with BDNF, the protein responsible for growing new brain cells and improving memory retention." },
        { id: 'house', name: 'Rest Cottage', rarity: '30%', weight: 30, img: 'assets/badges/house.png', affirmation: "Chronic high stress triggers the amygdala, shutting down creative problem-solving. Securing your downtime is a biological necessity." },
        { id: 'yinyang', name: '90-Min Rhythm', rarity: '30%', weight: 30, img: 'assets/badges/yinyang.png', affirmation: "Human focus naturally peaks in 90-minute blocks before requiring recovery. Ignoring your body's rhythm leads to diminishing returns." },
        { id: 'open-book', name: 'Spacing Curve', rarity: '30%', weight: 30, img: 'assets/badges/open-book.png', affirmation: "Reviewing material just as you start to forget it permanently upgrades your neural pathways. Spacing beats cramming every single time." },
        { id: 'sun', name: 'Circadian Sun', rarity: '15%', weight: 15, img: 'assets/badges/sun.png', affirmation: "Getting early sunlight exposure sets your circadian clock, regulating melatonin production so you sleep deeper when night arrives." },
        { id: 'key', name: 'Gestalt Lock', rarity: '15%', weight: 15, img: 'assets/badges/key.png', affirmation: "Aha moments require a sudden shift in neural perspective. If you're stuck, the fastest key is stepping away to let your subconscious untangle it." },
        { id: 'energy-drink', name: 'Adenosine Mask', rarity: '15%', weight: 15, img: 'assets/badges/energy-drink.png', affirmation: "Caffeine only blocks sleep pressure chemicals temporarily; it doesn't replace rest. When the crash hits, your brain needs actual offline time." },
        { id: 'pawn', name: 'Metacognitive Move', rarity: '15%', weight: 15, img: 'assets/badges/pawn.png', affirmation: "Being strategic means planning your recovery schedule before you're forced into burnout. You are managing your energy like an asset." },
        { id: 'wings-white', name: 'Daydream Wings', rarity: '5%', weight: 5, img: 'assets/badges/wings-white.png', affirmation: "When you daydream or step away, your brain's Default Mode Network turns on to solve complex problems in the background." },
        { id: 'wings-blue', name: 'Vagal Reset', rarity: '5%', weight: 5, img: 'assets/badges/wings-blue.png', affirmation: "Taking three slow, deep exhales activates your vagus nerve, immediately dropping your heart rate and lowering cognitive panic." }
    ],
    zh: [
        { id: 'folder-stars', name: '星空資料夾', rarity: '75%', weight: 75, img: 'assets/badges/folder-stars.png', affirmation: "透過自我測驗（而非反覆重讀筆記）來學習，能促使神經突觸產生分支。這種「主動思考」的過程，能讓長期記憶的形成速度提升至原來的兩倍。" },
        { id: 'folder-ice', name: '清除記憶體資料夾', rarity: '75%', weight: 75, img: 'assets/badges/folder-ice.png', affirmation: "我們的工作記憶一次只能容納大約 4 個項目。關閉多餘的分頁並不是「放棄」，而是在清理你大腦的「記憶體」。" },
        { id: 'folder-bee', name: '忙碌小蜜蜂資料夾', rarity: '75%', weight: 75, img: 'assets/badges/folder-bee.png', affirmation: "在不同類型的問題之間切換，可以避免陷入「自動駕駛」模式，並幫助大腦發現背後的規律。繼續保持活躍吧！" },
        { id: 'sprout', name: '神經萌芽', rarity: '30%', weight: 30, img: 'assets/badges/sprout.png', affirmation: "當你遇到棘手的錯誤時，你的大腦會實質地生長出新的神經連結。困惑，從字面意義上來說，就是你思維正在擴張。" },
        { id: 'sneaker', name: 'BDNF 步行者', rarity: '30%', weight: 30, img: 'assets/badges/sneaker.png', affirmation: "步行 10 分鐘，就能讓你的海馬迴充滿 BDNF——這是一種負責生長新腦細胞並提升記憶保留能力的蛋白質。" },
        { id: 'house', name: '休憩小屋', rarity: '30%', weight: 30, img: 'assets/badges/house.png', affirmation: "長期處於高壓狀態會觸發杏仁核，進而阻斷創造性解決問題的能力。確保自己擁有休息時間，是生理上的必要需求。" },
        { id: 'yinyang', name: '90 分鐘節律', rarity: '30%', weight: 30, img: 'assets/badges/yinyang.png', affirmation: "人類的專注力通常以 90 分鐘為一個週期達到高峰，隨後便需要恢復。若忽視身體的這項節律，只會導致效率遞減。" },
        { id: 'open-book', name: '間隔曲線', rarity: '30%', weight: 30, img: 'assets/badges/open-book.png', affirmation: "在快要遺忘內容時進行複習，能從根本上強化你的神經路徑。無論何時，分散複習的效果都遠勝於臨時抱佛腳。" },
        { id: 'sun', name: '晝夜之陽', rarity: '15%', weight: 15, img: 'assets/badges/sun.png', affirmation: "在早晨接觸陽光有助於設定生理時鐘，調節褪黑激素的分泌，讓你在夜間獲得更深沉的睡眠。" },
        { id: 'key', name: '完形鎖匙', rarity: '15%', weight: 15, img: 'assets/badges/key.png', affirmation: "「頓悟」時刻需要神經層面的視角發生轉變。如果陷入僵局，最快的解方就是暫時抽身，讓潛意識去理清頭緒。" },
        { id: 'energy-drink', name: '腺苷面具', rarity: '15%', weight: 15, img: 'assets/badges/energy-drink.png', affirmation: "咖啡因只是暫時阻斷引發睡意的化學物質，並不能取代休息。當藥效退去後，你的大腦需要真正的離線休息時間。" },
        { id: 'pawn', name: '後設認知策略', rarity: '15%', weight: 15, img: 'assets/badges/pawn.png', affirmation: "採取策略性做法，意味著要在被迫陷入「倦怠」之前，就提前規劃好恢復行程。你要像管理資產一樣管理自己的精力。" },
        { id: 'wings-white', name: '白日夢之翼', rarity: '5%', weight: 5, img: 'assets/badges/wings-white.png', affirmation: "當你做白日夢或暫時抽離手邊任務時，大腦的「預設模式網絡」便會啟動，在背景協助解決複雜問題。" },
        { id: 'wings-blue', name: '迷走神經重置', rarity: '5%', weight: 5, img: 'assets/badges/wings-blue.png', affirmation: "進行三次緩慢而深長的吐氣，能夠啟動迷走神經，立刻降低心率並減輕認知層面的恐慌感。" }
    ]
};

function getActiveBadgePool() {
    const lang = localStorage.getItem('kanso_lang') || 'en';
    return badgePool[lang] || badgePool.en;
}

function handleImgError(imgEl, color = '#8da399', isStarry = false) {
    if (!imgEl) return;
    imgEl.onerror = null;
    const eyeColor = isStarry ? '%23ffd54f' : '%233a322d';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="${color}" opacity="0.25"/><rect x="4" y="4" width="8" height="8" fill="%23f5d0b5"/><rect x="5" y="7" width="2" height="2" fill="${eyeColor}"/><rect x="9" y="7" width="2" height="2" fill="${eyeColor}"/></svg>`;
    imgEl.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function rollWeightedBadge() {
    const pool = getActiveBadgePool();
    const totalWeight = pool.reduce((sum, b) => sum + b.weight, 0);
    let random = Math.random() * totalWeight;
    for (const badge of pool) {
        if (random < badge.weight) return badge;
        random -= badge.weight;
    }
    return pool[0];
}

let activeBadgeId = null;

function renderRewardText() {
    if (!activeBadgeId) return;
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const pool = getActiveBadgePool();
    const activeBadge = pool.find(b => b.id === activeBadgeId) || pool[0];

    const level = localStorage.getItem('Kanso_level') || '2';
    const levelPill = document.getElementById('new-level-pill');
    const badgeName = document.getElementById('reward-badge-name');
    const badgeRarity = document.getElementById('reward-badge-rarity');
    const affirmationText = document.getElementById('affirmation-text');
    const badgeImgEl = document.getElementById('reward-badge-img');

    if (levelPill) levelPill.innerText = isZh ? `等級 ${level}` : `Level ${level}`;
    if (badgeName) badgeName.innerText = activeBadge.name;
    if (badgeRarity) badgeRarity.innerText = isZh ? `${activeBadge.rarity} 機率` : `${activeBadge.rarity} Chance`;
    if (affirmationText) affirmationText.innerText = `"${activeBadge.affirmation}"`;

    if (badgeImgEl) {
        badgeImgEl.onerror = () => handleImgError(badgeImgEl, '#e08f7b', true);
        badgeImgEl.src = activeBadge.img;
    }
}

function initReward() {
    const rolled = rollWeightedBadge();
    activeBadgeId = rolled.id;

    const unlocked = JSON.parse(localStorage.getItem('Kanso_badges')) || [];
    if (!unlocked.includes(activeBadgeId)) {
        unlocked.push(activeBadgeId);
        localStorage.setItem('Kanso_badges', JSON.stringify(unlocked));
    }

    renderRewardText();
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

window.onLanguageChange = function () {
    renderRewardText();
};
