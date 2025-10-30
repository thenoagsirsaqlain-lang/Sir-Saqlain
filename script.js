// Button alert
document.getElementById("learnMore").addEventListener("click", () => {
  alert("Welcome Sir Saqlain! Let’s explore your stylish website together.");
});

// Smooth scroll effect
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Contact button message
document.getElementById("contactBtn").addEventListener("click", () => {
  alert("Thank you, Sir Saqlain! We'll reach out to you soon.");
});
