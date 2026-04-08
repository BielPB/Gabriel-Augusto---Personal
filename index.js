// HEADER SCROLL
        const gaHeader  = document.getElementById('ga-header');
        const hamburger = document.getElementById('hamburger-btn');
        const overlay   = document.getElementById('mobile-overlay');
        window.addEventListener('scroll', () => gaHeader.classList.toggle('scrolled', window.scrollY > 10), { passive: true });
        gaHeader.classList.toggle('scrolled', window.scrollY > 10);

        function setMenuOpen(open) {
            hamburger.setAttribute('aria-expanded', open);
            overlay.classList.toggle('active', open);
            document.body.style.overflow = open ? 'hidden' : '';
        }
        hamburger.addEventListener('click', () => setMenuOpen(!overlay.classList.contains('active')));
        overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenuOpen(false)));

        // HERO STAGGER REVEAL
        window.addEventListener('load', () => {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        });

        // SCROLL REVEAL OBSERVER
        const scrollObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.15 });

        // Aplicar a classe scroll-reveal em seções e elementos importantes
        document.querySelectorAll('section, .card-premium, .stat-item, .before-after-slider, #elite-form').forEach(el => {
            el.classList.add('scroll-reveal');
            scrollObserver.observe(el);
        });

        // FADE-IN OBSERVER (Original)
        const observer = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
        }, { threshold: 0.1 });
        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
        setTimeout(() => {
            document.querySelectorAll('.fade-in').forEach(el => { if (!el.classList.contains('visible')) el.classList.add('visible'); });
        }, 2000);

        // GRID GLOW EFFECT
        function initGridGlow(containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;
            
            const gridSize = 40;
            const squares = [];
            
            function createSquare() {
                const sq = document.createElement('div');
                sq.className = 'grid-glow-square';
                container.appendChild(sq);
                return sq;
            }

            // Criar pool de quadrados para animação
            for (let i = 0; i < 5; i++) squares.push(createSquare());

            function animateSquare(sq) {
                const rect = container.getBoundingClientRect();
                const cols = Math.floor(rect.width / gridSize);
                const rows = Math.floor(rect.height / gridSize);
                
                const col = Math.floor(Math.random() * cols);
                const row = Math.floor(Math.random() * rows);
                
                sq.style.left = (col * gridSize) + 'px';
                sq.style.top = (row * gridSize) + 'px';
                
                sq.classList.add('active');
                setTimeout(() => {
                    sq.classList.remove('active');
                    setTimeout(() => animateSquare(sq), Math.random() * 3000 + 2000);
                }, 2000);
            }

            squares.forEach(sq => setTimeout(() => animateSquare(sq), Math.random() * 5000));
        }

        initGridGlow('grid-sobre');
        initGridGlow('grid-antes-depois');

        // CUSTOM SELECTS
        document.querySelectorAll('.custom-select-wrapper').forEach(wrapper => {
            const trigger = wrapper.querySelector('.custom-select-trigger');
            const options = wrapper.querySelectorAll('.custom-option');
            const hiddenInput = wrapper.querySelector('input[type="hidden"]');

            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                // Fechar outros selects abertos
                document.querySelectorAll('.custom-select-wrapper').forEach(other => {
                    if (other !== wrapper) other.classList.remove('open');
                });
                wrapper.classList.toggle('open');
            });

            options.forEach(option => {
                option.addEventListener('click', () => {
                    const val = option.getAttribute('data-value');
                    const text = option.textContent;
                    
                    trigger.textContent = text;
                    hiddenInput.value = val;
                    
                    options.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                    
                    wrapper.classList.remove('open');
                });
            });
        });

        // Fechar ao clicar fora
        window.addEventListener('click', () => {
            document.querySelectorAll('.custom-select-wrapper').forEach(w => w.classList.remove('open'));
        });

        // BEFORE/AFTER SLIDER
        const sliderEl = document.querySelector('.before-after-slider');
        const handle   = document.getElementById('slider-handle');
        const afterImg = document.getElementById('after-img');
        if (sliderEl) {
            function moveSlider(e) {
                const rect = sliderEl.getBoundingClientRect();
                let x = (e.pageX || e.touches[0].pageX) - rect.left;
                x = Math.max(0, Math.min(x, rect.width));
                handle.style.left    = (x / rect.width * 100) + '%';
                afterImg.style.width = (x / rect.width * 100) + '%';
            }
            sliderEl.addEventListener('mousemove', moveSlider);
            sliderEl.addEventListener('touchmove', moveSlider);
        }

        // ACCORDION
        document.querySelectorAll('#faq-accordion .acc-item').forEach(item => {
            item.addEventListener('click', () => {
                const already = item.classList.contains('is-open');
                document.querySelectorAll('#faq-accordion .acc-item').forEach(i => i.classList.remove('is-open'));
                if (!already) item.classList.add('is-open');
            });
        });

        // FORM → WhatsApp
        document.getElementById('elite-form').addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            const goal = document.getElementById('form-goal').value;
            const exp  = document.getElementById('form-exp').value;
            const city = document.getElementById('form-city').value;
            const msg  = `Olá Gabriel! Acabei de preencher a pré-avaliação no site:%0A%0A*Nome:* ${name}%0A*Objetivo:* ${goal}%0A*Experiência:* ${exp}%0A*Cidade:* ${city}%0A%0AQuero agendar minha consultoria!`;
            window.open(`https://wa.me/5583982088607?text=${msg}`, '_blank');
        });

        // SMOOTH SCROLL
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', function(e) {
                const target = document.querySelector(this.getAttribute('href'));
                if (!target) return;
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                setMenuOpen(false);
            });
        });

        // FOOTER ICON HOVER — dourado
        document.querySelectorAll('.footer-icon').forEach(el => {
            el.addEventListener('mouseenter', () => el.style.color = '#BF953F');
            el.addEventListener('mouseleave', () => el.style.color = '#9A9080');
        });