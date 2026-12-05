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

const prompts = {
    en: [
        "What went well today, what felt challenging, and what did I learn from it?",
        "What is a small detail in your current environment you haven't noticed before?",
        "If your current mood was a weather pattern, what would it be?",
        "What is a tiny expectation you can let go of right now?",
        "Who is someone you appreciate but haven't told recently?",
        "What is one thing your body is asking for right now—water, rest, stretch, or fresh air?"
    ],
    zh: [
        "今天有什麼事情進行得很順利、什麼讓你覺得有挑戰性，而你又從中學到了什麼？",
        "你現在所處的環境中，有哪個以前從未注意過的小細節？",
        "如果你現在的心情是一種天氣型態，它會是什麼樣子？",
        "此時此刻，有哪一個小小的期待是你可以暫時放下的？",
        "有哪一位你很感謝的人，但最近還沒向對方說出口？",
        "你的身體現在最需要哪一件事——喝水、休息、伸展，還是呼吸新鮮空氣？"
    ]
};

const avatars = {
    en: [
        { id: 'avatar1', name: 'Companion I', normalImg: 'assets/avatars/avatar1-normal.png', color: '#b39ddb' },
        { id: 'avatar2', name: 'Companion II', normalImg: 'assets/avatars/avatar2-normal.png', color: '#4fc3f7' },
        { id: 'avatar3', name: 'Companion III', normalImg: 'assets/avatars/avatar3-normal.png', color: '#8da399' },
        { id: 'avatar4', name: 'Companion IV', normalImg: 'assets/avatars/avatar4-normal.png', color: '#e08f7b' }
    ],
    zh: [
        { id: 'avatar1', name: '同伴 1', normalImg: 'assets/avatars/avatar1-normal.png', color: '#b39ddb' },
        { id: 'avatar2', name: '同伴 2', normalImg: 'assets/avatars/avatar2-normal.png', color: '#4fc3f7' },
        { id: 'avatar3', name: '同伴 3', normalImg: 'assets/avatars/avatar3-normal.png', color: '#8da399' },
        { id: 'avatar4', name: '同伴 4', normalImg: 'assets/avatars/avatar4-normal.png', color: '#e08f7b' }
    ]
};

