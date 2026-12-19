// ---------- Mobile menu (hamburger) ----------
const menuBtn = document.getElementById('mobile-menu');
const menu = document.getElementById('navbar-menu');

function setMenu(open) {
    menu.classList.toggle('active', open);
    menuBtn.classList.toggle('is-active', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
    // close after tapping a link, or pressing Escape
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    // reset if the screen is resized back to desktop
    window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
}

// ---------- Partner ticker ----------
const track = document.querySelector('.ticker__track');

if (track) {
    // Swap each name for its logo once the file loads; keep the name if it doesn't exist yet.
    const useLogo = (el) => {
        const name = el.textContent.trim();
        const img = new Image();
        img.alt = name;
        img.decoding = 'async';
        img.onload = () => { el.textContent = ''; el.appendChild(img); el.title = name; };
        img.src = el.dataset.logo;
    };

    // Duplicate the list so the loop is seamless (copies hidden from screen readers and keyboard).
    Array.from(track.children).forEach(li => {
        const copy = li.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelectorAll('a').forEach(a => a.tabIndex = -1);
        track.appendChild(copy);
    });

    track.querySelectorAll('[data-logo]').forEach(useLogo);
}

// ---------- Gallery dots ----------
const slider = document.querySelector('.slider');
const dotsBox = document.querySelector('.slider-nav');

if (slider && dotsBox) {
    const slides = Array.from(slider.querySelectorAll('img'));
    const dots = slides.map((img, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Show photo ${i + 1}: ${img.alt}`);
        b.addEventListener('click', () =>
            slider.scrollTo({ left: img.offsetLeft - slider.offsetLeft, behavior: 'smooth' }));
        dotsBox.appendChild(b);
        return b;
    });

    // highlight the dot for the photo in view
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (en.isIntersecting) {
                const i = slides.indexOf(en.target);
                dots.forEach((d, j) => d.classList.toggle('active', i === j));
            }
        });
    }, { root: slider, threshold: 0.6 });
    slides.forEach(s => io.observe(s));
}
