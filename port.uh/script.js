// script.js

document.addEventListener('DOMContentLoaded', function() {
    // Simple fade-in animation for home page elements
    const homeElements = document.querySelectorAll('.fade-in');
    homeElements.forEach((element, index) => {
        element.style.opacity = 0;
        element.style.transition = 'opacity 0.5s ease-in';
        setTimeout(() => {
            element.style.opacity = 1;
        }, 200 * index); // Staggered fade-in
    });

    // Optional: Form validation for contact page
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message sent! (This is a simulation.)');
            // In a real setup, use Fetch API to send data
        });
    }
});