// ============================================
// NAVBAR — scroll state, mobile toggle, active link
// ============================================
(function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    const anchors = document.querySelectorAll('.nav-links a');

    if (!navbar) return;

    const onScroll = () => {
        navbar.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && links) {
        toggle.addEventListener('click', () => links.classList.toggle('is-open'));
        anchors.forEach(a => a.addEventListener('click', () => links.classList.remove('is-open')));
    }

    const sections = Array.from(anchors)
        .map(a => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = '#' + entry.target.id;
                anchors.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
            }
        });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach(sec => sectionObserver.observe(sec));
})();

// ============================================
// REVEAL ON SCROLL
// ============================================
(function initReveal() {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
})();

// ============================================
// FLOATING PARTICLES (HERO HEARTS + ROSE PETALS)
// ============================================
(function initParticles() {
    const heartHost = document.querySelector('.hero-particles');
    if (heartHost) {
        const count = 14;
        for (let i = 0; i < count; i++) {
            const h = document.createElement('span');
            h.className = 'heart';
            h.textContent = '♡';
            h.style.left = `${Math.random() * 100}%`;
            h.style.fontSize = `${10 + Math.random() * 16}px`;
            h.style.animationDuration = `${10 + Math.random() * 10}s`;
            h.style.animationDelay = `${Math.random() * 10}s`;
            h.style.color = Math.random() > 0.5 ? '#E8B5B5' : '#C9A273';
            heartHost.appendChild(h);
        }
    }

    const CUTIES = {
        heart: '<svg viewBox="0 0 24 24" fill="#E8B5B5"><path d="M12 21s-7-4.5-7-11a4 4 0 017-2.6A4 4 0 0119 10c0 6.5-7 11-7 11z"/></svg>',
        heartPink: '<svg viewBox="0 0 24 24" fill="#F5A5BA"><path d="M12 21s-7-4.5-7-11a4 4 0 017-2.6A4 4 0 0119 10c0 6.5-7 11-7 11z"/></svg>',
        paw: '<svg viewBox="0 0 24 24" fill="#7ABCE8"><circle cx="7" cy="6" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="4" cy="11" r="1.6"/><circle cx="20" cy="11" r="1.6"/><path d="M12 10c-3 0-5.5 2.4-5.5 5.5c0 1.8 1.3 3 3 3h5c1.7 0 3-1.2 3-3c0-3.1-2.5-5.5-5.5-5.5z"/></svg>',
        bear: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.4" fill="#C9A273"/><circle cx="18" cy="6" r="2.4" fill="#C9A273"/><circle cx="6" cy="6" r="1" fill="#F0D4B8"/><circle cx="18" cy="6" r="1" fill="#F0D4B8"/><ellipse cx="12" cy="11" rx="6.5" ry="6" fill="#C9A273"/><ellipse cx="12" cy="13" rx="4" ry="3.2" fill="#F0D4B8"/><circle cx="10" cy="11" r="0.8" fill="#2a1a0a"/><circle cx="14" cy="11" r="0.8" fill="#2a1a0a"/><ellipse cx="12" cy="13" rx="0.9" ry="0.7" fill="#2a1a0a"/></svg>',
        sparkle: '<svg viewBox="0 0 24 24" fill="#FFD6A5"><path d="M12 2l1.5 7L21 10l-7.5 1.5L12 22l-1.5-10.5L3 10l7.5-1L12 2z"/></svg>'
    };

    const PRESETS = {
        hearts:  ['heart', 'heartPink', 'heart', 'sparkle'],
        stitch:  ['paw', 'heart', 'paw', 'heartPink', 'sparkle'],
        mix:     ['heart', 'heartPink', 'paw', 'bear', 'sparkle'],
        soft:    ['heart', 'heartPink', 'sparkle']
    };

    const makePetal = (host, idx) => {
        const p = document.createElement('span');
        const variant = 1 + (idx % 5);
        p.className = `petal v${variant}`;
        const size = 8 + Math.random() * 12;
        p.style.left = `${Math.random() * 100}%`;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.animationDuration = `${9 + Math.random() * 10}s`;
        p.style.animationDelay = `${Math.random() * 14}s`;
        p.style.filter = `blur(${Math.random() > 0.7 ? 0.5 : 0}px)`;
        host.appendChild(p);
    };

    const makeCutie = (host, kind) => {
        const c = document.createElement('span');
        c.className = 'cutie';
        c.innerHTML = CUTIES[kind] || CUTIES.heart;
        const size = 14 + Math.random() * 16;
        c.style.left = `${Math.random() * 100}%`;
        c.style.width = `${size}px`;
        c.style.height = `${size}px`;
        c.style.animationDuration = `${11 + Math.random() * 10}s`;
        c.style.animationDelay = `${Math.random() * 16}s`;
        host.appendChild(c);
    };

    // Legacy therese petals host (kept for backwards compat)
    const thereseHost = document.querySelector('.therese-petals');
    if (thereseHost) {
        for (let i = 0; i < 24; i++) makePetal(thereseHost, i);
    }

    // Generic petals-host instances — can also spawn cuties via data-cuties attr
    document.querySelectorAll('.petals-host').forEach(host => {
        const n = parseInt(host.dataset.count || '16', 10);
        for (let i = 0; i < n; i++) makePetal(host, i);

        const cutiesKey = host.dataset.cuties;
        if (cutiesKey && PRESETS[cutiesKey]) {
            const pool = PRESETS[cutiesKey];
            const extra = Math.max(4, Math.round(n * 0.4));
            for (let i = 0; i < extra; i++) {
                makeCutie(host, pool[i % pool.length]);
            }
        }
    });
})();

