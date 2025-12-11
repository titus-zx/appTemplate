/* js/ui.js */
// This file will handle dynamic UI updates and interactions.

import { salesOrderService, getLocalStorageItem, initializeSalesOrders } from './data.js';
import { formatDate, formatCurrency } from './formatters.js';
import { initDashboardCharts, initCategoryCharts } from './charts.js';

// Ensure data is initialized
initializeSalesOrders();

document.addEventListener('DOMContentLoaded', () => {
    // Initialize data first
    initializeSalesOrders();

    // Initialize Dashboard Charts (if elements exist)
    initDashboardCharts();
    initCategoryCharts();

    // Check if user is logged in on page load
    if (!getLocalStorageItem('isLoggedIn')) {
        window.location.href = 'index.html';
        return;
    }

    const salesOrderTableBody = document.getElementById('salesOrderTableBody');
    const emptyStateDiv = document.getElementById('emptyState');
    const loadingStateDiv = document.getElementById('loadingState');
    const searchOrderIdInput = document.getElementById('searchOrderId');
    const filterFromDateInput = document.getElementById('filterFromDate');
    const filterToDateInput = document.getElementById('filterToDate');
    const filterStatusSelect = document.getElementById('filterStatus');
    const applyFiltersBtn = document.getElementById('applyFilters');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const itemsPerPageSelect = document.getElementById('itemsPerPage');
    const firstPageBtn = document.getElementById('firstPage');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const lastPageBtn = document.getElementById('lastPage');
    const pageInfoSpan = document.getElementById('pageInfo');
    const totalCountSpan = document.getElementById('totalCount');
    const addNewOrderBtn = document.getElementById('addNewOrder');
    const quickAddOrderBtn = document.getElementById('quickAddOrder');
    const emptyStateAddOrderBtn = document.getElementById('emptyStateAddOrder');

    // Modals and their elements
    const orderModal = document.getElementById('orderModal');
    const deleteModal = document.getElementById('deleteModal');
    const closeButtons = document.querySelectorAll('.close-button');
    const cancelButtons = document.querySelectorAll('.cancel-button');
    const orderForm = document.getElementById('orderForm');
    const modalOrderIdInput = document.getElementById('modalOrderId');
    const modalCustomerNameInput = document.getElementById('modalCustomerName');
    const modalOrderDateInput = document.getElementById('modalOrderDate');
    const modalTotalAmountInput = document.getElementById('modalTotalAmount');
    const modalStatusSelect = document.getElementById('modalStatus');
    const modalNotesTextarea = document.getElementById('modalNotes');
    const lineItemsContainer = document.getElementById('lineItemsContainer');
    const addLineItemBtn = document.getElementById('addLineItem');
    const confirmDeleteBtn = document.getElementById('confirmDelete');

    let currentSalesOrders = [];
    let currentPage = 1;
    let currentItemsPerPage = itemsPerPageSelect ? parseInt(itemsPerPageSelect.value) : 10;
    let currentSortColumn = 'orderDate';
    let currentSortDirection = 'desc';
    let orderToDeleteId = null;

    const columnMap = {
        'Order ID': 'id',
        'Customer Name': 'customerName',
        'Order Date': 'orderDate',
        'Total Amount': 'totalAmount',
        'Status': 'status'
    };

    // Update KPI Cards
    const updateKPICards = (orders) => {
        const totalOrdersEl = document.getElementById('totalOrders');
        const totalRevenueEl = document.getElementById('totalRevenue');
        const activeCustomersEl = document.getElementById('activeCustomers');
        const pendingOrdersEl = document.getElementById('pendingOrders');

        if (totalOrdersEl) totalOrdersEl.textContent = orders.length;

        if (totalRevenueEl) {
            const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.totalAmount || 0), 0);
            totalRevenueEl.textContent = formatCurrency(totalRevenue);
        }

        if (activeCustomersEl) {
            const uniqueCustomers = new Set(orders.map(order => order.customerName));
            activeCustomersEl.textContent = uniqueCustomers.size;
        }

        if (pendingOrdersEl) {
            const pendingCount = orders.filter(order => order.status === 'Pending').length;
            pendingOrdersEl.textContent = pendingCount;
        }
    };

    const renderSalesOrders = (ordersToRender) => {
        salesOrderTableBody.innerHTML = '';
        if (ordersToRender.length === 0) {
            emptyStateDiv.style.display = 'block';
            return;
        }
        emptyStateDiv.style.display = 'none';

        ordersToRender.forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td data-label="Order ID" title="${order.id}">${order.id}</td>
                <td data-label="Customer Name" title="${order.customerName}">${order.customerName}</td>
                <td data-label="Order Date" title="${formatDate(order.orderDate)}">${formatDate(order.orderDate)}</td>
                <td data-label="Total Amount" title="${formatCurrency(order.totalAmount)}">${formatCurrency(order.totalAmount)}</td>
                <td data-label="Status"><span class="status-badge ${order.status.toLowerCase()}">${order.status}</span></td>
                <td data-label="Actions" class="actions">
                    <button class="btn-icon edit-btn" data-id="${order.id}" aria-label="Edit order ${order.id}" title="Edit">
                        <i class="ph ph-pencil"></i>
                    </button>
                    <button class="btn-icon delete-btn" data-id="${order.id}" aria-label="Delete order ${order.id}" title="Delete">
                        <i class="ph ph-trash"></i>
                    </button>
                </td>
            `;
            salesOrderTableBody.appendChild(row);
        });

        // Add event listeners for edit and delete buttons - FIX: use closest() to handle icon clicks
        salesOrderTableBody.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const btn = event.target.closest('.edit-btn');
                if (btn) openEditOrderModal(btn.dataset.id);
            });
        });

        salesOrderTableBody.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const btn = event.target.closest('.delete-btn');
                if (btn) openDeleteConfirmModal(btn.dataset.id);
            });
        });
    };

    const sortOrders = (orders, column, direction) => {
        return [...orders].sort((a, b) => {
            let valA = a[column];
            let valB = b[column];

            if (column === 'totalAmount') {
                valA = parseFloat(valA);
                valB = parseFloat(valB);
            } else if (column === 'orderDate') {
                valA = new Date(valA);
                valB = new Date(valB);
            }

            if (valA < valB) return direction === 'asc' ? -1 : 1;
            if (valA > valB) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    };

    const applyFiltersAndSort = () => {
        loadingStateDiv.style.display = 'block';
        let orders = salesOrderService.getAllOrders();

        // Update KPI cards with all orders (unfiltered)
        updateKPICards(orders);

        // Apply search filter
        const searchTerm = searchOrderIdInput.value.toLowerCase();
        if (searchTerm) {
            orders = orders.filter(order =>
                order.id.toLowerCase().includes(searchTerm) ||
                order.customerName.toLowerCase().includes(searchTerm)
            );
        }

        // Apply date range filter
        const fromDate = filterFromDateInput.value ? new Date(filterFromDateInput.value) : null;
        const toDate = filterToDateInput.value ? new Date(filterToDateInput.value) : null;

        orders = orders.filter(order => {
            const orderDateTime = new Date(order.orderDate);
            return (!fromDate || orderDateTime >= fromDate) && (!toDate || orderDateTime <= toDate);
        });

        // Apply status filter
        const statusFilter = filterStatusSelect.value;
        if (statusFilter !== 'All') {
            orders = orders.filter(order => order.status === statusFilter);
        }

        // Sort orders
        orders = sortOrders(orders, currentSortColumn, currentSortDirection);
        currentSalesOrders = orders;
        currentPage = 1;
        updatePagination();
        loadingStateDiv.style.display = 'none';
    };

    const updatePagination = () => {
        const totalItems = currentSalesOrders.length;
        const totalPages = Math.ceil(totalItems / currentItemsPerPage);
        const startIndex = (currentPage - 1) * currentItemsPerPage;
        const endIndex = Math.min(startIndex + currentItemsPerPage, totalItems);

        const paginatedOrders = currentSalesOrders.slice(startIndex, endIndex);
        renderSalesOrders(paginatedOrders);

        pageInfoSpan.textContent = `Page ${currentPage} of ${totalPages || 1}`;
        totalCountSpan.textContent = `Total: ${totalItems} ${totalItems === 1 ? 'order' : 'orders'}`;

        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalItems === 0;
    };

    // Event Listeners for Filters and Pagination - Only if table exists
    if (salesOrderTableBody) {
        if (applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', applyFiltersAndSort);
        }
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => {
                searchOrderIdInput.value = '';
                filterFromDateInput.value = '';
                filterToDateInput.value = '';
                filterStatusSelect.value = 'All';
                currentSortColumn = 'orderDate';
                currentSortDirection = 'desc';
                applyFiltersAndSort();
            });
        }
        if (itemsPerPageSelect) {
            itemsPerPageSelect.addEventListener('change', (event) => {
                currentItemsPerPage = parseInt(event.target.value);
                currentPage = 1;
                updatePagination();
            });
        }
        if (firstPageBtn) {
            firstPageBtn.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage = 1;
                    updatePagination();
                }
            });
        }
        if (prevPageBtn) {
            prevPageBtn.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    updatePagination();
                }
            });
        }
        if (nextPageBtn) {
            nextPageBtn.addEventListener('click', () => {
                const totalPages = Math.ceil(currentSalesOrders.length / currentItemsPerPage);
                if (currentPage < totalPages) {
                    currentPage++;
                    updatePagination();
                }
            });
        }
        if (lastPageBtn) {
            lastPageBtn.addEventListener('click', () => {
                const totalPages = Math.ceil(currentSalesOrders.length / currentItemsPerPage);
                if (currentPage < totalPages) {
                    currentPage = totalPages;
                    updatePagination();
                }
            });
        }

        // Sortable columns
        document.querySelectorAll('.data-table th').forEach(header => {
            header.addEventListener('click', () => {
                const headerText = header.textContent.trim();
                const column = columnMap[headerText];

                if (column) {
                    if (currentSortColumn === column) {
                        currentSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
                    } else {
                        currentSortColumn = column;
                        currentSortDirection = 'asc';
                    }

                    document.querySelectorAll('.data-table th').forEach(th => {
                        th.removeAttribute('aria-sort');
                    });
                    header.setAttribute('aria-sort', currentSortDirection === 'asc' ? 'ascending' : 'descending');

                    applyFiltersAndSort();
                }
            });
        });
    }

    // Modal related functions
    const focusableElementsString = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';
    let focusedElementBeforeModal = null;

    const openModal = (modalElement) => {
        focusedElementBeforeModal = document.activeElement;
        modalElement.classList.add('show');
        const focusableElements = modalElement.querySelectorAll(focusableElementsString);
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
    };

    const closeModal = (modalElement) => {
        modalElement.classList.remove('show');
        if (focusedElementBeforeModal) {
            focusedElementBeforeModal.focus();
            focusedElementBeforeModal = null;
        }
    };

    closeButtons.forEach(button => {
        button.addEventListener('click', (event) => closeModal(event.target.closest('.modal')));
    });

    cancelButtons.forEach(button => {
        button.addEventListener('click', (event) => closeModal(event.target.closest('.modal')));
    });

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (orderModal.classList.contains('show')) {
                closeModal(orderModal);
            } else if (deleteModal.classList.contains('show')) {
                closeModal(deleteModal);
            }
        }
    });

    orderModal.addEventListener('keydown', trapTabKey);
    deleteModal.addEventListener('keydown', trapTabKey);

    function trapTabKey(event) {
        if (event.key === 'Tab') {
            const modalElement = event.target.closest('.modal');
            if (!modalElement) return;

            const focusableElements = modalElement.querySelectorAll(focusableElementsString);
            const firstFocusableElement = focusableElements[0];
            const lastFocusableElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    lastFocusableElement.focus();
                    event.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    firstFocusableElement.focus();
                    event.preventDefault();
                }
            }
        }
    }

    window.addEventListener('click', (event) => {
        if (event.target === orderModal) {
            closeModal(orderModal);
        }
        if (event.target === deleteModal) {
            closeModal(deleteModal);
        }
    });

    const addLineItemRow = (product = '', quantity = 1, price = 0) => {
        const rowId = `line-item-${Date.now()}`;
        const div = document.createElement('div');
        div.classList.add('line-item-row');
        div.dataset.id = rowId;
        div.innerHTML = `
            <div class="line-item-field">
                <label>Product</label>
                <input type="text" class="line-item-product" placeholder="Product Name" value="${product}" aria-label="Product Name">
            </div>
            <div class="line-item-field">
                <label>Quantity</label>
                <input type="number" class="line-item-quantity" placeholder="Qty" value="${quantity}" min="1" aria-label="Quantity">
            </div>
            <div class="line-item-field">
                <label>Unit Price</label>
                <input type="number" class="line-item-price" placeholder="Price" value="${price}" step="0.01" aria-label="Unit Price">
            </div>
            <div class="line-item-field">
                <label>Subtotal</label>
                <input type="text" class="line-item-subtotal" placeholder="0.00" value="${(quantity * price).toFixed(2)}" readonly aria-readonly="true" aria-label="Subtotal">
            </div>
            <button type="button" class="remove-item-btn" aria-label="Remove line item"><i class="ph ph-trash"></i></button>
        `;
        lineItemsContainer.appendChild(div);

        div.querySelector('.remove-item-btn').addEventListener('click', () => {
            div.remove();
            calculateTotalAmount();
        });

        div.querySelectorAll('.line-item-quantity, .line-item-price').forEach(input => {
            input.addEventListener('input', calculateTotalAmount);
        });
        calculateTotalAmount();
    };

    const calculateTotalAmount = () => {
        let total = 0;
        lineItemsContainer.querySelectorAll('.line-item-row').forEach(row => {
            const quantity = parseFloat(row.querySelector('.line-item-quantity').value) || 0;
            const price = parseFloat(row.querySelector('.line-item-price').value) || 0;
            const subtotal = quantity * price;
            row.querySelector('.line-item-subtotal').value = subtotal.toFixed(2);
            total += subtotal;
        });
        modalTotalAmountInput.value = total.toFixed(2);
    };

    const openAddOrderModal = () => {
        orderForm.reset();
        modalOrderIdInput.value = 'Auto-generated';
        modalTotalAmountInput.value = '0.00';
        lineItemsContainer.innerHTML = '';
        addLineItemRow();
        openModal(orderModal);
    };

    if (addNewOrderBtn) {
        addNewOrderBtn.addEventListener('click', openAddOrderModal);
    }

    if (quickAddOrderBtn) {
        quickAddOrderBtn.addEventListener('click', openAddOrderModal);
    }

    if (emptyStateAddOrderBtn) {
        emptyStateAddOrderBtn.addEventListener('click', openAddOrderModal);
    }

    if (addLineItemBtn) {
        addLineItemBtn.addEventListener('click', () => addLineItemRow());
    }

    const showToast = (message, type = 'info', duration = 4000) => {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.classList.add('toast', type);
        toast.innerHTML = `
            <span class="toast-icon">${getToastIcon(type)}</span>
            <span class="toast-message">${message}</span>
        `;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, duration);
    };

    const getToastIcon = (type) => {
        switch (type) {
            case 'success': return '<i class="ph ph-check-circle"></i>';
            case 'error': return '<i class="ph ph-x-circle"></i>';
            case 'warning': return '<i class="ph ph-warning"></i>';
            case 'info': return '<i class="ph ph-info"></i>';
            default: return '<i class="ph ph-chat-circle"></i>';
        }
    };

    if (orderForm) {
        orderForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const orderId = modalOrderIdInput.value;
            const customerName = modalCustomerNameInput.value;
            const orderDate = modalOrderDateInput.value;
            const totalAmount = parseFloat(modalTotalAmountInput.value);
            const status = modalStatusSelect.value;
            const notes = modalNotesTextarea.value;

            const items = [];
            lineItemsContainer.querySelectorAll('.line-item-row').forEach(row => {
                const product = row.querySelector('.line-item-product').value;
                const quantity = parseFloat(row.querySelector('.line-item-quantity').value);
                const price = parseFloat(row.querySelector('.line-item-price').value);
                if (product && quantity > 0 && price >= 0) {
                    items.push({ product, quantity, price });
                }
            });

            if (!customerName || !orderDate || items.length === 0) {
                showToast('Please fill in all required fields and add at least one line item.', 'error');
                return;
            }

            const newOrderData = {
                customerName,
                orderDate,
                totalAmount,
                status,
                items,
                notes,
            };

            if (orderId === 'Auto-generated') {
                salesOrderService.createOrder(newOrderData);
                showToast('Order created successfully!', 'success');
            } else {
                salesOrderService.updateOrder({ ...newOrderData, id: orderId });
                showToast('Order updated successfully!', 'success');
            }

            closeModal(orderModal);
            applyFiltersAndSort();
        });
    }

    const openEditOrderModal = (id) => {
        const order = salesOrderService.getOrderById(id);
        if (order) {
            modalOrderIdInput.value = order.id;
            modalCustomerNameInput.value = order.customerName;
            modalOrderDateInput.value = order.orderDate;
            modalTotalAmountInput.value = order.totalAmount.toFixed(2);
            modalStatusSelect.value = order.status;
            modalNotesTextarea.value = order.notes || '';

            lineItemsContainer.innerHTML = '';
            order.items.forEach(item => addLineItemRow(item.product, item.quantity, item.price));
            if (order.items.length === 0) {
                addLineItemRow();
            }
            calculateTotalAmount();
            openModal(orderModal);
        }
    };

    const openDeleteConfirmModal = (id) => {
        orderToDeleteId = id;
        openModal(deleteModal);
    };

    confirmDeleteBtn.addEventListener('click', () => {
        if (orderToDeleteId) {
            const success = salesOrderService.deleteOrder(orderToDeleteId);
            if (success) {
                showToast('Order deleted successfully!', 'success');
            } else {
                showToast('Error deleting order.', 'error');
            }
            closeModal(deleteModal);
            applyFiltersAndSort();
            orderToDeleteId = null;
        }
    });

    // Initial render
    // Initial render - only if table exists
    if (salesOrderTableBody) {
        applyFiltersAndSort();
    } else {
        // If no table, we might still need to update KPIs for dashboard
        let orders = salesOrderService.getAllOrders();
        updateKPICards(orders);
    }

    // Sidebar menu active state
    document.addEventListener('click', (event) => {
        const navLink = event.target.closest('.main-nav a');
        if (navLink) {
            document.querySelectorAll('.main-nav a').forEach(nav => nav.classList.remove('active'));
            navLink.classList.add('active');
            const moduleTitle = document.querySelector('.module-title');
            if (moduleTitle) {
                moduleTitle.textContent = navLink.textContent.trim();
            }
        }

        const logoutButton = event.target.closest('.user-actions .icon-button');
        if (logoutButton && logoutButton.querySelector('.fa-sign-out-alt')) {
            event.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('authUser');
            window.location.href = 'index.html';
        }
    });

    function updateUserProfile() {
        const authUser = getLocalStorageItem('authUser');
        if (authUser) {
            const userName = document.querySelector('.user-profile .user-name');
            const userRole = document.querySelector('.user-profile .user-role');
            const avatar = document.querySelector('.user-profile .avatar');
            const userNameHeader = document.querySelector('.main-header .user-name-header');

            if (userName) userName.textContent = authUser.name;
            if (userRole) userRole.textContent = authUser.email;
            if (avatar) avatar.textContent = authUser.name.split(' ').map(n => n[0]).join('');
            if (userNameHeader) userNameHeader.textContent = authUser.name;
        }
    }

    updateUserProfile();
    window.addEventListener('load', () => {
        setTimeout(updateUserProfile, 300);
    });

    const defaultSortHeader = document.querySelector(`.data-table th:nth-child(${Object.keys(columnMap).indexOf('Order Date') + 1})`);
    if (defaultSortHeader) {
        defaultSortHeader.setAttribute('aria-sort', currentSortDirection === 'asc' ? 'ascending' : 'descending');
    }



});
