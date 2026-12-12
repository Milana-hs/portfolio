// Get the menu toggle button and the navbar
const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

// Add an event listener to toggle the 'open' class on the navbar
menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('open'); // Toggle 'open' class to show or hide the navbar
});
