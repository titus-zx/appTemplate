/* js/customers.js */
// Customer management UI logic

import { customerService, getLocalStorageItem } from './data.js';
import { formatDate } from './formatters.js';

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!getLocalStorageItem('isLoggedIn')) {
        window.location.href = 'index.html';
        return;
    }

    const customerTableBody = document.getElementById('customerTableBody');
    const emptyStateDiv = document.getElementById('emptyState');
    const loadingStateDiv = document.getElementById('loadingState');
    const searchCustomerInput = document.getElementById('searchCustomer');
    const filterStatusSelect = document.getElementById('filterStatus');
    const filterCategorySelect = document.getElementById('filterCategory');
    const filterCompanyInput = document.getElementById('filterCompany');
    const itemsPerPageSelect = document.getElementById('itemsPerPage');
    const firstPageBtn = document.getElementById('firstPage');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const lastPageBtn = document.getElementById('lastPage');
    const pageInfoSpan = document.getElementById('pageInfo');
    const totalCountSpan = document.getElementById('totalCount');
    const addNewCustomerBtn = document.getElementById('addNewCustomer');
    const emptyStateAddCustomerBtn = document.getElementById('emptyStateAddCustomer');

    // Modals
    const customerModal = document.getElementById('customerModal');
    const deleteModal = document.getElementById('deleteModal');
    const closeButtons = document.querySelectorAll('.close-button');
    const cancelButtons = document.querySelectorAll('.cancel-button');
    const customerForm = document.getElementById('customerForm');
    const confirmDeleteBtn = document.getElementById('confirmDelete');

    let currentCustomers = [];
    let currentPage = 1;
    let currentItemsPerPage = itemsPerPageSelect ? parseInt(itemsPerPageSelect.value) : 10;
    let customerToDeleteId = null;
    let isEditMode = false;

    // Render customers table
    const renderCustomers = (customersToRender) => {
        if (!customerTableBody) return;

        customerTableBody.innerHTML = '';

        if (customersToRender.length === 0) {
            if (emptyStateDiv) emptyStateDiv.style.display = 'flex';
            if (loadingStateDiv) loadingStateDiv.style.display = 'none';
            customerTableBody.closest('.table-wrapper').style.display = 'none';
            return;
        }

        if (emptyStateDiv) emptyStateDiv.style.display = 'none';
        if (loadingStateDiv) loadingStateDiv.style.display = 'none';
        customerTableBody.closest('.table-wrapper').style.display = 'block';

        customersToRender.forEach(customer => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td data-label="Customer ID" title="${customer.id}">${customer.id}</td>
                <td data-label="Customer Name" title="${customer.customerName}">${customer.customerName}</td>
                <td data-label="Email" title="${customer.email}">${customer.email}</td>
                <td data-label="Phone" title="${customer.phone}">${customer.phone}</td>
                <td data-label="Category" title="${customer.category || 'Personal'}">${customer.category || 'Personal'}</td>
                <td data-label="Company" title="${customer.company || '-'}">${customer.company || '-'}</td>
                <td data-label="Status">
                    <span class="badge badge-${customer.status.toLowerCase()}">${customer.status}</span>
                </td>
                <td data-label="Actions" class="actions">
                    <button class="icon-button edit-btn" data-id="${customer.id}" aria-label="Edit customer" title="Edit">
                        <i class="ph ph-pencil"></i>
                    </button>
                    <button class="icon-button delete-btn" data-id="${customer.id}" aria-label="Delete customer" title="Delete">
                        <i class="ph ph-trash"></i>
                    </button>
                </td>
            `;
            customerTableBody.appendChild(row);
        });

        // Attach event listeners to action buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const customerId = e.currentTarget.getAttribute('data-id');
                openEditModal(customerId);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const customerId = e.currentTarget.getAttribute('data-id');
                openDeleteModal(customerId);
            });
        });
    };

    // Apply filters
    const applyFilters = () => {
        const allCustomers = customerService.getAllCustomers();
        const searchTerm = searchCustomerInput ? searchCustomerInput.value.toLowerCase() : '';
        const statusFilter = filterStatusSelect ? filterStatusSelect.value : 'All';
        const categoryFilter = filterCategorySelect ? filterCategorySelect.value : 'All';
        const companyFilter = filterCompanyInput ? filterCompanyInput.value.toLowerCase() : '';

        currentCustomers = allCustomers.filter(customer => {
            const matchesSearch = !searchTerm ||
                customer.id.toLowerCase().includes(searchTerm) ||
                customer.customerName.toLowerCase().includes(searchTerm) ||
                customer.email.toLowerCase().includes(searchTerm) ||
                customer.phone.toLowerCase().includes(searchTerm);

            const matchesStatus = statusFilter === 'All' || customer.status === statusFilter;
            const matchesCategory = categoryFilter === 'All' || (customer.category || 'Personal') === categoryFilter;
            const matchesCompany = !companyFilter || (customer.company && customer.company.toLowerCase().includes(companyFilter));

            return matchesSearch && matchesStatus && matchesCategory && matchesCompany;
        });

        currentPage = 1;
        updatePagination();
    };

    // Update pagination
    const updatePagination = () => {
        const totalPages = Math.ceil(currentCustomers.length / currentItemsPerPage);
        const startIndex = (currentPage - 1) * currentItemsPerPage;
        const endIndex = startIndex + currentItemsPerPage;
        const customersToShow = currentCustomers.slice(startIndex, endIndex);

        renderCustomers(customersToShow);

        if (pageInfoSpan) pageInfoSpan.textContent = `Page ${currentPage} of ${totalPages || 1}`;
        if (totalCountSpan) totalCountSpan.textContent = `Total: ${currentCustomers.length} customers`;

        if (firstPageBtn) firstPageBtn.disabled = currentPage === 1;
        if (prevPageBtn) prevPageBtn.disabled = currentPage === 1;
        if (nextPageBtn) nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
        if (lastPageBtn) lastPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    };

    // Open modal for new customer
    const openNewCustomerModal = () => {
        isEditMode = false;
        customerForm.reset();
        document.getElementById('modalCustomerId').value = '';
        document.getElementById('modalStatus').value = 'Active';
        document.getElementById('modalCategory').value = 'Personal';
        document.getElementById('modalCountry').value = 'Indonesia';
        document.getElementById('customerModalTitle').innerHTML = '<i class="ph ph-user-plus"></i> New Customer';
        customerModal.classList.add('show');
    };

    // Open modal for editing customer
    const openEditModal = (customerId) => {
        const customer = customerService.getCustomerById(customerId);
        if (!customer) return;

        isEditMode = true;
        document.getElementById('modalCustomerId').value = customer.id;
        document.getElementById('modalCustomerName').value = customer.customerName;
        document.getElementById('modalEmail').value = customer.email;
        document.getElementById('modalPhone').value = customer.phone;
        document.getElementById('modalCategory').value = customer.category || 'Personal';
        document.getElementById('modalCompany').value = customer.company || '';
        document.getElementById('modalStatus').value = customer.status;
        document.getElementById('modalAddress').value = customer.address || '';
        document.getElementById('modalCity').value = customer.city || '';
        document.getElementById('modalCountry').value = customer.country || 'Indonesia';
        document.getElementById('modalNotes').value = customer.notes || '';

        document.getElementById('customerModalTitle').innerHTML = '<i class="ph ph-pencil"></i> Edit Customer';
        customerModal.classList.add('show');
    };

    // Open delete confirmation modal
    const openDeleteModal = (customerId) => {
        customerToDeleteId = customerId;
        deleteModal.classList.add('show');
    };

    // Save customer (create or update)
    const saveCustomer = (e) => {
        e.preventDefault();

        const customerData = {
            customerName: document.getElementById('modalCustomerName').value,
            email: document.getElementById('modalEmail').value,
            phone: document.getElementById('modalPhone').value,
            category: document.getElementById('modalCategory').value,
            company: document.getElementById('modalCompany').value,
            status: document.getElementById('modalStatus').value,
            address: document.getElementById('modalAddress').value,
            city: document.getElementById('modalCity').value,
            country: document.getElementById('modalCountry').value,
            notes: document.getElementById('modalNotes').value
        };

        try {
            if (isEditMode) {
                customerData.id = document.getElementById('modalCustomerId').value;
                customerService.updateCustomer(customerData);
                showToast('Customer updated successfully', 'success');
            } else {
                customerService.createCustomer(customerData);
                showToast('Customer created successfully', 'success');
            }

            customerModal.classList.remove('show');
            applyFilters();
        } catch (error) {
            showToast(error.message || 'Error saving customer', 'error');
        }
    };

    // Delete customer
    const deleteCustomer = () => {
        if (!customerToDeleteId) return;

        try {
            const success = customerService.deleteCustomer(customerToDeleteId);
            if (success) {
                showToast('Customer deleted successfully', 'success');
                deleteModal.classList.remove('show');
                applyFilters();
            } else {
                showToast('Failed to delete customer', 'error');
            }
        } catch (error) {
            showToast(error.message || 'Error deleting customer', 'error');
        }

        customerToDeleteId = null;
    };

    // Event listeners
    if (addNewCustomerBtn) addNewCustomerBtn.addEventListener('click', openNewCustomerModal);
    if (emptyStateAddCustomerBtn) emptyStateAddCustomerBtn.addEventListener('click', openNewCustomerModal);
    if (customerForm) customerForm.addEventListener('submit', saveCustomer);
    if (confirmDeleteBtn) confirmDeleteBtn.addEventListener('click', deleteCustomer);

    if (searchCustomerInput) {
        searchCustomerInput.addEventListener('input', applyFilters);
    }
    if (filterStatusSelect) {
        filterStatusSelect.addEventListener('change', applyFilters);
    }
    if (filterCategorySelect) {
        filterCategorySelect.addEventListener('change', applyFilters);
    }
    if (filterCompanyInput) {
        filterCompanyInput.addEventListener('input', applyFilters);
    }

    if (itemsPerPageSelect) {
        itemsPerPageSelect.addEventListener('change', () => {
            currentItemsPerPage = parseInt(itemsPerPageSelect.value);
            currentPage = 1;
            updatePagination();
        });
    }

    if (firstPageBtn) firstPageBtn.addEventListener('click', () => { currentPage = 1; updatePagination(); });
    if (prevPageBtn) prevPageBtn.addEventListener('click', () => { if (currentPage > 1) { currentPage--; updatePagination(); } });
    if (nextPageBtn) nextPageBtn.addEventListener('click', () => { currentPage++; updatePagination(); });
    if (lastPageBtn) lastPageBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(currentCustomers.length / currentItemsPerPage);
        currentPage = totalPages;
        updatePagination();
    });

    // Close modals
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            customerModal.classList.remove('show');
            deleteModal.classList.remove('show');
        });
    });

    cancelButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            customerModal.classList.remove('show');
            deleteModal.classList.remove('show');
        });
    });

    // Close modal on outside click
    [customerModal, deleteModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        }
    });

    // Initialize
    applyFilters();
});
