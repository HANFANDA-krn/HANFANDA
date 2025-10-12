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

    /* Navigasi responsive */
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        navToggle.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    /* Filter Jadwal */
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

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

    /* Slider Testimoni */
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

    // Auto-play setiap 6 detik
    setInterval(goToNext, 6000);

    /* Form Kontak (dummy handler) */
    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        feedback.classList.remove('hidden');
        contactForm.reset();

        setTimeout(() => {
            feedback.classList.add('hidden');
        }, 4000);
    });
});
