// 🔥 Scroll Reveal Animation
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();


// 🌟 Navbar blur on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('blur');
    } else {
        navbar.classList.remove('blur');
    }
});


// ✨ Mouse Glow Effect
document.addEventListener('mousemove', (e) => {
    const glow = document.querySelector('.hero-glow');
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});