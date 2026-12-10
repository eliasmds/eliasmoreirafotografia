// ===== SHARED GALLERY LIGHTBOX =====
(() => {
    const galleryImages = Array.from(document.querySelectorAll('.gallery-item img[data-lightbox], .gallery-grid .gallery-item:not(.video-item) img'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const imageName = document.getElementById('image-name');

    if (!lightbox || !lightboxImg || galleryImages.length === 0) return;

    let currentIndex = 0;
    let touchStartX = 0;

    function showImage(index) {
        currentIndex = (index + galleryImages.length) % galleryImages.length;
        const img = galleryImages[currentIndex];
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || `Foto ${currentIndex + 1}`;
        if (imageName) {
            const label = img.alt ? `${img.alt} (${currentIndex + 1}/${galleryImages.length})` : `Foto ${currentIndex + 1}/${galleryImages.length}`;
            imageName.textContent = label;
        }
    }

    function openLightbox(index) {
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        showImage(index);
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
    }

    galleryImages.forEach((img, index) => {
        img.addEventListener('click', (e) => {
            if (img.closest('a')) return;
            e.preventDefault();
            openLightbox(index);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showImage(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        else if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        else if (e.key === 'Escape') closeLightbox();
    });

    lightbox.addEventListener(
        'touchstart',
        (e) => {
            touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
    );

    lightbox.addEventListener(
        'touchend',
        (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 50) {
                showImage(diff < 0 ? currentIndex + 1 : currentIndex - 1);
            }
        },
        { passive: true }
    );

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', async () => {
            try {
                if (!document.fullscreenElement) {
                    await lightbox.requestFullscreen();
                } else {
                    await document.exitFullscreen();
                }
            } catch {
                // Fullscreen can be blocked by browser policy
            }
        });
    }
})();
