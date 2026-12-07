function showToast(message, type = 'info') {
    const existing = document.getElementById('bytelens-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'bytelens-toast';

    const styles = {
        success: 'bg-emerald-900 border-emerald-700 text-emerald-50',
        error: 'bg-red-900 border-red-700 text-red-50',
        info: 'bg-neutral-900 border-neutral-700 text-stone-100',
        warning: 'bg-amber-900 border-amber-700 text-amber-50',
    };

    const icons = {
        success:
            '<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"/></svg>',
        error:
            '<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="M15 9l-6 6m0-6l6 6"/></svg>',
        info:
            '<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="M12 16v-4m0-4h.01"/></svg>',
        warning:
            '<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>',
    };

    toast.className = `fixed top-6 right-6 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-xl border text-sm font-medium shadow-xl ${styles[type] || styles.info} transform translate-x-full transition-transform duration-300 ease-out`;

    toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            toast.classList.remove('translate-x-full');
            toast.classList.add('translate-x-0');
        });
    });

    setTimeout(() => {
        toast.classList.remove('translate-x-0');
        toast.classList.add('translate-x-full');
        setTimeout(() => toast.remove(), 350);
    }, 3500);
}

function showModal(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    void modal.offsetWidth;
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
    });
    document.body.style.overflow = 'hidden';
}

function hideModal(modal) {
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 200);
    document.body.style.overflow = '';
}

window.ByteLens.showToast = showToast;
window.ByteLens.showModal = showModal;
window.ByteLens.hideModal = hideModal;