const allBadges = {
    en: [
        { id: 'folder-stars', name: 'Starry Folder', rarity: '75%', weight: 75, img: 'assets/badges/folder-stars.png', affirmation: 'Testing yourself instead of re-reading notes forces synaptic branching. Active struggle builds long-term memory twice as fast.' },
        { id: 'folder-ice', name: 'Clear RAM Folder', rarity: '75%', weight: 75, img: 'assets/badges/folder-ice.png', affirmation: 'Our working memory can only hold about 4 items at once. Closing extra tabs isn\'t quitting; it\'s clearing your mental RAM.' },
        { id: 'folder-bee', name: 'Busy Bee Folder', rarity: '75%', weight: 75, img: 'assets/badges/folder-bee.png', affirmation: 'Switching between different problem types prevents autopilot and helps your brain spot underlying patterns. Keep buzzing.' },
        { id: 'sprout', name: 'Neural Sprout', rarity: '30%', weight: 30, img: 'assets/badges/sprout.png', affirmation: 'Your brain physically grows new neural connections when you encounter difficult mistakes. Confusion is literally your mind expanding.' },
        { id: 'sneaker', name: 'BDNF Walker', rarity: '30%', weight: 30, img: 'assets/badges/sneaker.png', affirmation: 'A 10-minute walk floods your hippocampus with BDNF, the protein responsible for growing new brain cells and improving memory retention.' },
        { id: 'house', name: 'Rest Cottage', rarity: '30%', weight: 30, img: 'assets/badges/house.png', affirmation: 'Chronic high stress triggers the amygdala, shutting down creative problem-solving. Securing your downtime is a biological necessity.' },
        { id: 'yinyang', name: '90-Min Rhythm', rarity: '30%', weight: 30, img: 'assets/badges/yinyang.png', affirmation: 'Human focus naturally peaks in 90-minute blocks before requiring recovery. Ignoring your body\'s rhythm leads to diminishing returns.' },
        { id: 'open-book', name: 'Spacing Curve', rarity: '30%', weight: 30, img: 'assets/badges/open-book.png', affirmation: 'Reviewing material just as you start to forget it permanently upgrades your neural pathways. Spacing beats cramming every single time.' },
        { id: 'sun', name: 'Circadian Sun', rarity: '15%', weight: 15, img: 'assets/badges/sun.png', affirmation: 'Getting early sunlight exposure sets your circadian clock, regulating melatonin production so you sleep deeper when night arrives.' },
        { id: 'key', name: 'Gestalt Lock', rarity: '15%', weight: 15, img: 'assets/badges/key.png', affirmation: 'Aha moments require a sudden shift in neural perspective. If you\'re stuck, the fastest key is stepping away to let your subconscious untangle it.' },
        { id: 'energy-drink', name: 'Adenosine Mask', rarity: '15%', weight: 15, img: 'assets/badges/energy-drink.png', affirmation: 'Caffeine only blocks sleep pressure chemicals temporarily; it doesn\'t replace rest. When the crash hits, your brain needs actual offline time.' },
        { id: 'pawn', name: 'Metacognitive Move', rarity: '15%', weight: 15, img: 'assets/badges/pawn.png', affirmation: 'Being strategic means planning your recovery schedule before you\'re forced into burnout. You are managing your energy like an asset.' },
        { id: 'wings-white', name: 'Daydream Wings', rarity: '5%', weight: 5, img: 'assets/badges/wings-white.png', affirmation: 'When you daydream or step away, your brain\'s Default Mode Network turns on to solve complex problems in the background.' },
        { id: 'wings-blue', name: 'Vagal Reset', rarity: '5%', weight: 5, img: 'assets/badges/wings-blue.png', affirmation: 'Taking three slow, deep exhales activates your vagus nerve, immediately dropping your heart rate and lowering cognitive panic.' }
    ],
    zh: [
        { id: 'folder-stars', name: '星空資料夾', rarity: '75%', weight: 75, img: 'assets/badges/folder-stars.png', affirmation: '透過自我測驗（而非反覆重讀筆記）來學習，能促使神經突觸產生分支。這種「主動思考」的過程，能讓長期記憶的形成速度提升至原來的兩倍。' },
        { id: 'folder-ice', name: '清除記憶體資料夾', rarity: '75%', weight: 75, img: 'assets/badges/folder-ice.png', affirmation: '我們的工作記憶一次只能容納大約 4 個項目。關閉多餘的分頁並不是「放棄」，而是在清理你大腦的「記憶體」。' },
        { id: 'folder-bee', name: '忙碌小蜜蜂資料夾', rarity: '75%', weight: 75, img: 'assets/badges/folder-bee.png', affirmation: '在不同類型的問題之間切換，可以避免陷入「自動駕駛」模式，並幫助大腦發現背後的規律。繼續保持活躍吧！' },
        { id: 'sprout', name: '神經萌芽', rarity: '30%', weight: 30, img: 'assets/badges/sprout.png', affirmation: '當你遇到棘手的錯誤時，你的大腦會實質地生長出新的神經連結。困惑，從字面意義上來說，就是你思維正在擴張。' },
        { id: 'sneaker', name: 'BDNF 步行者', rarity: '30%', weight: 30, img: 'assets/badges/sneaker.png', affirmation: '步行 10 分鐘，就能讓你的海馬迴充滿 BDNF——這是一種負責生長新腦細胞並提升記憶保留能力的蛋白質。' },
        { id: 'house', name: '休憩小屋', rarity: '30%', weight: 30, img: 'assets/badges/house.png', affirmation: '長期處於高壓狀態會觸發杏仁核，進而阻斷創造性解決問題的能力。確保自己擁有休息時間，是生理上的必要需求。' },
        { id: 'yinyang', name: '90 分鐘節律', rarity: '30%', weight: 30, img: 'assets/badges/yinyang.png', affirmation: '人類的專注力通常以 90 分鐘為一個週期達到高峰，隨後便需要恢復。若忽視身體的這項節律，只會導致效率遞減。' },
        { id: 'open-book', name: '間隔曲線', rarity: '30%', weight: 30, img: 'assets/badges/open-book.png', affirmation: '在快要遺忘內容時進行複習，能從根本上強化你的神經路徑。無論何時，分散複習的效果都遠勝於臨時抱佛腳。' },
        { id: 'sun', name: '晝夜之陽', rarity: '15%', weight: 15, img: 'assets/badges/sun.png', affirmation: '在早晨接觸陽光有助於設定生理時鐘，調節褪黑激素的分泌，讓你在夜間獲得更深沉的睡眠。' },
        { id: 'key', name: '完形鎖匙', rarity: '15%', weight: 15, img: 'assets/badges/key.png', affirmation: '「頓悟」時刻需要神經層面的視角發生轉變。如果陷入僵局，最快的解方就是暫時抽身，讓潛意識去理清頭緒。' },
        { id: 'energy-drink', name: '腺苷面具', rarity: '15%', weight: 15, img: 'assets/badges/energy-drink.png', affirmation: '咖啡因只是暫時阻斷引發睡意的化學物質，並不能取代休息。當藥效退去後，你的大腦需要真正的離線休息時間。' },
        { id: 'pawn', name: '後設認知策略', rarity: '15%', weight: 15, img: 'assets/badges/pawn.png', affirmation: '採取策略性做法，意味著要在被迫陷入「倦怠」之前，就提前規劃好恢復行程。你要像管理資產一樣管理自己的精力。' },
        { id: 'wings-white', name: '白日夢之翼', rarity: '5%', weight: 5, img: 'assets/badges/wings-white.png', affirmation: '當你做白日夢或暫時抽離手邊任務時，大腦的「預設模式網絡」便會啟動，在背景協助解決複雜問題。' },
        { id: 'wings-blue', name: '迷走神經重置', rarity: '5%', weight: 5, img: 'assets/badges/wings-blue.png', affirmation: '進行三次緩慢而深長的吐氣，能夠啟動迷走神經，立刻降低心率並減輕認知層面的恐慌感。' }
    ]
};

