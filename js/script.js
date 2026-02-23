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
