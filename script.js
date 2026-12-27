document.addEventListener('DOMContentLoaded', () => {
    const themeSwitcher = document.getElementById('theme-switcher');
    const htmlElement = document.documentElement;
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    // --- Mobile Menu Toggle ---
    function closeMobileMenu() {
        if (!mobileMenuToggle || !mainNav) return;
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('mobile-open');
    }

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('mobile-open');
            mobileMenuToggle.classList.toggle('active', isOpen);
            mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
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

    // --- Theme Switching Logic ---
    const K_THEME_KEY = 'portfolio_theme_lofi_serenity';
    const K_LIGHT_THEME_CLASS = 'theme-serene-dawn';
    const K_DARK_THEME_CLASS = 'theme-quiet-night';

    let currentTheme = localStorage.getItem(K_THEME_KEY);
    if (!currentTheme) {
        const prefersDark =
            window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        currentTheme = prefersDark ? K_DARK_THEME_CLASS : K_LIGHT_THEME_CLASS;
    }

    function applyTheme(theme) {
        htmlElement.classList.remove(K_LIGHT_THEME_CLASS, K_DARK_THEME_CLASS);
        htmlElement.classList.add(theme);
        localStorage.setItem(K_THEME_KEY, theme);
        currentTheme = theme;
        if (themeSwitcher) {
            const isDark = theme === K_DARK_THEME_CLASS;
            themeSwitcher.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        }
    }

    if (themeSwitcher) {
        themeSwitcher.addEventListener('click', () => {
            applyTheme(
                currentTheme === K_DARK_THEME_CLASS ? K_LIGHT_THEME_CLASS : K_DARK_THEME_CLASS
            );
        });
    }

    applyTheme(currentTheme);
});
