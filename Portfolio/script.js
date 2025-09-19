// ====== Dark Mode Toggle dengan LocalStorage ======
const toggle = document.getElementById('darkToggle');

// Cek mode saat halaman dimuat
if (localStorage.getItem('theme') === 'dark') {
  document.documentElement.classList.add('dark');
  toggle.textContent = '☀️';
} else {
  document.documentElement.classList.remove('dark');
  toggle.textContent = '🌙';
}

// Fungsi toggle
toggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  toggle.textContent = isDark ? '☀️' : '🌙';
});

// ====== Typing Effect ======
const text = "Saya adalah Frontend Developer & UI Designer.";
const typingText = document.getElementById("typingText");
let index = 0;
function typeEffect() {
  if (index < text.length) {
    typingText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}
typeEffect();

// ====== Project Filter ======
function filterProjects(category) {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    const match = category === 'all' || card.dataset.category === category;
    card.style.display = match ? 'block' : 'none';
  });

  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('bg-secondary', 'text-white');
    if ((category === 'all' && btn.textContent === 'Semua') ||
        btn.textContent.toLowerCase() === category) {
      btn.classList.add('bg-secondary', 'text-white');
    }
  });
}

// Toggle Dark Mode
function toggleMode() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('mode', isDark ? 'dark' : 'light');
}

// Set mode dari localStorage saat load
window.addEventListener('DOMContentLoaded', () => {
  if(localStorage.getItem('mode') === 'dark') {
    document.documentElement.classList.add('dark');
  }
});

const carouselInner = document.getElementById("carouselInner");
  const prevButton = document.getElementById("prev");
  const nextButton = document.getElementById("next");

  let currentIndex = 0;
  const totalSlides = carouselInner.children.length;

  function updateCarousel() {
    const slideWidth = carouselInner.children[0].offsetWidth;
    carouselInner.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
  });

  prevButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel();
  });

  // Responsive adjustment on window resize
  window.addEventListener("resize", updateCarousel);

  const certCarousel = document.getElementById('certificatesInner');
const certNext = document.getElementById('certNext');
const certPrev = document.getElementById('certPrev');
let certIndex = 0;

const certSlides = certCarousel.children;
const certTotal = certSlides.length;

function updateCertificateCarousel() {
  const slideWidth = certSlides[0].clientWidth;
  certCarousel.style.transform = `translateX(-${certIndex * slideWidth}px)`;
}

// Tombol Next
certNext.addEventListener('click', () => {
  if (certIndex < certTotal - 1) {
    certIndex++;
  } else {
    certIndex = 0; // reset ke awal jika sudah di ujung kanan
  }
  updateCertificateCarousel();
});

// Tombol Prev
certPrev.addEventListener('click', () => {
  if (certIndex > 0) {
    certIndex--;
  } else {
    certIndex = certTotal - 1; // kembali ke akhir jika di awal
  }
  updateCertificateCarousel();
});

// Update ukuran saat resize
window.addEventListener('resize', updateCertificateCarousel);
