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

let journalEntries = JSON.parse(localStorage.getItem('Kanso_vjournal')) || [];
let currentEditIndex = -1;
let currentPhotoBase64 = null;

function openModal(isEdit = false, index = -1) {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const modal = document.getElementById('journal-modal');
    modal.classList.remove('hidden');

    const labels = ['label-title', 'label-date', 'label-desc'];

    if (isEdit && index >= 0) {
        currentEditIndex = index;
        const entry = journalEntries[index];

        document.getElementById('modal-title-text').innerText = isZh ? '編輯日記' : 'Edit Entry';
        labels.forEach(id => document.getElementById(id).classList.remove('hidden'));

        document.getElementById('j-title').value = entry.title;
        document.getElementById('j-date').value = entry.date;
        document.getElementById('j-desc').value = entry.desc;

        if (entry.photo) {
            currentPhotoBase64 = entry.photo;
            document.getElementById('j-photo-preview').src = currentPhotoBase64;
            document.getElementById('j-photo-preview').classList.remove('hidden');
        } else {
            resetPhotoState();
        }
    } else {
        currentEditIndex = -1;
        document.getElementById('modal-title-text').innerText = isZh ? '新增日記' : 'New Entry';
        labels.forEach(id => document.getElementById(id).classList.add('hidden'));

        document.getElementById('j-title').value = '';
        const now = new Date();
        document.getElementById('j-date').value = now.toLocaleString();
        document.getElementById('j-desc').value = '';
        resetPhotoState();
    }
}

function resetPhotoState() {
    currentPhotoBase64 = null;
    document.getElementById('j-photo').value = '';
    document.getElementById('j-photo-preview').classList.add('hidden');
    document.getElementById('j-photo-preview').src = '';
}

function closeModal() {
    document.getElementById('journal-modal').classList.add('hidden');
    currentEditIndex = -1;
    resetPhotoState();
}

function saveJournal() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const title = document.getElementById('j-title').value;
    const date = document.getElementById('j-date').value;
    const desc = document.getElementById('j-desc').value;

    if (!title || !desc) return showToast(isZh ? "請填寫標題與內容。" : "Title and Description required.");

    const entryData = { title, date, desc, photo: currentPhotoBase64 };

    if (currentEditIndex >= 0) {
        journalEntries[currentEditIndex] = entryData;
        showToast(isZh ? "日記已成功更新。" : "Entry updated successfully.");
    } else {
        journalEntries.unshift(entryData);
        showToast(isZh ? "日記已儲存。" : "Entry saved.");
    }

    localStorage.setItem('Kanso_vjournal', JSON.stringify(journalEntries));
    closeModal();
    renderJournal();
}

function deleteEntry(index) {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    if (confirm(isZh ? "確定要刪除這則回憶嗎？" : "Are you sure you want to delete this memory?")) {
        journalEntries.splice(index, 1);
        localStorage.setItem('Kanso_vjournal', JSON.stringify(journalEntries));
        renderJournal();
        showToast(isZh ? "日記已刪除。" : "Entry deleted.");
    }
}

function renderJournal() {
    const isZh = (localStorage.getItem('kanso_lang') || 'en') === 'zh';
    const grid = document.getElementById('journal-grid');
    if (!grid) return;

    if (journalEntries.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center text-earth-500 py-10">${isZh ? '還沒有任何日記喔，寫下你的第一則回憶吧！' : 'No entries yet. Add your first memory.'}</div>`;
        return;
    }

    grid.innerHTML = journalEntries.map((e, idx) => `
        <div class="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-earth-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group relative overflow-hidden">
            ${e.photo ? `<div class="w-full h-40 mb-4 rounded-2xl overflow-hidden border border-earth-100 dark:border-gray-700"><img src="${e.photo}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Journal Photo"></div>` : ''}
            
            <h3 class="text-xl font-medium text-sage-900 dark:text-sage-300 mb-1">${e.title}</h3>
            <span class="text-xs text-earth-400 dark:text-gray-500 mb-4 block">${e.date}</span>
            <p class="text-earth-700 dark:text-gray-300 text-sm flex-1 ${e.photo ? 'line-clamp-2' : 'line-clamp-5'}">${e.desc}</p>
            
            <div class="mt-4 pt-4 border-t border-earth-100 dark:border-gray-700 flex justify-between items-center text-xs font-medium">
                <button class="text-sage-600 dark:text-sage-400 hover:text-sage-800 transition-colors">${isZh ? '查看更多 +' : 'See More +'}</button>
                <div class="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="openModal(true, ${idx})" class="text-earth-500 hover:text-sage-700 transition-colors flex items-center gap-1"><i class="ph ph-pencil"></i> ${isZh ? '編輯' : 'Edit'}</button>
                    <button onclick="deleteEntry(${idx})" class="text-earth-400 hover:text-terracotta-400 transition-colors flex items-center gap-1"><i class="ph ph-trash"></i> ${isZh ? '刪除' : 'Delete'}</button>
                </div>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

    const photoInput = document.getElementById('j-photo');
    if (photoInput) {
        photoInput.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (evt) {
                    currentPhotoBase64 = evt.target.result;
                    const preview = document.getElementById('j-photo-preview');
                    preview.src = currentPhotoBase64;
                    preview.classList.remove('hidden');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    renderJournal();
});

window.onLanguageChange = function () {
    renderJournal();
};
