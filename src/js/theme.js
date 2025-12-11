/* js/theme.js */
document.addEventListener('DOMContentLoaded', () => {

    const themeModalHtml = `
            <div id="themeModal" class="modal">
                <div class="modal-content modal-sm">
                    <div class="modal-header">
                        <h2>Select Theme</h2>
                        <button class="close-button" aria-label="Close modal"><i class="ph ph-x"></i></button>
                    </div>
                    <div class="modal-body">
                        <div class="theme-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <button class="theme-btn" data-theme="" style="background: #f8f8f8; color: #1f2937; padding: 1rem; border: 2px solid #e5e7eb; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; width: 100%;">
                                <div style="width: 24px; height: 24px; background: #1f2937; border-radius: 6px;"></div>
                                <span>Default</span>
                            </button>
                            <button class="theme-btn" data-theme="blue" style="background: #eff6ff; color: #3b82f6; padding: 1rem; border: 2px solid #dbeafe; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; width: 100%;">
                                <div style="width: 24px; height: 24px; background: #3b82f6; border-radius: 6px;"></div>
                                <span>Blue</span>
                            </button>
                            <button class="theme-btn" data-theme="green" style="background: #f0fdf4; color: #10b981; padding: 1rem; border: 2px solid #dcfce7; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; width: 100%;">
                                <div style="width: 24px; height: 24px; background: #10b981; border-radius: 6px;"></div>
                                <span>Green</span>
                            </button>
                            <button class="theme-btn" data-theme="purple" style="background: #faf5ff; color: #9333ea; padding: 1rem; border: 2px solid #f3e8ff; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; width: 100%;">
                                <div style="width: 24px; height: 24px; background: #9333ea; border-radius: 6px;"></div>
                                <span>Purple</span>
                            </button>
                            <button class="theme-btn" data-theme="orange" style="background: #fff7ed; color: #f97316; padding: 1rem; border: 2px solid #ffedd5; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; width: 100%;">
                                <div style="width: 24px; height: 24px; background: #f97316; border-radius: 6px;"></div>
                                <span>Orange</span>
                            </button>
                            <button class="theme-btn" data-theme="red" style="background: #fef2f2; color: #dc2626; padding: 1rem; border: 2px solid #fee2e2; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; width: 100%;">
                                <div style="width: 24px; height: 24px; background: #dc2626; border-radius: 6px;"></div>
                                <span>Red</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

    // Inject modal if not exists
    if (!document.getElementById('themeModal')) {
        document.body.insertAdjacentHTML('beforeend', themeModalHtml);
    }

    const themeModal = document.getElementById('themeModal');
    const themeBtns = themeModal.querySelectorAll('.theme-btn');

    // Helper to open/close modal reused from existing UI logic or independent if simple
    const openThemeModal = () => {
        themeModal.classList.add('show');
    };

    const closeThemeModal = () => {
        themeModal.classList.remove('show');
    };

    // Close buttons
    themeModal.querySelectorAll('.close-button').forEach(btn => {
        btn.addEventListener('click', closeThemeModal);
    });

    // Click outside
    themeModal.addEventListener('click', (event) => {
        if (event.target === themeModal) closeThemeModal();
    });

    // Event Delegation for "Theme" menu item
    document.body.addEventListener('click', (e) => {
        const themeMenuItem = e.target.closest('#themeMenuItem');
        if (themeMenuItem) {
            e.preventDefault();
            openThemeModal();
        }
    });

    // 4. Handle Theme Selection and Visual State
    const updateActiveButton = (activeTheme) => {
        themeBtns.forEach(btn => {
            const btnTheme = btn.dataset.theme;
            if (btnTheme === activeTheme) {
                const borderColors = {
                    'blue': '#3b82f6',
                    'green': '#10b981',
                    'purple': '#9333ea',
                    'orange': '#f97316',
                    'red': '#dc2626',
                    '': '#1f2937'
                };
                const shadowColors = {
                    'blue': '#dbeafe',
                    'green': '#dcfce7',
                    'purple': '#f3e8ff',
                    'orange': '#ffedd5',
                    'red': '#fee2e2',
                    '': '#e5e7eb'
                };
                btn.style.borderColor = borderColors[activeTheme] || '#1f2937';
                btn.style.boxShadow = '0 0 0 2px ' + (shadowColors[activeTheme] || '#e5e7eb');
                btn.setAttribute('aria-pressed', 'true');
            } else {
                const defaultBorders = {
                    '': '#e5e7eb',
                    'blue': '#dbeafe',
                    'green': '#dcfce7',
                    'purple': '#f3e8ff',
                    'orange': '#ffedd5',
                    'red': '#fee2e2'
                };
                btn.style.borderColor = defaultBorders[btn.dataset.theme] || '#e5e7eb';
                btn.style.boxShadow = 'none';
                btn.setAttribute('aria-pressed', 'false');
            }
        });
    };

    // Load saved theme from localStorage
    // Use 'appTheme' Key to match previous consistent logic, ignoring the old 'theme' key from the original file
    const savedTheme = localStorage.getItem('appTheme') || '';
    document.body.setAttribute('data-theme', savedTheme);
    updateActiveButton(savedTheme);

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            if (theme) {
                document.body.setAttribute('data-theme', theme);
                localStorage.setItem('appTheme', theme);
            } else {
                document.body.removeAttribute('data-theme');
                localStorage.removeItem('appTheme');
            }

            updateActiveButton(theme);
            closeThemeModal();

            // Create and show toast
            const toast = document.createElement('div');
            toast.className = 'toast success';
            toast.innerHTML = `<span class="toast-icon"><i class="ph ph-check-circle"></i></span><span class="toast-message">Theme changed to ${theme || 'Default'}</span>`;
            const container = document.getElementById('toastContainer');
            if (container) {
                container.appendChild(toast);
                setTimeout(() => toast.remove(), 4000);
            }
        });
    });
});
