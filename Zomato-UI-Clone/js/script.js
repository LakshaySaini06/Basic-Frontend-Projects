document.addEventListener("DOMContentLoaded", function () {
    // 1. Fade-in the main content (paragraph + section) on load
    const mainText = document.querySelector('main p');
    const mainSection = document.querySelector('main section');

    if (mainText && mainSection) {
        mainText.style.opacity = 0;
        mainSection.style.opacity = 0;

        mainText.style.transition = "opacity 1.4s ease-in-out";
        mainSection.style.transition = "opacity 1.4s ease-in-out";

        setTimeout(() => {
            mainText.style.opacity = 1;
            mainSection.style.opacity = 1;
        }, 200); // small delay for smooth effect
    }

    // 2. Add JS-based scaling effect on nav links (optional, CSS hover also used)
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.style.transition = "transform 0.25s ease";

        link.addEventListener('mouseenter', () => {
            link.style.transform = "scale(1.12)";
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = "scale(1)";
        });

        link.addEventListener('focus', () => {
            link.style.transform = "scale(1.12)";
        });

        link.addEventListener('blur', () => {
            link.style.transform = "scale(1)";
        });
    });

    // 3. Optional: Change header background opacity on scroll for a subtle effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            // When scrolled down more than 50px, increase header opacity
            if (window.scrollY > 50) {
                header.style.background = "rgba(255, 255, 255, 0.95)";
                header.style.boxShadow = "0 2px 12px rgba(40,40,40,0.1)";
            } else {
                header.style.background = "rgba(255, 255, 255, 0.85)";
                header.style.boxShadow = "0 2px 8px rgba(40, 40, 40, 0.03)";
            }
        });
    }

    console.log("Zomato-style page script loaded.");
});
