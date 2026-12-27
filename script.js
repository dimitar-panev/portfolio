document.addEventListener('DOMContentLoaded', () => {
    const themeSwitcher = document.getElementById('theme-switcher');
    const htmlElement = document.documentElement;
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    // --- Mobile Menu ---
    function closeMobileMenu() {
        if (!mobileMenuToggle || !mainNav) return;
        mainNav.classList.remove('mobile-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.textContent = 'menu';
    }

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('mobile-open');
            mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
            mobileMenuToggle.textContent = isOpen ? 'close' : 'menu';
        });

        mainNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('click', (event) => {
            if (!mainNav.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                closeMobileMenu();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }

    // --- Theme Toggle (defaults to dark terminal) ---
    const K_THEME_KEY = 'portfolio_theme_terminal';
    const K_LIGHT = 'theme-serene-dawn';
    const K_DARK = 'theme-quiet-night';

    let currentTheme = localStorage.getItem(K_THEME_KEY) || K_DARK;

    function applyTheme(theme) {
        htmlElement.classList.remove(K_LIGHT, K_DARK);
        htmlElement.classList.add(theme);
        localStorage.setItem(K_THEME_KEY, theme);
        currentTheme = theme;
        if (themeSwitcher) {
            const isDark = theme === K_DARK;
            themeSwitcher.textContent = isDark ? 'light' : 'dark';
            themeSwitcher.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        }
    }

    if (themeSwitcher) {
        themeSwitcher.addEventListener('click', () => {
            applyTheme(currentTheme === K_DARK ? K_LIGHT : K_DARK);
        });
    }

    applyTheme(currentTheme);
});