// ============================================
// SCROLL HEART (navbar progress indicator)
// ============================================
(function initScrollHeart() {
    const heart = document.querySelector('.scroll-heart');
    if (!heart) return;
    const fill = heart.querySelector('.heart-fill');
    if (!fill) return;

    let raf = null;
    const update = () => {
        raf = null;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        // heart viewBox is 24 tall. Rect starts at y=24 (empty) → y=0 (full)
        fill.setAttribute('y', (24 - pct * 24).toFixed(2));
        heart.classList.toggle('is-full', pct > 0.985);
    };

    const onScroll = () => {
        if (raf == null) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
})();

// ============================================
// ENVELOPE — open / unfold / close sequence
// ============================================
(function initLetters() {
    const carousel = document.getElementById('envelope-carousel');
    const track    = document.getElementById('env-track');
    const prevBtn  = document.getElementById('env-prev');
    const nextBtn  = document.getElementById('env-next');
    const dots     = Array.from(document.querySelectorAll('.env-dot'));
    const slides   = Array.from(document.querySelectorAll('.env-slide'));
    const modal       = document.getElementById('letter-modal');
    const modalClose  = document.getElementById('letter-modal-close');
    const modalPapers = Array.from(document.querySelectorAll('.letter-modal-paper'));
    const modalYear   = document.getElementById('letter-modal-year');
    const particles   = modal?.querySelector('.letter-modal-particles');

    if (!carousel || !track || !slides.length || !modal) return;

    // ---------- Populate burst sparks for each envelope ----------
    document.querySelectorAll('.envelope-burst').forEach(burst => {
        if (burst.children.length) return;
        const SPARKS = 12;
        for (let i = 0; i < SPARKS; i++) {
            const s = document.createElement('span');
            s.className = 'spark';
            s.textContent = '♥';
            const angle = (Math.PI * 2 * i) / SPARKS + (Math.random() * 0.3);
            const dist  = 80 + Math.random() * 60;
            s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
            s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
            s.style.setProperty('--rot', `${Math.random() * 360}deg`);
            s.style.color = Math.random() > 0.5 ? '#E8B5B5' : '#C9A273';
            s.style.animationDelay = `${0.1 + i * 0.02}s`;
            burst.appendChild(s);
        }
    });

    // ---------- Envelope carousel ----------
    let current = 0;
    let startX = 0, dx = 0, dragging = false, pointerId = null;

    const update = () => {
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
        if (prevBtn) prevBtn.disabled = current === 0;
        if (nextBtn) nextBtn.disabled = current === slides.length - 1;
    };

    const go = (idx) => {
        current = Math.max(0, Math.min(slides.length - 1, idx));
        update();
    };

    prevBtn?.addEventListener('click', () => go(current - 1));
    nextBtn?.addEventListener('click', () => go(current + 1));
    dots.forEach(d => d.addEventListener('click', () => {
        const idx = parseInt(d.dataset.idx, 10);
        if (!isNaN(idx)) go(idx);
    }));

    track.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.envelope')) return;
        dragging = true;
        pointerId = e.pointerId;
        startX = e.clientX;
        dx = 0;
        try { track.setPointerCapture(pointerId); } catch (_) {}
    });
    track.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
    });
    const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        try { track.releasePointerCapture(pointerId); } catch (_) {}
        if (dx < -50) go(current + 1);
        else if (dx > 50) go(current - 1);
        dx = 0;
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    update();

    // ---------- Modal particles ----------
    const spawnModalParticles = () => {
        if (!particles) return;
        particles.innerHTML = '';
        const COLORS = ['#E8B5B5', '#F5C8C8', '#C9A273', '#FFD6A5', '#FFFFFF'];
        const SYMBOLS = ['♥', '♡', '✦', '✧'];
        for (let i = 0; i < 22; i++) {
            const h = document.createElement('span');
            h.className = 'mp-heart';
            h.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
            h.style.left = `${Math.random() * 100}%`;
            h.style.fontSize = `${10 + Math.random() * 14}px`;
            h.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
            h.style.animationDuration = `${10 + Math.random() * 10}s`;
            h.style.animationDelay = `${Math.random() * 10}s`;
            particles.appendChild(h);
        }
    };

    // ---------- Modal open/close ----------
    const retriggerSparks = (envelope) => {
        const burst = envelope?.querySelector('.envelope-burst');
        if (!burst) return;
        burst.querySelectorAll('.spark').forEach(s => {
            s.style.animation = 'none';
            void s.offsetWidth;
            s.style.animation = '';
        });
    };

    const openModal = (year, envelope) => {
        if (modal.classList.contains('is-open')) return;

        // envelope pop + sparks
        envelope?.classList.add('is-open');
        retriggerSparks(envelope);

        // show correct paper + update year badge
        modalPapers.forEach(p => p.classList.toggle('is-visible', p.dataset.letter === year));
        if (modalYear) modalYear.textContent = year;

        spawnModalParticles();

        setTimeout(() => {
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('letter-modal-open');
        }, 420);
    };

    const closeModal = () => {
        if (!modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('letter-modal-open');

        setTimeout(() => {
            modalPapers.forEach(p => p.classList.remove('is-visible'));
            document.querySelectorAll('.envelope.is-open').forEach(e => e.classList.remove('is-open'));
        }, 500);
    };

    document.querySelectorAll('[data-envelope-open]').forEach(env => {
        const year = env.dataset.envelopeOpen;
        env.addEventListener('click', () => openModal(year, env));
        env.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(year, env);
            }
        });
    });

    modalClose?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('letter-modal-backdrop')) {
            closeModal();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
        if (!modal.classList.contains('is-open')) {
            // left/right arrows on the carousel section
            if (e.target.closest('input, textarea')) return;
            // No-op; carousel arrow keys optional
        }
    });
})();

