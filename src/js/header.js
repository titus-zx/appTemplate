/**
 * Header Loader
 * Loads the header.html and injects it into the page
 * Also handles setting the active page title/icon
 */
(function () {
    async function loadHeader() {
        try {
            // Wait for DOM to be ready if it's not
            if (document.readyState === 'loading') {
                await new Promise(resolve => window.addEventListener('DOMContentLoaded', resolve));
            }

            // Get the current page name from the URL
            let currentPage = window.location.pathname.split('/').pop() || 'index.html';
            // Handle root path or index.html
            if (!currentPage || currentPage === '' || currentPage === 'index.html') {
                currentPage = 'home.html';
            }
            const pageName = currentPage.replace('.html', '');

            // Load the header HTML
            const response = await fetch('header.html');
            if (!response.ok) {
                throw new Error(`Failed to load header: ${response.status}`);
            }

            const headerHTML = await response.text();

            // Find the header container
            const headerContainer = document.querySelector('.main-header-container');
            if (!headerContainer) {
                console.error('Could not find .main-header-container to insert header');
                return;
            }

            // Inject the header HTML (replace the container with header content)
            headerContainer.outerHTML = headerHTML;

            // Update page title and icon based on current page
            updatePageTitle(pageName);

            // Dispatch custom event
            document.dispatchEvent(new Event('headerLoaded'));

        } catch (error) {
            console.error('Error loading header:', error);
        }
    }

    function updatePageTitle(pageName) {
        const pageIcon = document.getElementById('pageIcon');
        const pageTitleText = document.getElementById('pageTitleText');

        if (!pageIcon || !pageTitleText) {
            console.warn('Page title elements not found');
            return;
        }

        // Define page configurations
        const pageConfig = {
            'home': {
                icon: 'ph-chart-line',
                title: 'Dashboard'
            },
            'sales': {
                icon: 'ph-shopping-cart',
                title: 'Sales Orders'
            },
            'customers': {
                icon: 'ph-users',
                title: 'Customers'
            },
            'products': {
                icon: 'ph-package',
                title: 'Products'
            },
            'index': {
                icon: 'ph-chart-line',
                title: 'Dashboard'
            }
        };

        const config = pageConfig[pageName] || { icon: 'ph-chart-line', title: 'Dashboard' };

        pageIcon.className = `ph ${config.icon}`;
        pageTitleText.textContent = config.title;
    }


    // Start loading the header
    loadHeader();
})();
