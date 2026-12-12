// Shared behaviour for every page: theme, mobile menu, reveal-on-scroll, footer year.
(function () {
    const body = document.body;
    const favicon = document.getElementById('favicon');
    const themeBtn = document.getElementById('themeToggle');

    function applyTheme(dark, save) {
        body.classList.toggle('dark', dark);
        if (favicon) favicon.href = dark ? 'PhotosAndVideos/DarkFavicon.png' : 'PhotosAndVideos/favicon.png';
        if (themeBtn) {
            themeBtn.setAttribute('aria-pressed', String(dark));
            themeBtn.querySelector('i').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            themeBtn.querySelector('span').textContent = dark ? 'Light mode' : 'Dark mode';
        }
        if (save) localStorage.setItem('theme', dark ? 'dark' : 'light');
    }

    // Saved choice first, otherwise follow the visitor's system setting.
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved ? saved === 'dark' : prefersDark, false);
    if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(!body.classList.contains('dark'), true));

    // Mobile menu
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
            navToggle.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
        navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.querySelector('i').className = 'fa-solid fa-bars';
        }));
    }

    // Fade sections in as they scroll into view
    const items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
        }, { threshold: 0.12 });
        items.forEach(el => io.observe(el));
    } else {
        items.forEach(el => el.classList.add('in'));
    }

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
