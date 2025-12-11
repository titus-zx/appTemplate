/**
 * Sidebar Loader
 * Loads the menu.html and injects it into the page
 * Also handles setting the active state based on current page
 */
(function () {
    // Wait for Phosphor Icons to be fully loaded
    function waitForPhosphorIcons() {
        return new Promise((resolve) => {
            // Check if Phosphor Icons CSS is loaded
            function checkPhosphorIcons() {
                const testIcon = document.createElement('i');
                testIcon.className = 'ph ph-check';
                testIcon.style.position = 'absolute';
                testIcon.style.visibility = 'hidden';
                testIcon.style.left = '-9999px';
                document.body.appendChild(testIcon);

                try {
                    const computedStyle = window.getComputedStyle(testIcon, ':before');
                    const content = computedStyle.getPropertyValue('content');
                    const fontFamily = computedStyle.getPropertyValue('font-family');
                    document.body.removeChild(testIcon);

                    // Phosphor Icons is loaded if content is not empty/none and font-family contains Phosphor
                    return content && content !== 'none' && content !== '""' &&
                        fontFamily.includes('Phosphor');
                } catch (e) {
                    document.body.removeChild(testIcon);
                    return false;
                }
            }

            // If already loaded, resolve immediately
            if (checkPhosphorIcons()) {
                resolve();
                return;
            }

            // Wait for window load event
            if (document.readyState === 'complete') {
                // Already loaded, check periodically
                let attempts = 0;
                const maxAttempts = 50; // 5 seconds max
                const checkInterval = setInterval(() => {
                    attempts++;
                    if (checkPhosphorIcons() || attempts >= maxAttempts) {
                        clearInterval(checkInterval);
                        resolve();
                    }
                }, 100);
            } else {
                window.addEventListener('load', () => {
                    let attempts = 0;
                    const maxAttempts = 50; // 5 seconds max
                    const checkInterval = setInterval(() => {
                        attempts++;
                        if (checkPhosphorIcons() || attempts >= maxAttempts) {
                            clearInterval(checkInterval);
                            resolve();
                        }
                    }, 100);
                });
            }
        });
    }

    async function loadMenu() {
        try {
            // Wait for window to fully load
            if (document.readyState !== 'complete') {
                await new Promise(resolve => {
                    window.addEventListener('load', resolve);
                });
            }

            // Wait for Phosphor Icons to be fully loaded
            await waitForPhosphorIcons();

            // Get the current page name from the URL
            let currentPage = window.location.pathname.split('/').pop() || 'index.html';
            // Handle root path or index.html
            if (!currentPage || currentPage === '' || currentPage === 'index.html') {
                currentPage = 'home.html';
            }
            const pageName = currentPage.replace('.html', '');

            // Load the sidebar HTML
            const response = await fetch('menu.html');
            if (!response.ok) {
                throw new Error(`Failed to load sidebar: ${response.status}`);
            }

            const sidebarHTML = await response.text();

            // Find the sidebar container
            const sidebarContainer = document.querySelector('.sidebar-container');
            if (!sidebarContainer) {
                console.error('Could not find .sidebar-container to insert sidebar');
                return;
            }

            // Store the container's computed width to maintain it
            const containerWidth = sidebarContainer.offsetWidth || 280;

            // Inject the sidebar HTML (replace the container with sidebar content)
            sidebarContainer.outerHTML = sidebarHTML;

            // Immediately set width on the new sidebar to prevent layout shift
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                // Ensure width is maintained immediately
                sidebar.style.width = containerWidth + 'px';
                sidebar.style.minWidth = containerWidth + 'px';
                sidebar.style.maxWidth = containerWidth + 'px';
                sidebar.style.flexShrink = '0';

                // Force reflow to ensure CSS is applied
                void sidebar.offsetHeight;

                // Remove inline styles after a brief moment to let CSS take over
                setTimeout(() => {
                    sidebar.style.width = '';
                    sidebar.style.minWidth = '';
                    sidebar.style.maxWidth = '';
                    sidebar.style.flexShrink = '';
                }, 100);
            }

            // Set active state based on current page
            // Need to query again since we replaced the container
            const navLinks = document.querySelectorAll('.sidebar a[data-page]');
            navLinks.forEach(link => {
                const linkPage = link.getAttribute('data-page');
                // Remove active class from all links
                link.classList.remove('active');

                // Set active class based on current page
                if (pageName === 'index' || pageName === 'home') {
                    if (linkPage === 'home') {
                        link.classList.add('active');
                    }
                } else if (pageName === linkPage) {
                    link.classList.add('active');
                }
            });

            // Handle sidebar toggle
            const sidebarToggle = document.getElementById('sidebarToggle');
            if (sidebarToggle) {
                sidebarToggle.addEventListener('click', () => {
                    // On mobile, close the mobile menu
                    if (window.innerWidth <= 767) {
                        closeMobileMenu();
                    } else {
                        // On desktop, toggle sidebar collapse
                        document.body.classList.toggle('sidebar-collapsed');
                        const isCollapsed = document.body.classList.contains('sidebar-collapsed');

                        // Update icon
                        const icon = sidebarToggle.querySelector('i');
                        if (icon) {
                            icon.className = isCollapsed ? 'ph ph-caret-right' : 'ph ph-caret-left';
                        }
                    }
                });
            }

            // Mobile Menu Functionality
            initMobileMenu();

        } catch (error) {
            console.error('Error loading sidebar:', error);
        }
    }

    // Mobile Menu Functions
    function initMobileMenu() {
        // Create mobile menu toggle button
        createMobileMenuButton();

        // Handle overlay click to close menu
        const overlay = document.getElementById('mobileOverlay');
        if (overlay) {
            overlay.addEventListener('click', closeMobileMenu);
        }

        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.sidebar a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Small delay to allow navigation to start
                setTimeout(closeMobileMenu, 100);
            });
        });
    }

    function createMobileMenuButton() {
        // Check if button already exists
        if (document.querySelector('.mobile-menu-toggle')) {
            return;
        }

        // Create hamburger button
        const button = document.createElement('button');
        button.className = 'mobile-menu-toggle';
        button.setAttribute('aria-label', 'Toggle mobile menu');
        button.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        // Add click handler
        button.addEventListener('click', toggleMobileMenu);

        // Insert into header (find main-header or create container)
        const header = document.querySelector('.main-header');
        if (header) {
            // Insert at the beginning of header
            header.insertBefore(button, header.firstChild);
        }
    }

    function toggleMobileMenu() {
        document.body.classList.toggle('mobile-menu-open');
    }

    function closeMobileMenu() {
        document.body.classList.remove('mobile-menu-open');
    }

    // Start loading the menu
    loadMenu();
})();
