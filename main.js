/* ==========================================================================
   INTERACTIVE LOGIC & UI HANDLERS — ALFI SARIN PORTFOLIO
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

    // 2. Portfolio Category Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-accent', 'text-white');
                b.classList.add('glass-panel', 'text-zinc-300');
            });
            btn.classList.add('bg-accent', 'text-white');
            btn.classList.remove('glass-panel', 'text-zinc-300');

            const filter = btn.getAttribute('data-filter');
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 3. Collaboration Form Handler
    const collabForm = document.getElementById('collab-form');
    if (collabForm) {
        collabForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sender-name').value.trim();
            const format = document.getElementById('video-format').value;
            const detail = document.getElementById('project-detail').value.trim();

            const messageDraft = `Hi Alfi (@alfisarin_), I'm ${name}. I'd like to collaborate on a ${format} video project. Details: ${detail}`;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(messageDraft)
                    .then(() => {
                        showToast('Project brief copied! Ready to paste into @alfisarin_ DM.');
                    })
                    .catch(() => {
                        showToast('Project brief prepared! Please message @alfisarin_.');
                    });
            } else {
                showToast('Project brief prepared! Please message @alfisarin_.');
            }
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
    const videoModal = document.getElementById('video-modal');
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVideoModal();
        }
    });
});

// Global Helpers for Inline Event Handlers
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

function copyHandle(handle) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(handle)
            .then(() => showToast(`Handle ${handle} copied to clipboard!`))
            .catch(() => showToast(`Handle: ${handle}`));
    } else {
        showToast(`Handle: ${handle}`);
    }
}

function openVideoModal(title, desc, url) {
    const modal = document.getElementById('video-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalLink = document.getElementById('modal-link');

    if (!modal) return;

    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalLink.href = url;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
}