// ============================================
// HERO PARALLAX
// ============================================
(function initParallax() {
    const bg = document.querySelector('.hero-bg');
    const content = document.querySelector('.hero-content');
    if (!bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = null;
    const update = () => {
        raf = null;
        const y = window.scrollY;
        const vh = window.innerHeight;
        if (y > vh) return;
        bg.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 + y / vh * 0.05})`;
        if (content) content.style.transform = `translate3d(0, ${y * 0.15}px, 0)`;
        if (content) content.style.opacity = String(Math.max(0, 1 - y / (vh * 0.75)));
    };

    window.addEventListener('scroll', () => {
        if (raf == null) raf = requestAnimationFrame(update);
    }, { passive: true });
})();

// ============================================
// CURSOR HEART TRAIL
// ============================================
(function initCursorHearts() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return; // skip on touch

    const COLORS = ['', 'gold', 'blue'];
    const SYMBOLS = ['♥', '♡', '✦'];
    let last = 0;

    document.addEventListener('mousemove', (e) => {
        const now = performance.now();
        if (now - last < 90) return;
        last = now;

        const h = document.createElement('span');
        h.className = 'cursor-heart ' + COLORS[Math.floor(Math.random() * COLORS.length)];
        h.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        h.style.left = e.clientX + (Math.random() * 10 - 5) + 'px';
        h.style.top = e.clientY + 'px';
        h.style.fontSize = (10 + Math.random() * 6) + 'px';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1200);
    });
})();

// ============================================
// BALLOONS (closing section)
// ============================================
(function initBalloons() {
    const host = document.querySelector('.balloons-host');
    if (!host) return;
    const COLORS = ['b1', 'b2', 'b3', 'b4'];
    const N = 10;
    for (let i = 0; i < N; i++) {
        const b = document.createElement('span');
        b.className = 'balloon ' + COLORS[i % COLORS.length];
        b.style.left = `${5 + Math.random() * 90}%`;
        b.style.animationDuration = `${14 + Math.random() * 10}s`;
        b.style.animationDelay = `${Math.random() * 18}s`;
        const scale = 0.8 + Math.random() * 0.7;
        b.style.transform = `scale(${scale})`;
        b.style.transformOrigin = 'bottom center';
        host.appendChild(b);
    }
})();

// ============================================
// MODALS (phrase cards + therese cards)
// ============================================
(function initModals() {
    const phraseModal = document.getElementById('phrase-modal');
    const phraseText  = document.getElementById('modal-text');

    const open = (modal) => {
        modal.classList.add('is-open');
        requestAnimationFrame(() => (modal.style.opacity = '1'));
        document.body.style.overflow = 'hidden';
    };
    const close = (modal) => {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.classList.remove('is-open');
            document.body.style.overflow = '';
        }, 300);
    };

    if (phraseModal && phraseText) {
        document.querySelectorAll('.phrase-card, .therese-card').forEach(card => {
            card.addEventListener('click', () => {
                phraseText.textContent = card.querySelector('.phrase-text, p')?.innerText || card.innerText;
                open(phraseModal);
            });
        });
        phraseModal.querySelector('.modal-close')?.addEventListener('click', () => close(phraseModal));
        phraseModal.addEventListener('click', e => { if (e.target === phraseModal) close(phraseModal); });
    }

    const imageModal = document.getElementById('image-modal');
    const image = document.getElementById('modal-img');
    if (imageModal && image) {
        document.querySelectorAll('.photo-frame img, .polaroid-frame img').forEach(img => {
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                image.src = img.src;
                open(imageModal);
            });
        });
        imageModal.querySelector('.modal-close')?.addEventListener('click', () => close(imageModal));
        imageModal.addEventListener('click', e => { if (e.target === imageModal) close(imageModal); });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.is-open').forEach(close);
        }
    });
})();
