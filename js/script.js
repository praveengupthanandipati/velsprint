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
    // Main nav: mobile toggle + submenu accordion
    // ------------------------------------------------------------------
    var navToggle = document.getElementById('navToggle');
    var mainNav = document.getElementById('mainNav');
    var submenuParents = mainNav.querySelectorAll('.has-submenu');

    function closeNav() {
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('nav-open');
        submenuParents.forEach(function (li) { li.classList.remove('open'); });
    }

    navToggle.addEventListener('click', function () {
        var isOpen = mainNav.classList.toggle('nav-open');
        navToggle.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        if (!isOpen) submenuParents.forEach(function (li) { li.classList.remove('open'); });
    });

    submenuParents.forEach(function (li) {
        var trigger = li.querySelector('.submenu-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function (e) {
            if (window.innerWidth <= 991) {
                e.preventDefault();
                var wasOpen = li.classList.contains('open');
                submenuParents.forEach(function (other) { other.classList.remove('open'); });
                if (!wasOpen) li.classList.add('open');
            }
        });
    });

    mainNav.querySelectorAll('.nav-list > li > a:not(.submenu-trigger)').forEach(function (link) {
        link.addEventListener('click', closeNav);
    });
    mainNav.querySelectorAll('.submenu a').forEach(function (link) {
        link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', function (e) {
        if (mainNav.classList.contains('nav-open') && !mainNav.contains(e.target) && !navToggle.contains(e.target)) {
            closeNav();
        }
    });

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

    // ------------------------------------------------------------------
    // Testimonials Swiper carousel
    // ------------------------------------------------------------------
    new Swiper('.testimonial-swiper', {
        loop: true,
        speed: 700,
        spaceBetween: 24,
        slidesPerView: 1,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        pagination: {
            el: '.testimonial-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.testimonial-next',
            prevEl: '.testimonial-prev'
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 }
        }
    });

});
