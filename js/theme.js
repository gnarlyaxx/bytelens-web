(function () {
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    const sunIcon =
        '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">' +
        '<circle cx="12" cy="12" r="4" />' +
        '<path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />' +
        '</svg>';

    const moonIcon =
        '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">' +
        '<path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />' +
        '</svg>';

    function applyTheme(mode) {
        if (mode === 'light') {
            htmlEl.classList.remove('dark');
            themeToggle.innerHTML = moonIcon;
        } else {
            htmlEl.classList.add('dark');
            themeToggle.innerHTML = sunIcon;
        }
    }

    applyTheme(localStorage.getItem('bytelens-theme') === 'light' ? 'light' : 'dark');

    themeToggle.addEventListener('click', () => {
        const nextMode = htmlEl.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(nextMode);
        localStorage.setItem('bytelens-theme', nextMode);
    });
})();
