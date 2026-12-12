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
});

function initAboutPhotoSlider() {
    const sliderContainer = document.getElementById('about-photo-slider');
    const dotsContainer = document.getElementById('about-slider-dots');
    if (!sliderContainer) return;

    // Wait briefly so any missing optional images (alfisarin-2..5) cleanly remove themselves via onerror
    setTimeout(() => {
        const slides = Array.from(sliderContainer.querySelectorAll('.about-slide-img'));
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
