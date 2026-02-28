// TYPING EFFECT
const typingText = document.querySelector(".typing-text span");
const words = ["Web Developer", "Web Designer", "Student"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const word = words[wordIndex];
  typingText.textContent = isDeleting
    ? word.substring(0, charIndex--)
    : word.substring(0, charIndex++);

  if (!isDeleting && charIndex === word.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, 500);
  } else {
    setTimeout(typeEffect, isDeleting ? 80 : 150);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// CONTACT FORM ALERT
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Pesan Anda Berhasil Dikirim");
    contactForm.reset();
  });
}

// GALLERY MODAL
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const galleryImages = document.querySelectorAll(".gallery-item img");
const closeBtn = document.querySelector(".close");

galleryImages.forEach(img => {
  img.addEventListener("click", function () {
    modal.style.display = "block";
    modalImg.src = this.src;
  });
});

if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });
}

window.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});