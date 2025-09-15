//tilt effect

VanillaTilt.init(document.querySelector(".d-model"), {
    max: 15,  /* Maximum tilt rotation */
    speed: 400, /* Animation speed */
    glare: true, /* Adds glare effect */
    "max-glare": 0.2, /* Glare intensity */
});

//particles effect
particlesJS("particles-js", {
    particles: {
        number: { value: 100, density: { enable: true, value_area: 800 } },
        color: { value: "#ffffff" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: false },
        size: { value: 4, random: true },
        line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.4, width: 1 },
        move: { enable: true, speed: 3, direction: "none", random: false, straight: false, out_mode: "out" }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" }
        },
        modes: {
            repulse: { distance: 100, duration: 0.4 }
        }
    },
    retina_detect: true
});


// navbar
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-link:not(.dropdown-toggle), .dropdown-item"); // Exclude dropdown toggle
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    // Close navbar on link click
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            if (window.innerWidth <= 991) { // Mobile/tablet views only
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
                bsCollapse.hide();
            }
        });
    });

    // Toggle dropdown on click (Fix for dropdowns not closing when clicked again)
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener("click", function (event) {
            event.preventDefault(); // Prevent default behavior
            const dropdownMenu = this.nextElementSibling;

            if (dropdownMenu.classList.contains("show")) {
                bootstrap.Dropdown.getInstance(this).hide(); // Close dropdown if open
            } else {
                new bootstrap.Dropdown(this).show(); // Open dropdown if closed
            }
        });
    });
});


//section five


// const track = document.querySelector('.carousel-track');
// const cards = document.querySelectorAll('.review-card');
// const leftArrow = document.querySelector('.left-arrow');
// const rightArrow = document.querySelector('.right-arrow');
// const dots = document.querySelectorAll('.dot');

// let currentIndex = 0;
// const totalCards = cards.length;
// let cardsToShow = 3; // Default for desktop

// // Function to update the number of cards to show based on screen size
// function updateCardsToShow() {
//     if (window.innerWidth <= 480) {
//         cardsToShow = 1;
//     } else if (window.innerWidth <= 768) {
//         cardsToShow = 2;
//     } else {
//         cardsToShow = 3;
//     }
//     updateCarousel();
// }

// // Function to update the carousel position
// function updateCarousel() {
//     const cardWidth = cards[0].offsetWidth + 20; // Including gap
//     track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

//     // Update dots
//     dots.forEach((dot, index) => {
//         dot.classList.toggle('active', index === currentIndex);
//     });

//     // Show/hide arrows
//     leftArrow.style.display = currentIndex === 0 ? 'none' : 'flex';
//     rightArrow.style.display = currentIndex >= Math.ceil(totalCards / cardsToShow) - 1 ? 'none' : 'flex';
// }

// // Event listeners for arrows
// leftArrow.addEventListener('click', () => {
//     if (currentIndex > 0) {
//         currentIndex--;
//         updateCarousel();
//     }
// });

// rightArrow.addEventListener('click', () => {
//     if (currentIndex < Math.ceil(totalCards / cardsToShow) - 1) {
//         currentIndex++;
//         updateCarousel();
//     }
// });

// // Event listeners for dots
// dots.forEach((dot, index) => {
//     dot.addEventListener('click', () => {
//         currentIndex = index;
//         updateCarousel();
//     });
// });

// // Update cards to show on window resize
// window.addEventListener('resize', () => {
//     updateCardsToShow();
// });

// // Initial setup
// updateCardsToShow();


const form = document.getElementById('form');
const result = document.getElementById('result');

form.addEventListener('submit', function(e) {
    const formData = new FormData(form);
    e.preventDefault();

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    result.innerHTML = "Please wait..."

    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                result.innerHTML = json.message;
            } else {
                console.log(response);
                result.innerHTML = json.message;
            }
        })
        .catch(error => {
            console.log(error);
            result.innerHTML = "Something went wrong!";
        })
        .then(function() {
            form.reset();
            setTimeout(() => {
                result.style.display = "none";
            }, 3000);
        });
});

