// Simple RSK World Portfolio JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Ensure cursor is visible (fix for previous custom cursor issues)
    document.documentElement.style.cursor = 'auto';
    document.body.style.cursor = 'auto';

    // Navigation Active State Management
    function updateActiveNavigation() {
        const currentPath = window.location.pathname;
        const currentPage = currentPath.split('/').pop() || 'index.html';

        // Remove active state from all navigation links
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Find and activate the current page link
        const activeLink = document.querySelector(`nav a[href="${currentPage}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Update navigation on page load
    updateActiveNavigation();
});