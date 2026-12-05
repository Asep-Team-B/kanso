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

let rawDeadlines = JSON.parse(localStorage.getItem('Kanso_deadlines')) || [];
let deadlines = rawDeadlines.map(d => ({
    id: d.id || Date.now().toString() + Math.random().toString(36).substr(2, 5),
    title: d.title,
    date: d.date,
    diff: d.diff ? parseInt(d.diff) : 1,
    finished: d.finished || false
}));

let currentEditId = null;

function openModal(isEdit = false, id = null) {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const modal = document.getElementById('tracker-modal');
    modal.classList.remove('hidden');

    if (isEdit && id) {
        currentEditId = id;
        const task = deadlines.find(d => d.id === id);
        document.getElementById('modal-title-text').innerText = isZh ? '編輯煩惱' : 'Edit Worry';
        document.getElementById('modal-submit-btn').innerText = isZh ? '儲存變更' : 'Save Changes';

        document.getElementById('deadline-title').value = task.title;
        document.getElementById('deadline-date').value = task.date;
        document.getElementById('deadline-diff').value = task.diff;
    } else {
        currentEditId = null;
        document.getElementById('modal-title-text').innerText = isZh ? '新增煩惱' : 'Add Worry';
        document.getElementById('modal-submit-btn').innerText = isZh ? '加入行事曆' : 'Add to Planner';

        document.getElementById('deadline-title').value = '';
        document.getElementById('deadline-date').valueAsDate = new Date();
        document.getElementById('deadline-diff').value = "1";
    }
}

function closeModal() {
    document.getElementById('tracker-modal').classList.add('hidden');
    currentEditId = null;
}

function saveDeadline() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const title = document.getElementById('deadline-title').value;
    const date = document.getElementById('deadline-date').value;
    const diff = parseInt(document.getElementById('deadline-diff').value);

    if (!title || !date) return showToast(isZh ? "請填寫完整資訊。" : "Please provide details.");

    if (currentEditId) {
        const index = deadlines.findIndex(d => d.id === currentEditId);
        if (index > -1) {
            deadlines[index].title = title;
            deadlines[index].date = date;
            deadlines[index].diff = diff;
        }
        showToast(isZh ? "已更新煩惱事項。" : "Worry updated.");
    } else {
        deadlines.push({
            id: Date.now().toString(),
            title,
            date,
            diff,
            finished: false
        });
        showToast(isZh ? "已加入安心日曆。" : "Added to tracker.");
    }

    localStorage.setItem('Kanso_deadlines', JSON.stringify(deadlines));
    closeModal();
    renderCalendar();
}

function toggleFinish(id) {
    const index = deadlines.findIndex(d => d.id === id);
    if (index > -1) {
        deadlines[index].finished = !deadlines[index].finished;
        localStorage.setItem('Kanso_deadlines', JSON.stringify(deadlines));
        renderCalendar();
    }
}

function deleteDeadline(id) {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    if (confirm(isZh ? "確定要刪除這項煩惱嗎？" : "Are you sure you want to delete this worry?")) {
        deadlines = deadlines.filter(d => d.id !== id);
        localStorage.setItem('Kanso_deadlines', JSON.stringify(deadlines));
        renderCalendar();
        showToast(isZh ? "已移除煩惱事項。" : "Worry removed.");
    }
}

function renderCalendar() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const grid = document.getElementById('calendar-grid');
    if (!grid) return;

    const aggregated = {};

    deadlines.forEach(d => {
        if (!aggregated[d.date]) aggregated[d.date] = [];
        aggregated[d.date].push(d);
    });

    const sortedDates = Object.keys(aggregated).sort();

    if (sortedDates.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 bg-white dark:bg-gray-800 rounded-3xl border border-earth-100 dark:border-gray-700 shadow-sm">
            <h3 class="text-xl text-sage-700 dark:text-sage-400 mb-2">${isZh ? '安心安全' : "You're Safe"}</h3>
            <p class="text-earth-500 dark:text-gray-400">${isZh ? '目前還沒有記錄任何煩惱喔。' : 'No worries tracked yet.'}</p>
        </div>`;
        return;
    }

    grid.innerHTML = sortedDates.map(date => {
        const tasks = aggregated[date];

        const activeTasks = tasks.filter(t => !t.finished);
        let lvl12 = 0, lvl34 = 0, lvl5 = 0;

        activeTasks.forEach(t => {
            if (t.diff <= 2) lvl12++;
            else if (t.diff <= 4) lvl34++;
            else lvl5++;
        });

        let statusColor, statusText, statusIcon;
        if (lvl5 >= 2) {
            statusColor = 'bg-terracotta-400 text-white dark:bg-red-900 dark:text-red-200 border-red-300';
            statusText = isZh ? "高壓警報" : "Dangerous";
            statusIcon = '<i class="ph ph-warning-octagon"></i>';
        } else if (lvl5 === 1 || lvl34 > 2 || lvl12 > 3) {
            statusColor = 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-200';
            statusText = isZh ? "壓力偏高" : "Thin Ice";
            statusIcon = '<i class="ph ph-warning"></i>';
        } else {
            statusColor = 'bg-sage-100 text-sage-900 dark:bg-sage-900 dark:text-sage-300';
            statusText = isZh ? "安心安全" : "You're Safe";
            statusIcon = '<i class="ph ph-shield-check"></i>';
        }

        const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString(
            isZh ? 'zh-TW' : 'en-US',
            { weekday: 'short', month: 'short', day: 'numeric' }
        );

        const taskHTML = tasks.map(t => `
            <li class="flex items-start justify-between gap-3 group p-2 -mx-2 rounded-xl hover:bg-earth-50 dark:hover:bg-gray-700 transition-colors">
                <div class="flex items-start gap-3 flex-1">
                    <button onclick="toggleFinish('${t.id}')" class="text-sage-500 hover:text-sage-700 mt-0.5 flex-shrink-0 transition-colors">
                        ${t.finished ? '<i class="ph-fill ph-check-circle text-xl text-sage-400"></i>' : '<i class="ph ph-circle text-xl"></i>'}
                    </button>
                    <div class="flex-1 ${t.finished ? 'line-through opacity-40' : ''}">
                        <span class="block text-earth-800 dark:text-gray-200">${t.title}</span>
                        <span class="text-[10px] uppercase font-bold tracking-wider text-earth-400 dark:text-gray-500">${isZh ? `難度 ${t.diff}` : `Level ${t.diff}`}</span>
                    </div>
                </div>
                <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="openModal(true, '${t.id}')" class="text-earth-400 hover:text-sage-600 transition-colors" title="${isZh ? '編輯' : 'Edit'}"><i class="ph ph-pencil text-lg"></i></button>
                    <button onclick="deleteDeadline('${t.id}')" class="text-earth-400 hover:text-terracotta-400 transition-colors" title="${isZh ? '刪除' : 'Delete'}"><i class="ph ph-trash text-lg"></i></button>
                </div>
            </li>
        `).join('');

        return `
            <div class="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-earth-100 dark:border-gray-700 shadow-sm flex flex-col h-full">
                <span class="text-sm font-medium text-earth-800 dark:text-gray-200 mb-3">${formattedDate}</span>
                <div class="${statusColor} text-xs font-semibold px-4 py-1.5 rounded-full w-max mb-5 flex items-center gap-1">
                    ${statusIcon} ${statusText}
                </div>
                <ul class="text-sm space-y-1 flex-1">
                    ${taskHTML}
                </ul>
            </div>
        `;
    }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

    renderCalendar();
});

window.onLanguageChange = function () {
    renderCalendar();
};
