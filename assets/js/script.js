// Theme (dark by default, remembered in localStorage)
function setTheme(theme) {
    document.body.setAttribute('data-bs-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
    var btn = document.getElementById('switchTheme');
    if (btn) {
        btn.innerHTML = theme === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
    }
}
var currentTheme = 'dark';
try { currentTheme = localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch (e) {}
setTheme(currentTheme);
var themeBtn = document.getElementById('switchTheme');
if (themeBtn) {
    themeBtn.addEventListener('click', function () {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(currentTheme);
    });
}

// Scroll animations (skipped for reduced motion)
if (window.AOS && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    AOS.init({ once: true });
}

// Fixed header and back-to-top button
window.addEventListener('scroll', function () {
    var header = document.getElementById('header');
    var oc = document.getElementById('offcanvasNavbar');
    if (window.scrollY > 30 && !header.classList.contains('fixed-top')) {
        header.classList.add('fixed-top');
        oc.classList.add('fixedHeaderNavbar');
    } else if (window.scrollY <= 30 && header.classList.contains('fixed-top')) {
        header.classList.remove('fixed-top');
        oc.classList.remove('fixedHeaderNavbar');
    }
    var top = document.getElementById('backToTopButton');
    top.style.display = window.scrollY > 400 ? 'block' : 'none';
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
