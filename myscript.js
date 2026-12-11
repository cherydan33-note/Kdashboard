(function () {
    'use strict';

    // ---------- Модальное окно ----------
    var openBtn  = document.getElementById('myButton');
    var modal    = document.getElementById('myModal');
    var closeBtn = document.getElementById('myClose');
    var lastFocused = null;

    function openModal() {
        lastFocused = document.activeElement;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        if (lastFocused) {
            lastFocused.focus();
        }
    }

    if (openBtn && modal && closeBtn) {
        openBtn.addEventListener('click', openModal);
        closeBtn.addEventListener('click', closeModal);

        // Клик по затемнённой подложке (но не по самому окну)
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Esc закрывает окно
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) {
                closeModal();
            }
        });

        // Фокус не уходит за пределы открытого окна (Tab / Shift+Tab)
        modal.addEventListener('keydown', function (e) {
            if (e.key !== 'Tab') {
                return;
            }
            var focusable = modal.querySelectorAll('button, input, textarea, a[href]');
            var first = focusable[0];
            var last = focusable[focusable.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });
    }

    // ---------- Тёмная тема ----------
    // Начальная тема уже выставлена скриптом в <head> (из localStorage или системных настроек).
    var root = document.documentElement;
    var themeBtn = document.getElementById('themeToggle');

    function applyTheme(theme, save) {
        root.setAttribute('data-theme', theme);
        if (themeBtn) {
            themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
        }
        if (save) {
            try { localStorage.setItem('theme', theme); } catch (e) {}
        }
    }

    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
        });
    }

    // Если пользователь сам тему не выбирал — следуем за системной
    if (window.matchMedia) {
        var media = window.matchMedia('(prefers-color-scheme: dark)');
        var onSystemChange = function (e) {
            var saved = null;
            try { saved = localStorage.getItem('theme'); } catch (err) {}
            if (!saved) {
                applyTheme(e.matches ? 'dark' : 'light', false);
            }
        };
        if (media.addEventListener) {
            media.addEventListener('change', onSystemChange);
        }
    }

    // ---------- Формы ----------
    // Браузер сам проверит required / type="email" до события submit.
    var forms = document.querySelectorAll('form');

    Array.prototype.forEach.call(forms, function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // TODO: заменить на реальную отправку, например:
            // fetch('/api/feedback', { method: 'POST', body: new FormData(form) })
            var status = form.querySelector('.form_status');
            form.reset();
            if (status) {
                status.textContent = 'Спасибо! Сообщение отправлено.';
            }
        });
    });

    // ---------- Галерея lightzoom (jQuery-плагин) ----------
    if (window.jQuery && window.jQuery.fn.lightzoom) {
        window.jQuery('.lightzoom').lightzoom({
            speed: 400,
            viewTitle: true,
            isOverlayClickClosing: true
        });
    }
})();
