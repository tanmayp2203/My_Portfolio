document.addEventListener('DOMContentLoaded', () => {
    // Basic Animation: Fading in the main title on the About page.
    const mainTitle = document.querySelector('.main-title');

    if (mainTitle) {
        // Initially hide the title using CSS (or it can be set via JS like this)
        mainTitle.style.opacity = '0';
        mainTitle.style.transform = 'translateY(10px)';

        // Fade it in after a short delay
        setTimeout(() => {
            mainTitle.style.transition = 'opacity 1s ease-out, transform 0.8s ease-out';
            mainTitle.style.opacity = '1';
            mainTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // You can add more complex functionality here, such as form validation
    // for the contact page, dynamic content loading, etc.
});