document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.toggle-nav');
    const navLinks = document.querySelector('.nav-links');
    const filterButtons = document.querySelectorAll('.jadwal-controls .btn');
    const jadwalItems = document.querySelectorAll('.jadwal-item');
    const testiCards = document.querySelectorAll('.testimoni-card');
    const prevBtn = document.querySelector('.testimoni-controls .prev');
    const nextBtn = document.querySelector('.testimoni-controls .next');
    const contactForm = document.querySelector('.kontak-form');
    const feedback = document.querySelector('.form-feedback');

    /* Navigasi responsif */
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    /* Filter jadwal */
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');

            const filter = button.dataset.filter;
            jadwalItems.forEach(item => {
                const type = item.dataset.type;
                if (filter === 'semua' || filter === type) {
                    item.style.display = 'flex';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });

    /* Slider testimoni */
    let currentIndex = 0;
    const showTestimonial = index => {
        testiCards.forEach((card, idx) => {
            card.classList.toggle('active', idx === index);
        });
    };

    const goToNext = () => {
        currentIndex = (currentIndex + 1) % testiCards.length;
        showTestimonial(currentIndex);
    };

    const goToPrev = () => {
        currentIndex = (currentIndex - 1 + testiCards.length) % testiCards.length;
        showTestimonial(currentIndex);
    };

    nextBtn.addEventListener('click', goToNext);
    prevBtn.addEventListener('click', goToPrev);
    setInterval(goToNext, 6000);

    /* Form kontak (dummy handler) */
    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        feedback.classList.remove('hidden');
        contactForm.reset();

        setTimeout(() => {
            feedback.classList.add('hidden');
        }, 4000);
    });
});
