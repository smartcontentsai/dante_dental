/**
 * DANTE DENTAL CLINIC - LUXURY ENGINE ARCHITECTURE
 * Pure Vanilla JavaScript Optimization Framework
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. PRELOADER ENGINE ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => preloader.style.display = 'none', 600);
            }, 1200); // Luxury buffer duration
        });
    }

    // --- 2. MULTILINGUAL DICTIONARY DATA STORAGE ---
    const i18nData = {
        en: {
            "nav-home": "Home", "nav-about": "About", "nav-services": "Services",
            "nav-why": "Why Us", "nav-reviews": "Reviews", "nav-gallery": "Gallery", "nav-contact": "Contact",
            "btn-book": "Book Appointment", "btn-call": "Call Now", "hero-rating": "5.0 Rated Luxury Clinic",
            "hero-title": "Healthy Smiles. Modern Dentistry. Exceptional Care.",
            "hero-subtitle": "Located in the heart of Yerevan, Dante Dental Clinic provides world-class dental care using modern technologies and personalized treatment plans.",
            "hero-insurance": "Insurance Accepted", "stat-painless": "Painless", "stat-years": "Expert Years",
            "tag-about": "ABOUT DANTE CLINIC", "about-title": "A Luxury Approach to Your Complete Oral Health",
            "tag-services": "EXCEPTIONAL SPECIALTIES", "services-title": "World-Class Dental Procedures",
            "tag-why": "THE DANTE ADVANTAGE", "why-title": "Setting World-Class Industry Paradigms",
            "tag-reviews": "PATIENT TESTIMONIALS", "reviews-title": "Endorsed by Exceptional People",
            "tag-gallery": "CLINIC SHOWCASE", "gallery-title": "Inside Our Elite Spatial Ecosystem",
            "tag-appointment": "RESERVE AN EXPERIENCE", "form-title": "Schedule Luxury Treatment",
            "tag-contact": "CONCIERGE CONNECTIONS", "contact-title": "We Await Your Visit",
            "btn-submit": "Submit Reservation Request", "gallery-view": "View Structural Space Asset"
        },
        hy: {
            "nav-home": "Գլխավոր", "nav-about": "Մեր Մասին", "nav-services": "Ծառայություններ",
            "nav-why": "Առավելություններ", "nav-reviews": "Կարծիքներ", "nav-gallery": "Պատկերասրահ", "nav-contact": "Կապ",
            "btn-book": "Ամրագրել Այց", "btn-call": "Զանգահարել", "hero-rating": "5.0 Բարձրակարգ Կլինիկա",
            "hero-title": "Առողջ Ժպիտներ: Ժամանակակից Ստոմատոլոգիա:",
            "hero-subtitle": "Գտնվելով Երևանի սրտում, Դանտե կլինիկան տրամադրում է համաշխարհային մակարդակի խնամք՝ օգտագործելով եվրոպական տեխնոլոգիաներ:",
            "hero-insurance": "Ապահովագրությունը Գործում է", "stat-painless": "Անցավ", "stat-years": "Փորձառու Տարիներ",
            "tag-about": "ԿԼԻՆԻԿԱՅԻ ՄԱՍԻՆ", "about-title": "Լյուքս Մոտեցում Ձեր Բերանի Խոռոչի Առողջությանը",
            "tag-services": "ԲԱՑԱՌԻԿ ՄԱՍՆԱԳԻՏԱՑՈՒՄՆԵՐ", "services-title": "Համաշխարհային Մակարդակի Ծառայություններ",
            "tag-why": "ԴԱՆՏԵԻ ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐԸ", "why-title": "Սահմանելով Ոլորտի Բարձրագույն Չափանիշները",
            "tag-reviews": "ՊԱՑԻԵՆՏՆԵՐԻ ԿԱՐԾԻՔՆԵՐԸ", "reviews-title": "Երաշխավորված Բարձրակարգ Մարդկանց Կողմից",
            "tag-gallery": "ՑՈՒՑԱՍՐԱՀ", "gallery-title": "Մեր Էլիտար Կլինիկական Էկոհամակարգը",
            "tag-appointment": "ԱՄՐԱԳՐԵԼ ՓՈՐՁԱՌՈՒԹՅՈՒՆ", "form-title": "Պլանավորեք Ձեր Պրեմիում Բուժումը",
            "tag-contact": "ԿՈՆՍԻԵՐԺ ԿԱՊ", "contact-title": "Մենք Սպասում ենք Ձեզ",
            "btn-submit": "Ուղարկել Ամրագրման Հայտ", "gallery-view": "Դիտել Տարածքը"
        },
        ru: {
            "nav-home": "Главная", "nav-about": "О нас", "nav-services": "Услуги",
            "nav-why": "Преимущества", "nav-reviews": "Отзывы", "nav-gallery": "Галерея", "nav-contact": "Контакты",
            "btn-book": "Записаться на Прием", "btn-call": "Позвонить", "hero-rating": "Люкс Клиника Оценка 5.0",
            "hero-title": "Здоровые Улыбки. Современная Стоматология.",
            "hero-subtitle": "Стоматологическая клиника Dante в самом центре Еревана предоставляет медицинские услуги мирового уровня на основе европейских технологий.",
            "hero-insurance": "Принимаем Страховки", "stat-painless": "Без боли", "stat-years": "Лет Опыта",
            "tag-about": "О КЛИНИКЕ DANTE", "about-title": "Премиальный Подход к Здоровью Вашей Улыбки",
            "tag-services": "НАШИ НАПРАВЛЕНИЯ", "services-title": "Стоматологические Процедуры Мирового Класса",
            "tag-why": "ПРЕИМУЩЕСТВА DANTE", "why-title": "Устанавливаем Новые Стандарты Качества",
            "tag-reviews": "ОТЗЫВЫ ПАЦИЕНТОВ", "reviews-title": "Нам Доверяют Лучшие",
            "tag-gallery": "ГАЛЕРЕЯ КЛИНИКИ", "gallery-title": "Внутри Нашей Элитарной Экосистемы",
            "tag-appointment": "ЗАБРОНИРОВАТЬ ВИЗИТ", "form-title": "Запланировать Премиум Лечение",
            "tag-contact": "КОНСЬЕРЖ-СВЯЗЬ", "contact-title": "Мы Ждем Вашего Визита",
            "btn-submit": "Отправить Заявку на Запись", "gallery-view": "Посмотреть Интерьер"
        }
    };

    function applyLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (i18nData[lang] && i18nData[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = i18nData[lang][key];
                } else {
                    element.innerHTML = i18nData[lang][key];
                }
            }
        });
        document.documentElement.setAttribute('lang', lang);
    }

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyLanguage(btn.getAttribute('data-lang'));
        });
    });

    // --- 3. STICKY HEADER & ACTIVE MENU LINK TRACKING ---
    const header = document.querySelector('.sticky-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky configuration
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link processing tracking
        let currentActiveSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentActiveSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentActiveSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- 4. MOBILE MOBILE MENU INTERACTION LAYER ---
    const burgerMenu = document.getElementById('burgerMenu');
    const navMenu = document.getElementById('navMenu');

    if (burgerMenu && navMenu) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close when selecting item link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- 5. RIPPLE MICRO-INTERACTION BUTTON EFFECT ---
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // --- 6. SCROLL REVEAL (INTERSECTION OBSERVER) ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Trigger internal numerical counters if available
                const counters = entry.target.querySelectorAll('.stat-num');
                if (counters.length > 0) triggerNumericalCounters(counters);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 7. LUXURY NUMERICAL COUNTERS ANIMATION ENGINE ---
    function triggerNumericalCounters(counters) {
        counters.forEach(counter => {
            if (counter.classList.contains('counted')) return;
            const targetValue = parseInt(counter.getAttribute('data-target'), 10);
            let currentValue = 0;
            const rateStep = targetValue / 40;
            
            const incrementCounter = () => {
                currentValue += rateStep;
                if (currentValue >= targetValue) {
                    counter.innerText = targetValue;
                    counter.classList.add('counted');
                } else {
                    counter.innerText = Math.floor(currentValue);
                    requestAnimationFrame(incrementCounter);
                }
            };
            requestAnimationFrame(incrementCounter);
        });
    }

    // --- 8. ELITE TESTIMONIALS SLIDER OPERATION ---
    const slider = document.getElementById('reviewSlider');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('sliderDots');
    
    if (slider) {
        const slides = slider.querySelectorAll('.review-slide');
        let currentSlideIndex = 0;

        // Generate dot elements
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => updateSliderPosition(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.dot');

        function updateSliderPosition(index) {
            currentSlideIndex = index;
            slider.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlideIndex));
        }

        nextBtn.addEventListener('click', () => {
            let nextIndex = currentSlideIndex + 1;
            if (nextIndex >= slides.length) nextIndex = 0;
            updateSliderPosition(nextIndex);
        });

        prevBtn.addEventListener('click', () => {
            let prevIndex = currentSlideIndex - 1;
            if (prevIndex < 0) prevIndex = slides.length - 1;
            updateSliderPosition(prevIndex);
        });

        // Auto transition looping setup
        setInterval(() => {
            let index = currentSlideIndex + 1;
            if (index >= slides.length) index = 0;
            updateSliderPosition(index);
        }, 8000);
    }

    // --- 9. PREMIUM SPATIAL LIGHTBOX GALLERY ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxClose = document.getElementById('lightboxClose');
    const placeholderText = document.getElementById('lightboxPlaceholderText');

    if (galleryItems && lightboxModal) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const innerLabel = item.querySelector('.premium-placeholder-ui span').innerText;
                placeholderText.innerText = `Detailed Clinical Asset Room Focus: ${innerLabel}`;
                lightboxModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        lightboxClose.addEventListener('click', () => {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // --- 10. ADVANCED CLINICAL VALIDATION FORM SYSTEM ---
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            
            const nameInput = document.getElementById('formName');
            const phoneInput = document.getElementById('formPhone');
            const emailInput = document.getElementById('formEmail');
            
            // Clean active errors
            document.querySelectorAll('.error-msg').forEach(el => el.innerText = '');

            // Process Input Validation Patterns
            if (nameInput.value.trim().length < 3) {
                document.getElementById('nameError').innerText = 'Please provide your identification name entry.';
                isFormValid = false;
            }

            const phonePattern = /^\+?[0-9\s\-]{8,15}$/;
            if (!phonePattern.test(phoneInput.value.trim())) {
                document.getElementById('phoneError').innerText = 'A valid structural global phone number code is required.';
                isFormValid = false;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                document.getElementById('emailError').innerText = 'Please provide a pristine modern communication email.';
                isFormValid = false;
            }

            if (isFormValid) {
                const targetButton = document.getElementById('submitBtn');
                targetButton.innerText = 'Transmitting Reservation...';
                targetButton.style.opacity = '0.7';
                targetButton.disabled = true;

                setTimeout(() => {
                    alert('Your intake structural data transmission profile is complete. A luxury concierge administrator will review your timeline requirements shortly.');
                    bookingForm.reset();
                    targetButton.innerText = 'Submit Reservation Request';
                    targetButton.style.opacity = '1';
                    targetButton.disabled = false;
                }, 1500);
            }
        });
    }
});