// Sticky Header Logic
const stickyHeader = document.getElementById('stickyHeader');
if (stickyHeader) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
    });
}

// Modals Logic
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Carousel and Zoom Logic
document.addEventListener('DOMContentLoaded', () => {
    const mainImageContainer = document.querySelector('.main-image-container');
    const mainImage = document.querySelector('.main-image');
    const thumbnails = document.querySelectorAll('.thumb');
    const prevBtn = document.querySelector('.gallery-nav-btn.prev');
    const nextBtn = document.querySelector('.gallery-nav-btn.next');

    // Make sure we have thumbnails
    if (!mainImageContainer || !mainImage || thumbnails.length === 0) return;

    let currentIndex = 0;

    // Helper to update active thumbnail
    function updateCarousel(index) {
        // Find the image inside the active thumbnail
        const targetThumb = thumbnails[index];
        const img = targetThumb.querySelector('img');

        if (img) {
            // Because they're all the same image, switching the src doesn't look different,
            // but the logic is here for any full-fledged carousel.
            mainImage.src = img.src;
        }

        // Update active class
        thumbnails.forEach(t => t.classList.remove('active'));
        targetThumb.classList.add('active');

        // Reset zoom
        mainImage.style.transform = 'scale(1)';
        mainImage.style.transformOrigin = 'center';
    }

    // Thumbnail Click
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel(currentIndex);
        });
    });

    // Prev / Next Click
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : thumbnails.length - 1;
            updateCarousel(currentIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex < thumbnails.length - 1) ? currentIndex + 1 : 0;
            updateCarousel(currentIndex);
        });
    }

    // Zoom on Hover
    mainImageContainer.addEventListener('mousemove', (e) => {
        const rect = mainImageContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        mainImage.style.transformOrigin = `${xPercent}% ${yPercent}%`;
        mainImage.style.transform = 'scale(2)';
    });

    mainImageContainer.addEventListener('mouseleave', () => {
        mainImage.style.transform = 'scale(1)';
        mainImage.style.transformOrigin = 'center';
    });
});
