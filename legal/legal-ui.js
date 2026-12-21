/* RieStudio Legal Pages UI Helper (Auto TOC + Scroll Spy + Logo Sync) */
(function () {
    'use strict';

    function slugify(text, idx) {
        const base = text
            .toLowerCase()
            .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
            .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        return base ? `sec-${base}` : `sec-${idx + 1}`;
    }

    function buildLegalToc() {
        const tocWrap = document.getElementById('legalTocBlock');
        const tocList = document.getElementById('legalTocList');
        const doc = document.querySelector('.legal-doc');
        if (!tocWrap || !tocList || !doc) return;

        const headings = [...doc.querySelectorAll('h2')].filter(h => h.textContent.trim().length > 0);
        if (headings.length < 2) {
            tocWrap.classList.remove('has-items');
            tocList.innerHTML = '';
            return;
        }

        tocWrap.classList.add('has-items');
        tocList.innerHTML = headings.map((h, i) => {
            if (!h.id) h.id = slugify(h.textContent.trim(), i);
            return `<li><a href="#${h.id}" data-toc-target="${h.id}">${h.textContent.trim()}</a></li>`;
        }).join('');

        const links = [...tocList.querySelectorAll('a')];
        const updateCurrent = () => {
            let currentId = headings[0].id;
            const offset = 140;
            for (const h of headings) {
                if (h.getBoundingClientRect().top <= offset) {
                    currentId = h.id;
                }
            }
            links.forEach(a => {
                a.classList.toggle('is-current', a.getAttribute('data-toc-target') === currentId);
            });
        };

        window.removeEventListener('scroll', window._legalTocScroll);
        window._legalTocScroll = updateCurrent;
        window.addEventListener('scroll', updateCurrent, { passive: true });
        updateCurrent();
    }

    function syncLegalLogo() {
        const navbarLogo = document.getElementById('navbarLogo');
        if (!navbarLogo) return;
        const isDark = document.documentElement.classList.contains('dark');
        navbarLogo.src = isDark
            ? '/assets/images/brand/riestudio-dark.png'
            : '/assets/images/brand/riestudio-light.png';
    }

    window.buildLegalToc = buildLegalToc;

    document.addEventListener('DOMContentLoaded', () => {
        syncLegalLogo();
        const origToggle = window.toggleTheme;
        if (typeof origToggle === 'function') {
            window.toggleTheme = function () {
                origToggle();
                syncLegalLogo();
            };
        }
        buildLegalToc();
    });
})();
