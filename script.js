// ===== HAMBURGER MENU =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        hamburgerBtn.classList.toggle('active');
    });
}

// ===== SERVICES MENU =====
const items = document.querySelectorAll('.menu-item');
const text = document.getElementById('serviceText');
const image = document.getElementById('serviceImage');

items.forEach(item => {
    item.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        text.textContent = item.dataset.text;
        image.style.backgroundImage = `url('${item.dataset.image}')`;
    });
});

// ===== SCROLL TRIGGER (GSAP) =====
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".card").forEach((card, index) => {
    ScrollTrigger.create({
        trigger: ".card-container",
        start: "top 80%",
        once: true,
        onEnter: () => {
            setTimeout(() => {
                card.classList.add("animate__animated");
                card.classList.add("animate__fadeInUp");
            }, index * 100);
        }
    });
});
