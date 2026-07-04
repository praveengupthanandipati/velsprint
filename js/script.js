document.addEventListener('DOMContentLoaded', function () {

    // ------------------------------------------------------------------
    // AOS
    // ------------------------------------------------------------------
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: false,
        offset: 60
    });

    // ------------------------------------------------------------------
    // Sticky header on scroll
    // ------------------------------------------------------------------
    var header = document.getElementById('siteHeader');
    function toggleHeader() {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    toggleHeader();
    window.addEventListener('scroll', toggleHeader);

    // ------------------------------------------------------------------
    // Hero Swiper carousel
    // ------------------------------------------------------------------
    var TOTAL_SLIDES = document.querySelectorAll('.hero-swiper .swiper-slide').length;
    var currentEl = document.querySelector('.hero-progress-current');
    var totalEl = document.querySelector('.hero-progress-total');
    var fillEl = document.querySelector('.hero-progress-fill');
    if (totalEl) totalEl.textContent = String(TOTAL_SLIDES).padStart(2, '0');

    function replaySlideAnimations(slide) {
        if (!slide) return;
        var items = slide.querySelectorAll('[data-aos]');
        items.forEach(function (el) {
            el.classList.remove('aos-animate');
        });
        void slide.offsetWidth; // force reflow so the class removal registers
        items.forEach(function (el) {
            el.classList.add('aos-animate');
        });
    }

    function updateCounter(sw) {
        if (!currentEl) return;
        currentEl.textContent = String(sw.realIndex + 1).padStart(2, '0');
    }

    new Swiper('.hero-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 1200,
        autoplay: {
            delay: 6000,
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        on: {
            init: function (sw) {
                replaySlideAnimations(sw.slides[sw.activeIndex]);
                updateCounter(sw);
            },
            slideChangeTransitionStart: function (sw) {
                var items = sw.slides[sw.activeIndex].querySelectorAll('[data-aos]');
                items.forEach(function (el) { el.classList.remove('aos-animate'); });
            },
            slideChangeTransitionEnd: function (sw) {
                replaySlideAnimations(sw.slides[sw.activeIndex]);
                updateCounter(sw);
            },
            autoplayTimeLeft: function (sw, time, progress) {
                if (fillEl) fillEl.style.width = ((1 - progress) * 100) + '%';
            }
        }
    });

});
