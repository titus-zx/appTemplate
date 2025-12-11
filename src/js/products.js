/* js/products.js */
// Product management UI logic

import { productService, getLocalStorageItem } from './data.js';
import { formatCurrency } from './formatters.js';

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!getLocalStorageItem('isLoggedIn')) {
        window.location.href = 'index.html';
        return;
    }

    const productTableBody = document.getElementById('productTableBody');
    const emptyStateDiv = document.getElementById('emptyState');
    const loadingStateDiv = document.getElementById('loadingState');
    const searchProductInput = document.getElementById('searchProduct');
    const filterCategorySelect = document.getElementById('filterCategory');
    const filterStatusSelect = document.getElementById('filterStatus');
    const itemsPerPageSelect = document.getElementById('itemsPerPage');
    const firstPageBtn = document.getElementById('firstPage');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const lastPageBtn = document.getElementById('lastPage');
    const pageInfoSpan = document.getElementById('pageInfo');
    const totalCountSpan = document.getElementById('totalCount');
    const addNewProductBtn = document.getElementById('addNewProduct');
    const emptyStateAddProductBtn = document.getElementById('emptyStateAddProduct');

    // Modals
    const productModal = document.getElementById('productModal');
    const deleteModal = document.getElementById('deleteModal');
    const closeButtons = document.querySelectorAll('.close-button');
    const cancelButtons = document.querySelectorAll('.cancel-button');
    const productForm = document.getElementById('productForm');
    const confirmDeleteBtn = document.getElementById('confirmDelete');

    let currentProducts = [];
    let currentPage = 1;
    let currentItemsPerPage = itemsPerPageSelect ? parseInt(itemsPerPageSelect.value) : 10;
    let productToDeleteId = null;
    let isEditMode = false;

    // Render products table
    const renderProducts = (productsToRender) => {
        if (!productTableBody) return;

        productTableBody.innerHTML = '';

        if (productsToRender.length === 0) {
            if (emptyStateDiv) emptyStateDiv.style.display = 'flex';
            if (loadingStateDiv) loadingStateDiv.style.display = 'none';
            productTableBody.closest('.table-wrapper').style.display = 'none';
            return;
        }

        if (emptyStateDiv) emptyStateDiv.style.display = 'none';
        if (loadingStateDiv) loadingStateDiv.style.display = 'none';
        productTableBody.closest('.table-wrapper').style.display = 'block';

        productsToRender.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td data-label="Product ID">${product.id}</td>
                <td data-label="Product Name">${product.productName}</td>
                <td data-label="Category">
                    <span class="badge badge-${product.category.toLowerCase()}">${product.category}</span>
                </td>
                <td data-label="SKU">${product.sku}</td>
                <td data-label="Price">${formatCurrency(product.price)}</td>
                <td data-label="Stock">${product.stockQuantity}</td>
                <td data-label="Status">
                    <span class="badge badge-${product.status.toLowerCase()}">${product.status}</span>
                </td>
                <td data-label="Actions" class="actions">
                    <button class="icon-button edit-btn" data-id="${product.id}" aria-label="Edit product" title="Edit">
                        <i class="ph ph-pencil"></i>
                    </button>
                    <button class="icon-button delete-btn" data-id="${product.id}" aria-label="Delete product" title="Delete">
                        <i class="ph ph-trash"></i>
                    </button>
                </td>
            `;
            productTableBody.appendChild(row);
        });

        // Attach event listeners to edit and delete buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => openEditModal(btn.dataset.id));
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => openDeleteModal(btn.dataset.id));
        });
    };

    // Apply filters and update display
    const applyFilters = () => {
        const searchTerm = searchProductInput ? searchProductInput.value.toLowerCase() : '';
        const categoryFilter = filterCategorySelect ? filterCategorySelect.value : 'All';
        const statusFilter = filterStatusSelect ? filterStatusSelect.value : 'All';

        const allProducts = productService.getAllProducts();

        currentProducts = allProducts.filter(product => {
            const matchesSearch = searchTerm === '' ||
                product.id.toLowerCase().includes(searchTerm) ||
                product.productName.toLowerCase().includes(searchTerm) ||
                product.sku.toLowerCase().includes(searchTerm);

            const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
            const matchesStatus = statusFilter === 'All' || product.status === statusFilter;

            return matchesSearch && matchesCategory && matchesStatus;
        });

        currentPage = 1;
        updatePagination();
    };

    // Update pagination
    const updatePagination = () => {
        const totalPages = Math.ceil(currentProducts.length / currentItemsPerPage);
        const startIndex = (currentPage - 1) * currentItemsPerPage;
        const endIndex = startIndex + currentItemsPerPage;
        const paginatedProducts = currentProducts.slice(startIndex, endIndex);

        renderProducts(paginatedProducts);

        if (pageInfoSpan) pageInfoSpan.textContent = `Page ${currentPage} of ${totalPages || 1}`;
        if (totalCountSpan) totalCountSpan.textContent = `Total: ${currentProducts.length} products`;

        if (firstPageBtn) firstPageBtn.disabled = currentPage === 1;
        if (prevPageBtn) prevPageBtn.disabled = currentPage === 1;
        if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;
        if (lastPageBtn) lastPageBtn.disabled = currentPage >= totalPages;
    };

    // Open modal for new product
    const openNewProductModal = () => {
        isEditMode = false;
        productForm.reset();
        document.getElementById('modalProductId').value = '';
        document.getElementById('modalStatus').value = 'Active';
        document.getElementById('modalCategory').value = 'Other';
        document.getElementById('productModalTitle').innerHTML = '<i class="ph ph-plus"></i> New Product';
        productModal.classList.add('show');
    };

    // Open modal for editing product
    const openEditModal = (productId) => {
        const product = productService.getProductById(productId);
        if (!product) return;

        isEditMode = true;
        document.getElementById('modalProductId').value = product.id;
        document.getElementById('modalProductName').value = product.productName;
        document.getElementById('modalCategory').value = product.category;
        document.getElementById('modalSKU').value = product.sku;
        document.getElementById('modalPrice').value = product.price;
        document.getElementById('modalStockQuantity').value = product.stockQuantity;
        document.getElementById('modalStatus').value = product.status;
        document.getElementById('modalDescription').value = product.description || '';
        document.getElementById('modalSupplier').value = product.supplier || '';
        document.getElementById('modalReorderLevel').value = product.reorderLevel || '';
        document.getElementById('modalNotes').value = product.notes || '';

        document.getElementById('productModalTitle').innerHTML = '<i class="ph ph-pencil"></i> Edit Product';
        productModal.classList.add('show');
    };

    // Open delete confirmation modal
    const openDeleteModal = (productId) => {
        productToDeleteId = productId;
        deleteModal.classList.add('show');
    };

    // Save product (create or update)
    const saveProduct = (e) => {
        e.preventDefault();

        const productData = {
            id: document.getElementById('modalProductId').value,
            productName: document.getElementById('modalProductName').value,
            category: document.getElementById('modalCategory').value,
            sku: document.getElementById('modalSKU').value,
            price: parseFloat(document.getElementById('modalPrice').value),
            stockQuantity: parseInt(document.getElementById('modalStockQuantity').value),
            status: document.getElementById('modalStatus').value,
            description: document.getElementById('modalDescription').value,
            supplier: document.getElementById('modalSupplier').value,
            reorderLevel: parseInt(document.getElementById('modalReorderLevel').value) || 0,
            notes: document.getElementById('modalNotes').value
        };

        try {
            if (isEditMode) {
                productService.updateProduct(productData);
                showToast('Product updated successfully', 'success');
            } else {
                productService.createProduct(productData);
                showToast('Product created successfully', 'success');
            }

            productModal.classList.remove('show');
            applyFilters();
        } catch (error) {
            showToast(error.message || 'Error saving product', 'error');
        }
    };

    // Delete product
    const deleteProduct = () => {
        if (!productToDeleteId) return;

        try {
            const success = productService.deleteProduct(productToDeleteId);
            if (success) {
                showToast('Product deleted successfully', 'success');
                deleteModal.classList.remove('show');
                applyFilters();
            } else {
                showToast('Failed to delete product', 'error');
            }
        } catch (error) {
            showToast(error.message || 'Error deleting product', 'error');
        }

        productToDeleteId = null;
    };

    // Event listeners
    if (addNewProductBtn) addNewProductBtn.addEventListener('click', openNewProductModal);
    if (emptyStateAddProductBtn) emptyStateAddProductBtn.addEventListener('click', openNewProductModal);
    if (productForm) productForm.addEventListener('submit', saveProduct);
    if (confirmDeleteBtn) confirmDeleteBtn.addEventListener('click', deleteProduct);

    if (searchProductInput) {
        searchProductInput.addEventListener('input', applyFilters);
    }
    if (filterCategorySelect) {
        filterCategorySelect.addEventListener('change', applyFilters);
    }
    if (filterStatusSelect) {
        filterStatusSelect.addEventListener('change', applyFilters);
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
        const totalPages = Math.ceil(currentProducts.length / currentItemsPerPage);
        currentPage = totalPages;
        updatePagination();
    });

    // Close modals
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            productModal.classList.remove('show');
            deleteModal.classList.remove('show');
        });
    });

    cancelButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            productModal.classList.remove('show');
            deleteModal.classList.remove('show');
        });
    });

    // Close modal on outside click
    [productModal, deleteModal].forEach(modal => {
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

// Toast notification helper
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="ph ph-${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : 'info'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
