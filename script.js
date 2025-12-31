// Swiper اصلی
var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    initialSlide: 2,
    loop: true,
    coverflowEffect: {
        rotate: 0,
        stretch: 0, 
        depth: 150, 
        modifier: 1.5, 
        slideShadows: true 
    },
    spaceBetween: -40,
   
    pagination: { 
        el: ".swiper-pagination", 
        clickable: true 
    },
    navigation: { 
        nextEl: ".swiper-button-next", 
        prevEl: ".swiper-button-prev" 
    },
    on: {
        init: function () {
            this.navigation.update();
            if (typeof centerDescriptionsLastRow === 'function') centerDescriptionsLastRow();
        },
        slideChange: function () { this.navigation.update(); }
    }
});

// لینک بین اسلاید و توضیح
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.swiper-slide');
    const descriptions = document.querySelectorAll('.description');

    slides.forEach(slide => {
        slide.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            swiper.slideToLoop(index);
            updateActiveDescription(index, true);
        });
    });

    descriptions.forEach(desc => {
        desc.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            swiper.slideToLoop(index);
            updateActiveDescription(index, true);
        });
    });

    swiper.on('slideChange', () => 
        updateActiveDescription(swiper.realIndex, false));

    const swiperEl = document.querySelector('.mySwiper');
    swiperEl.addEventListener("mouseenter", () => swiper.autoplay.stop());
    swiperEl.addEventListener("mouseleave", () => swiper.autoplay.start());

    descriptions.forEach(box => {
        box.addEventListener("mouseenter", () => swiper.autoplay.stop());
        box.addEventListener("mouseleave", () => swiper.autoplay.start());
    });

    // فعال‌سازی اولین توضیح بدون اسکرول خودکار
    updateActiveDescription(0, false);

    function updateActiveDescription(index, scroll = false) {
        descriptions.forEach(d => d.classList.remove('active'));
        if (descriptions[index]) {
            descriptions[index].classList.add('active');
            if (scroll) descriptions[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// چینش ردیف آخر توضیحات
function centerDescriptionsLastRow() {
    const container = document.querySelector('.descriptions-container');
    if (!container) return;

    const items = Array.from(container.querySelectorAll('.description'));
    if (!items.length) return;

    const cols = getComputedStyle(container).gridTemplateColumns.trim().split(/\s+/).length;

    items.forEach(it => { it.style.gridColumn = ''; it.style.justifySelf = ''; });

    const remainder = items.length % cols;
    if (!remainder) return;

    const startCol = Math.floor((cols - remainder) / 2) + 1;
    const firstIndex = items.length - remainder;

    for (let i = 0; i < remainder; i++) {
        items[firstIndex + i].style.gridColumn = (startCol + i).toString();
    }
}

window.addEventListener('load', centerDescriptionsLastRow);
window.addEventListener('resize', () => {
    clearTimeout(window._centerLastRowTimeout);
    window._centerLastRowTimeout = setTimeout(centerDescriptionsLastRow, 120);
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    // Close all items
    faqItems.forEach(i => {
      i.classList.remove("open");
      i.querySelector(".faq-answer").style.maxHeight = null;
    });

    // Open clicked item if it was closed
    if (!isOpen) {
      item.classList.add("open");
      const answer = item.querySelector(".faq-answer");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});


// منوی همبرگر 
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const menuLinks = document.querySelector('.menu-links');
    
    if (hamburgerBtn && menuLinks) {
        hamburgerBtn.addEventListener('click', function() {
            menuLinks.classList.add('active');
            hamburgerBtn.style.display = 'none';
            closeMenuBtn.style.display = 'block';
        });
    }
    
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', function() {
            menuLinks.classList.remove('active');
            hamburgerBtn.style.display = 'block';
            closeMenuBtn.style.display = 'none';
        });
    }
    
    // بستن منو با کلیک روی لینک‌ها
    const navLinks = document.querySelectorAll('.menu-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuLinks.classList.remove('active');
            hamburgerBtn.style.display = 'block';
            closeMenuBtn.style.display = 'none';
        });
    });
    
    // بستن منو با کلیک خارج از منو
    document.addEventListener('click', function(event) {
        if (menuLinks.classList.contains('active') && 
            !menuLinks.contains(event.target) && 
            event.target !== hamburgerBtn) {
            menuLinks.classList.remove('active');
            hamburgerBtn.style.display = 'block';
            closeMenuBtn.style.display = 'none';
        }
    });
});