function getActivePrompts() {
    const lang = localStorage.getItem('kanso_lang') || 'en';
    return prompts[lang] || prompts.en;
}

function getActiveAvatars() {
    const lang = localStorage.getItem('kanso_lang') || 'en';
    return avatars[lang] || avatars.en;
}

function getActiveBadges() {
    const lang = localStorage.getItem('kanso_lang') || 'en';
    return allBadges[lang] || allBadges.en;
}

let currentPromptIndex = 0;

function handleImgError(imgEl, color = '#8da399') {
    imgEl.onerror = null;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="${color}" opacity="0.25"/><circle cx="8" cy="8" r="4" fill="${color}"/></svg>`;
    imgEl.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function renderCurrentPrompt() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const todayStr = new Date().toDateString();
    const lastReflected = localStorage.getItem('Kanso_last_reflection');
    const textEl = document.getElementById('prompt-text');
    if (!textEl) return;

    if (lastReflected === todayStr) {
        textEl.innerText = isZh
            ? "你今天已經完成每日反思囉，明天再來抽一張吧！"
            : "You’ve done your daily reflection for today, come back tomorrow for another";
        document.getElementById('reflection-form').classList.add('hidden');
        document.getElementById('locked-actions').classList.remove('hidden');
    } else {
        const list = getActivePrompts();
        textEl.innerText = list[currentPromptIndex] || list[0];
    }
}

function shufflePrompt() {
    const list = getActivePrompts();
    const textEl = document.getElementById('prompt-text');
    let nextIndex;
    do {
        nextIndex = Math.floor(Math.random() * list.length);
    } while (nextIndex === currentPromptIndex && list.length > 1);

    currentPromptIndex = nextIndex;
    textEl.style.opacity = 0;
    setTimeout(() => {
        textEl.innerText = list[currentPromptIndex];
        textEl.style.transition = 'opacity 0.3s';
        textEl.style.opacity = 1;
    }, 250);
}

function saveReflection() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const text = document.getElementById('reflection-input').value.trim();
    const promptUsed = document.getElementById('prompt-text').innerText;
    if (!text) return showToast(isZh ? "請先寫下一段簡短的反思。" : "Please write a short reflection first.");

    const journalEntries = JSON.parse(localStorage.getItem('Kanso_vjournal')) || [];
    journalEntries.unshift({
        title: isZh ? "每日反思" : "Daily Reflection",
        date: new Date().toLocaleString(),
        desc: isZh ? `題目：「${promptUsed}」\n\n${text}` : `Prompt: "${promptUsed}"\n\n${text}`
    });
    localStorage.setItem('Kanso_vjournal', JSON.stringify(journalEntries));

    localStorage.setItem('Kanso_last_reflection', new Date().toDateString());

    const currentLevel = parseInt(localStorage.getItem('Kanso_level')) || 1;
    localStorage.setItem('Kanso_level', (currentLevel + 1).toString());

    window.location.href = "Game.html";
}

function updateFloatingAvatar() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const savedId = localStorage.getItem('Kanso_avatar') || 'avatar1';
    const activeAvatars = getActiveAvatars();
    const av = activeAvatars.find(a => a.id === savedId) || activeAvatars[0];
    const level = localStorage.getItem('Kanso_level') || '1';

    const btn = document.getElementById('floating-avatar-btn');
    if (btn) btn.title = isZh ? "查看你的徽章" : "View Your Badges";

    const imgEl = document.getElementById('floating-avatar-img');
    if (imgEl) {
        imgEl.onerror = () => handleImgError(imgEl, av.color);
        imgEl.src = av.normalImg;
    }
    const lvlEl = document.getElementById('floating-level-badge');
    if (lvlEl) lvlEl.innerText = isZh ? `${level} 級` : `Lv.${level}`;
}

function openBadgesModal() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const modal = document.getElementById('badges-modal');
    if (!modal) return;

    const activeBadges = getActiveBadges();
    const unlockedIds = JSON.parse(localStorage.getItem('Kanso_badges')) || [];
    const level = localStorage.getItem('Kanso_level') || '1';

    document.getElementById('badges-level-tag').innerText = isZh ? `等級 ${level}` : `Level ${level}`;
    document.getElementById('badges-progress-text').innerText = isZh
        ? `已解鎖 ${unlockedIds.length} / ${activeBadges.length} 個徽章。點擊已解鎖的徽章來閱讀專屬肯定語！`
        : `Unlocked ${unlockedIds.length} of ${activeBadges.length} badges. Tap an unlocked badge to read its affirmation!`;

    const grid = document.getElementById('badges-grid');
    grid.innerHTML = activeBadges.map(badge => {
        const isUnlocked = unlockedIds.includes(badge.id);
        const lockedMsg = isZh ? '每天持續反思即可解鎖這個徽章！' : 'Keep reflecting daily to unlock this badge!';
        return `
            <div onclick="${isUnlocked ? `showBadgeAffirmation('${badge.id}')` : `showToast('${lockedMsg}')`}" 
                 class="bg-white dark:bg-gray-900 p-4 rounded-2xl border ${isUnlocked ? 'border-sage-300 dark:border-sage-600 cursor-pointer hover:shadow-md' : 'border-earth-100 dark:border-gray-700 opacity-75'} flex flex-col items-center text-center transition-all">
                <div class="w-16 h-16 flex items-center justify-center mb-2">
                    <img src="${badge.img}" onerror="handleImgError(this, '#8da399')" alt="${badge.name}" class="w-14 h-14 object-contain pixel-art ${isUnlocked ? '' : 'badge-locked'}">
                </div>
                <span class="text-xs font-medium text-sage-900 dark:text-gray-200 line-clamp-1">${isUnlocked ? badge.name : '???'}</span>
                <span class="text-[10px] text-earth-400 mt-1">${isZh ? `${badge.rarity} 機率` : `${badge.rarity} Chance`}</span>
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
    const badge = getActiveBadges().find(b => b.id === badgeId);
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

    renderCurrentPrompt();
    updateFloatingAvatar();
});

window.onLanguageChange = function () {
    renderCurrentPrompt();
    updateFloatingAvatar();
    const modal = document.getElementById('badges-modal');
    if (modal && !modal.classList.contains('hidden')) {
        openBadgesModal();
    }
};
