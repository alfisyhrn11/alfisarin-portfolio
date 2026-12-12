/* ==========================================================================
   INTERACTIVE LOGIC & UI HANDLERS — ALFI SYAHRIN AL QODAR PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
            });
        });
    }

    // 2. Dual Filter System: Discipline (All / Video Editing / IT Repositories) & Format/Stack (3:4, 4:3, 1:1, 16:9, Web/Git)
    let activeCategory = 'all';
    let activeTag = 'all';

    const categoryButtons = document.querySelectorAll('.category-btn');
    const tagButtons = document.querySelectorAll('.tag-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const emptyState = document.getElementById('empty-filter-state');
    const resetFiltersBtn = document.getElementById('reset-filters-btn');

    function applyPortfolioFilters() {
        let visibleCount = 0;

        portfolioItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            const itemTag = item.getAttribute('data-tag');

            const matchesCategory = activeCategory === 'all' || itemCategory === activeCategory;
            const matchesTag = activeTag === 'all' || itemTag === activeTag;

            if (matchesCategory && matchesTag) {
                item.style.display = 'flex';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });

        if (emptyState) {
            if (visibleCount === 0) {
                emptyState.classList.remove('hidden');
            } else {
                emptyState.classList.add('hidden');
            }
        }
    }

    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => {
                b.classList.remove('bg-accent', 'text-white');
                b.classList.add('bg-white/5', 'text-zinc-300');
            });
            btn.classList.add('bg-accent', 'text-white');
            btn.classList.remove('bg-white/5', 'text-zinc-300');

            activeCategory = btn.getAttribute('data-category');
            applyPortfolioFilters();
        });
    });

    tagButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tagButtons.forEach(b => {
                b.classList.remove('bg-white', 'text-obsidian');
                b.classList.add('bg-white/5', 'text-zinc-300');
            });
            btn.classList.add('bg-white', 'text-obsidian');
            btn.classList.remove('bg-white/5', 'text-zinc-300');

            activeTag = btn.getAttribute('data-tag');
            applyPortfolioFilters();
        });
    });

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            activeCategory = 'all';
            activeTag = 'all';

            categoryButtons.forEach(b => {
                const isAll = b.getAttribute('data-category') === 'all';
                b.classList.toggle('bg-accent', isAll);
                b.classList.toggle('text-white', isAll);
                b.classList.toggle('bg-white/5', !isAll);
                b.classList.toggle('text-zinc-300', !isAll);
            });

            tagButtons.forEach(b => {
                const isAll = b.getAttribute('data-tag') === 'all';
                b.classList.toggle('bg-white', isAll);
                b.classList.toggle('text-obsidian', isAll);
                b.classList.toggle('bg-white/5', !isAll);
                b.classList.toggle('text-zinc-300', !isAll);
            });

            applyPortfolioFilters();
        });
    }

    // 3. Client Project Brief Generator
    const collabForm = document.getElementById('collab-form');
    if (collabForm) {
        collabForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sender-name').value.trim();
            const projectType = document.getElementById('collab-type').value;
            const detail = document.getElementById('project-detail').value.trim();

            const messageDraft = `Hi Alfi Syahrin Al Qodar (@alfisarin_), I'm ${name}. I'd like to start a project (${projectType}). Details: ${detail}`;

            copyTextToClipboard(
                messageDraft,
                'Project brief copied! Ready to send to Alfi Syahrin Al Qodar.'
            );
            collabForm.reset();
        });
    }

    // 4. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('active'));
    }

    // 5. Close Modal on Backdrop Click or Escape Key
    const projectModal = document.getElementById('project-modal');
    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });

    // 6. Smooth 5-Second Auto-Fading Portrait Slider (Up to 5 Photos)
    initAboutPhotoSlider();

    // 7. Randomized 2026 Video Edit Payoff / Reverse Showcases (10s Each)
    initEditShowcaseSliders();
});

function initAboutPhotoSlider() {
    const sliderContainer = document.getElementById('about-photo-slider');
    const dotsContainer = document.getElementById('about-slider-dots');
    if (!sliderContainer) return;

    // Wait briefly so any missing optional images (alfisarin-2..5) cleanly remove themselves via onerror
    setTimeout(() => {
        const slides = Array.from(sliderContainer.querySelectorAll('.about-slide-img')).slice(0, 5);
        if (slides.length === 0) return;

        let currentIndex = 0;
        let slideInterval;

        function showSlide(index) {
            currentIndex = (index + slides.length) % slides.length;
            slides.forEach((img, idx) => {
                img.classList.toggle('active', idx === currentIndex);
            });

            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('button');
                dots.forEach((dot, idx) => {
                    if (idx === currentIndex) {
                        dot.classList.add('w-4', 'bg-accent');
                        dot.classList.remove('w-1.5', 'bg-white/40');
                    } else {
                        dot.classList.remove('w-4', 'bg-accent');
                        dot.classList.add('w-1.5', 'bg-white/40');
                    }
                });
            }
        }

        // Build indicator dots matching available photos (max 5)
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            if (slides.length <= 1) {
                dotsContainer.style.display = 'none';
            } else {
                slides.forEach((_, idx) => {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.setAttribute('aria-label', `Photo ${idx + 1}`);
                    dot.className = `h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === 0 ? 'w-4 bg-accent' : 'w-1.5 bg-white/40'
                    }`;
                    dot.addEventListener('click', () => {
                        showSlide(idx);
                        restartTimer();
                    });
                    dotsContainer.appendChild(dot);
                });
            }
        }

        function restartTimer() {
            clearInterval(slideInterval);
            if (slides.length > 1) {
                slideInterval = setInterval(() => {
                    showSlide(currentIndex + 1);
                }, 5000); // 5 seconds per photo
            }
        }

        showSlide(0);
        restartTimer();
    }, 300);
}

// Pool of verified 2026 Payoff & Reverse clips across @sarin.19, @sarin_edits & @sarin_edits7
const RELEASES_2026_POOL = [
    {
        videoId: '_WEX2nKgXuM',
        start: 1,
        title: 'Payoff Cut: Avengers Doomsday (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=_WEX2nKgXuM&t=1s',
        icon: 'fa-solid fa-bolt text-amber-400'
    },
    {
        videoId: 'UeYXxbn2qJk',
        start: 4,
        title: 'Reverse/Payoff: Professor X x Magneto (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=UeYXxbn2qJk&t=4s',
        icon: 'fa-solid fa-backward-step text-rose-400'
    },
    {
        videoId: 'bY3MgXhsOIA',
        start: 9,
        title: 'Payoff Cut: Quicksilver — Montagem Alquimia (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=bY3MgXhsOIA&t=9s',
        icon: 'fa-solid fa-bolt text-cyan-400'
    },
    {
        videoId: 'JVEKLX2AgSY',
        start: 6,
        title: 'Payoff Drop: Scarlet Witch — MALEMO (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=JVEKLX2AgSY&t=6s',
        icon: 'fa-solid fa-bolt text-rose-500'
    },
    {
        videoId: 'UF3S7_UbTwA',
        start: 14,
        title: 'Payoff & Reverse: Jean Grey — Montagem Kuro (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=UF3S7_UbTwA&t=14s',
        icon: 'fa-solid fa-bolt text-amber-400'
    },
    {
        videoId: 'LuGE86VkE3g',
        start: 16,
        title: 'Payoff Drop: Psylocke — Montagem Arcadia (2026)',
        platformUrl: 'https://www.youtube.com/shorts/LuGE86VkE3g',
        icon: 'fa-solid fa-bolt text-purple-400'
    },
    {
        videoId: '3ejlzs6xm7k',
        start: 4,
        title: 'Payoff Loop: Emma Frost — Love Again (2026)',
        platformUrl: 'https://www.instagram.com/sarin_edits7',
        icon: 'fa-solid fa-bolt text-purple-300'
    },
    {
        videoId: 'bfg7ClxII7E',
        start: 6,
        title: 'Payoff Cut: Magik — Love Again (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=bfg7ClxII7E&t=6s',
        icon: 'fa-solid fa-bolt text-amber-300'
    },
    {
        videoId: 'CGx50mvmcq0',
        start: 9,
        title: 'Payoff Drop: Deadpool — HONRA (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=CGx50mvmcq0&t=9s',
        icon: 'fa-solid fa-bolt text-red-500'
    },
    {
        videoId: 'LxtSkl5HjJw',
        start: 11,
        title: 'Reverse/Payoff: Cable — Montagem Essami (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=LxtSkl5HjJw&t=11s',
        icon: 'fa-solid fa-backward-step text-cyan-300'
    },
    {
        videoId: 'F3OD9DTD1bU',
        start: 7,
        title: 'Payoff Cut: Wolverine — MONTAGEM ALLUVIA (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=F3OD9DTD1bU&t=7s',
        icon: 'fa-solid fa-bolt text-amber-400'
    },
    {
        videoId: 'QQ4aMZsBRGM',
        start: 9,
        title: 'Reverse Cut: Cyclops Optic Blast (2026)',
        platformUrl: 'https://www.tiktok.com/@sarin_edits',
        icon: 'fa-solid fa-backward-step text-cyan-400'
    },
    {
        videoId: 'ELXy08OLmHE',
        start: 16,
        title: 'Payoff & Reverse: Magneto — STRUCT (2026)',
        platformUrl: 'https://www.youtube.com/watch?v=ELXy08OLmHE&t=16s',
        icon: 'fa-solid fa-bolt text-amber-400'
    }
];

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function initEditShowcaseSliders() {
    const sliders = document.querySelectorAll('.edit-showcase-slider');
    sliders.forEach(slider => {
        const introSlide = slider.querySelector('.edit-slide');
        const dotsWrap = slider.querySelector('.edit-slider-dots');
        const progressBar = slider.querySelector('.edit-progress-bar');
        const duration = parseInt(slider.getAttribute('data-interval') || '10000', 10);

        if (!introSlide) return;

        // Remove hardcoded video slides and inject a randomized selection of 3 clips from 2026 releases
        Array.from(slider.querySelectorAll('.edit-slide')).slice(1).forEach(el => el.remove());

        const random2026Clips = shuffleArray(RELEASES_2026_POOL).slice(0, 3);
        random2026Clips.forEach((clip, i) => {
            const endSec = clip.start + 10;
            const slideEl = document.createElement('div');
            slideEl.className = 'edit-slide';
            slideEl.setAttribute('data-platform-url', clip.platformUrl);
            slideEl.setAttribute('data-label', `2026 Random Clip #${i + 1}`);
            slideEl.innerHTML = `
                <iframe data-src="https://www.youtube.com/embed/${clip.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${clip.videoId}&start=${clip.start}&end=${endSec}&playsinline=1&rel=0" title="${clip.title}" allow="autoplay; encrypted-media" class="w-full h-full border-0 pointer-events-none scale-110"></iframe>
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-3.5">
                    <span class="text-[11px] font-medium text-white flex items-center gap-1.5"><i class="${clip.icon}"></i> ${clip.title}</span>
                </div>
            `;
            slider.insertBefore(slideEl, dotsWrap);
        });

        const slides = Array.from(slider.querySelectorAll('.edit-slide'));
        let currentIdx = 0;
        let timerId;

        function resetProgressBar(stepDuration) {
            if (!progressBar) return;
            progressBar.style.setProperty('--slide-duration', `${stepDuration / 1000}s`);
            progressBar.classList.remove('animating');
            void progressBar.offsetWidth;
            progressBar.classList.add('animating');
        }

        function activateSlide(index) {
            currentIdx = (index + slides.length) % slides.length;
            const nextIdx = (currentIdx + 1) % slides.length;

            slides.forEach((slide, idx) => {
                const isActive = idx === currentIdx;
                const isNext = idx === nextIdx;
                slide.classList.toggle('active', isActive);

                const iframe = slide.querySelector('iframe');
                if (iframe) {
                    const targetSrc = iframe.getAttribute('data-src');
                    // Preload active and next slide so there is zero buffering delay on transition
                    if ((isActive || isNext) && targetSrc && !iframe.src) {
                        iframe.src = targetSrc;
                    } else if (!isActive && !isNext) {
                        iframe.removeAttribute('src');
                    }
                }
            });

            if (dotsWrap) {
                const dots = dotsWrap.querySelectorAll('button');
                dots.forEach((dot, idx) => {
                    dot.classList.toggle('w-3.5', idx === currentIdx);
                    dot.classList.toggle('bg-accent', idx === currentIdx);
                    dot.classList.toggle('w-1.5', idx !== currentIdx);
                    dot.classList.toggle('bg-white/40', idx !== currentIdx);
                });
            }

            // Intro channel avatar only shows for 2.5s; video payoff clips play for 10s
            const stepDuration = currentIdx === 0 ? 2500 : duration;
            resetProgressBar(stepDuration);

            clearTimeout(timerId);
            timerId = setTimeout(() => {
                activateSlide(currentIdx + 1);
            }, stepDuration);
        }

        slides.forEach(slide => {
            slide.addEventListener('click', () => {
                const url = slide.getAttribute('data-platform-url');
                if (url) window.open(url, '_blank', 'noopener,noreferrer');
            });
        });

        if (dotsWrap) {
            dotsWrap.innerHTML = '';
            slides.forEach((slide, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.setAttribute('aria-label', slide.getAttribute('data-label') || `Slide ${idx + 1}`);
                dot.className = `h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === 0 ? 'w-3.5 bg-accent' : 'w-1.5 bg-white/40'
                }`;
                dot.addEventListener('click', (e) => {
                    e.stopPropagation();
                    activateSlide(idx);
                });
                dotsWrap.appendChild(dot);
            });
        }

        activateSlide(0);
    });
}

// Global Helpers
let toastTimer;

function showToast(msg) {
    const toastBox = document.getElementById('toast-box');
    const toastMsg = document.getElementById('toast-message');
    if (!toastBox || !toastMsg) return;

    toastMsg.textContent = msg;
    toastBox.classList.remove('hidden');
    toastBox.classList.add('flex');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastBox.classList.add('hidden');
        toastBox.classList.remove('flex');
    }, 3500);
}

function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showToast(successMsg))
            .catch(() => fallbackCopy(text, successMsg));
    } else {
        fallbackCopy(text, successMsg);
    }
}

function fallbackCopy(text, successMsg) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(successMsg);
    } catch (err) {
        showToast(`Ready: ${text}`);
    }
    document.body.removeChild(textArea);
}

function copyHandle(handle) {
    copyTextToClipboard(handle, `Copied ${handle} to clipboard!`);
}

function openProjectModal(title, desc, url, badgeText = 'Project Details') {
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalLink = document.getElementById('modal-link');
    const modalBadge = document.getElementById('modal-badge');

    if (!modal) return;

    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalLink.href = url;
    if (modalBadge) modalBadge.textContent = badgeText;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
}
