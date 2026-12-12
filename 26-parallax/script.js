// Parallax functionality
const $hero = document.querySelector('.hero');
const $layers = $hero.querySelectorAll('.layer');
const $images = $hero.querySelectorAll('img');

// Lazy loading images
for (const $image of $images) {
    if ($image.complete) {
        $image.classList.add('is-loaded');
    } else {
        $image.addEventListener('load', () => {
            $image.classList.add('is-loaded');
        });
    }
}

// Mouse parallax
window.addEventListener('mousemove', (event) => {
    const ratioX = event.clientX / window.innerWidth - 0.5;
    const ratioY = event.clientY / window.innerHeight - 0.5;

    let index = 0;
    for (const $image of $images) {
        const translateX = -ratioX * 10 * index;
        const translateY = -ratioY * 10 * index;

        $image.style.transform = `translate(${translateX}px, ${translateY}px)`;
        index++;
    }
});

// Scroll parallax
window.addEventListener('scroll', () => {
    let index = 0;
    for (const $layer of $layers) {
        const translateY = window.scrollY * (1 - index / 8);
        $layer.style.transform = `translateY(${translateY}px)`;
        index++;
    }
});

// Confetti functionality
const canvas = document.querySelector('.confetti-canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Resize canvas to window size
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Create confetti instance
const myConfetti = confetti.create(canvas);

// Trigger confetti on mouse movement
window.addEventListener('mousemove', (event) => {
    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;

    myConfetti({
        particleCount: 3,
        startVelocity: 10,
        spread: 100,
        colors: ['#210002', '#ffaf1b','#ddd'],
        origin: {
            x: x,
            y: y
        }
    });
});



// Get the button
const toTopButton = document.getElementById("toTopButton");

// Show the button when scrolling down 100px
window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        toTopButton.style.display = "block";
    } else {
        toTopButton.style.display = "none";
    }
};

// Scroll to the top when the button is clicked
toTopButton.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

$(document).ready(function() {
    $('.carousel').slick({
        infinite: true,         // Ensure the carousel loops infinitely
        slidesToShow: 3,        // Show 3 slides at once
        slidesToScroll: 1,      // Scroll 1 slide at a time
        autoplay: true,         // Enable autoplay
        autoplaySpeed: 2000,    // Set speed of autoplay (in ms)
        arrows: false,          // Disable arrows (optional)
        dots: false,            // Disable dots (optional)
        responsive: [
            {
                breakpoint: 768, // Adjust for smaller screens
                settings: {
                    slidesToShow: 1,  // Show one slide at a time on small screens
                }
            }
        ]
    });
});

