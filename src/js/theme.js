/* js/theme.js */
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;

    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'blue'; // Default to blue
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let currentTheme = body.getAttribute('data-theme');
            let newTheme;
            if (currentTheme === 'blue') {
                newTheme = 'purple';
            } else if (currentTheme === 'purple') {
                newTheme = 'green';
            } else {
                newTheme = 'blue';
            }
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (!icon) return;
        
        // Update icon based on theme
        if (theme === 'blue') {
            icon.className = 'ph ph-palette';
        } else if (theme === 'purple') {
            icon.className = 'ph ph-star';
        } else {
            icon.className = 'ph ph-leaf';
        }
    }
});
