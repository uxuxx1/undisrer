// Update year in footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.querySelector('.year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
