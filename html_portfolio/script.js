// Glowing Cursor
const cursor = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Typing Animation
const titles = ["AI/ML Student", "Web Developer", "Creative Thinker", "Software Engineer"];
let currentTitleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
  const currentTitle = titles[currentTitleIndex];
  const typeElement = document.getElementById("typewriter");
  
  if (isDeleting) {
    typeElement.textContent = currentTitle.substring(0, currentCharIndex - 1);
    currentCharIndex--;
    typingSpeed = 50;
  } else {
    typeElement.textContent = currentTitle.substring(0, currentCharIndex + 1);
    currentCharIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && currentCharIndex === currentTitle.length) {
    isDeleting = true;
    typingSpeed = 1500; // Pause at end
  } else if (isDeleting && currentCharIndex === 0) {
    isDeleting = false;
    currentTitleIndex = (currentTitleIndex + 1) % titles.length;
    typingSpeed = 500; // Pause before new word
  }

  setTimeout(typeWriter, typingSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
  if(document.getElementById("typewriter")) typeWriter();
});

// Scroll Reveal Animations & Progress bars
const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      
      // If it's a skill card, animate the progress bar
      if(entry.target.classList.contains('skill-card')) {
        const progressBar = entry.target.querySelector('.progress-bar');
        if(progressBar) {
          const width = progressBar.getAttribute('data-width');
          progressBar.style.width = width;
        }
      }
    }
  });
}, {
  threshold: 0.15
});

hiddenElements.forEach((el) => observer.observe(el));

// Sticky Navbar Background Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
  } else {
    navbar.style.background = 'rgba(10, 10, 10, 0.85)';
    navbar.style.boxShadow = 'none';
  }
});
