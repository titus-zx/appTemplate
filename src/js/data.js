/* js/data.js */

// Utility function to get data from localStorage
export function getLocalStorageItem(key, defaultValue) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
}

// Utility function to set data to localStorage
export function setLocalStorageItem(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Sample Data Generator
const generateMockOrders = () => {
    const orders = [];
    const products = [
        { name: "Product A", price: 625000, category: "Electronics" },
        { name: "Product B", price: 750000, category: "Clothing" },
        { name: "Product C", price: 100167, category: "Food" },
        { name: "Product D", price: 2500000, category: "Electronics" },
        { name: "Product E", price: 150000, category: "Books" }
    ];
    const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
    const customers = ["Budi Santoso", "Siti Nurhaliza", "Ahmad Wijaya", "Dewi Lestari", "Rina Kurnia", "Eko Prasetyo"];

    // Generate orders for December 2023 (previous period for comparison)
    for (let day = 1; day <= 31; day++) {
        // Generate 5-12 orders per day for previous year (slightly less than current)
        const ordersPerDay = Math.floor(Math.random() * 8) + 5; // 5-12 orders

        for (let i = 0; i < ordersPerDay; i++) {
            const dateStr = `2023-12-${day.toString().padStart(2, '0')}`;
            const randomProduct = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;

            orders.push({
                id: `SO-${orders.length + 1001}`,
                customerName: customers[Math.floor(Math.random() * customers.length)],
                orderDate: dateStr,
                totalAmount: randomProduct.price * quantity,
                status: statuses[Math.floor(Math.random() * statuses.length)],
                items: [{ product: randomProduct.name, quantity: quantity, price: randomProduct.price, category: randomProduct.category }],
                createdAt: new Date(dateStr).toISOString(),
                updatedAt: new Date(dateStr).toISOString()
            });
        }
    }

    // Generate orders for December 2024 (current period)
    for (let day = 1; day <= 31; day++) {
        // Generate 5-15 orders per day to vary the line chart
        const ordersPerDay = Math.floor(Math.random() * 11) + 5; // 5-15 orders

        for (let i = 0; i < ordersPerDay; i++) {
            const dateStr = `2024-12-${day.toString().padStart(2, '0')}`;
            const randomProduct = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;

            orders.push({
                id: `SO-${orders.length + 1001}`,
                customerName: customers[Math.floor(Math.random() * customers.length)],
                orderDate: dateStr,
                totalAmount: randomProduct.price * quantity,
                status: statuses[Math.floor(Math.random() * statuses.length)],
                items: [{ product: randomProduct.name, quantity: quantity, price: randomProduct.price, category: randomProduct.category }],
                createdAt: new Date(dateStr).toISOString(),
                updatedAt: new Date(dateStr).toISOString()
            });
        }
    }
    return orders;
};

const initialSalesOrders = generateMockOrders();


// Initialize sales orders in localStorage if not already present
// Data Version - Increment when data structure changes to force regeneration
// Format: MAJOR.MINOR.PATCH (semantic versioning)
// - MAJOR: Breaking changes (field renamed/removed)
// - MINOR: New fields, status values changed  
// - PATCH: Sample data improvements only
const DATA_VERSION = '1.2.0'; // v1.2.0: Added Category field (Personal/Corporate) to customers
export function initializeSalesOrders() {
    const storedVersion = localStorage.getItem('dataVersion');
    if (!localStorage.getItem('salesOrders') || storedVersion !== DATA_VERSION) {
        setLocalStorageItem('salesOrders', initialSalesOrders);
        // Version is set by initializeAllData()
    }
}

// Auto-initialize on module load
initializeSalesOrders();

// CRUD operations for Sales Orders
export const salesOrderService = {
    getAllOrders: () => {
        return getLocalStorageItem('salesOrders', []);
    },

    getOrderById: (id) => {
        const orders = salesOrderService.getAllOrders();
        return orders.find(order => order.id === id);
    },

    createOrder: (newOrder) => {
        const orders = salesOrderService.getAllOrders();
        // Generate a simple ID based on current timestamp or count for demo
        const newId = `SO-${String(orders.length + 1).padStart(3, '0')}`;
        const orderToSave = {
            ...newOrder,
            id: newId,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        orders.push(orderToSave);
        setLocalStorageItem('salesOrders', orders);
        return orderToSave;
    },

    updateOrder: (updatedOrder) => {
        let orders = salesOrderService.getAllOrders();
        const index = orders.findIndex(order => order.id === updatedOrder.id);
        if (index !== -1) {
            orders[index] = { ...orders[index], ...updatedOrder, updatedAt: new Date().toISOString() };
            setLocalStorageItem('salesOrders', orders);
            return orders[index];
        }
        return null; // Order not found
    },

    deleteOrder: (id) => {
        let orders = salesOrderService.getAllOrders();
        const initialLength = orders.length;
        orders = orders.filter(order => order.id !== id);
        setLocalStorageItem('salesOrders', orders);
        return orders.length < initialLength; // True if an item was removed
    }
};

// ============================================================================
// Centralized Data Initialization
// ============================================================================

/**
 * Initialize all application data with version checking
 * This function coordinates initialization of all data stores and manages versioning
 * 
 * When DATA_VERSION changes:
 * - All localStorage data is regenerated
 * - New version is stored
 * - Console logs the version change
 */
export function initializeAllData() {
    const storedVersion = localStorage.getItem('dataVersion');
    const isVersionMismatch = storedVersion !== DATA_VERSION;

    if (isVersionMismatch) {
        console.log(`Data version mismatch. Stored: ${storedVersion}, Current: ${DATA_VERSION}`);
        console.log('Regenerating all sample data...');
    }

    // Initialize all data stores
    initializeSalesOrders();
    initializeCustomers();
    // Add future data stores here (e.g., initializeProducts())

    // Store version after all data is initialized
    if (isVersionMismatch) {
        localStorage.setItem('dataVersion', DATA_VERSION);
        console.log(`Data initialized with version ${DATA_VERSION}`);
    }
}


// Sample Data Generator for Customers
const generateMockCustomers = () => {
    const customers = [];
    const names = [
        "Budi Santoso", "Siti Nurhaliza", "Ahmad Wijaya", "Dewi Lestari",
        "Rina Kurnia", "Eko Prasetyo", "Fitri Handayani", "Agus Setiawan",
        "Maya Sari", "Rizki Pratama", "Indah Permata", "Hendra Gunawan"
    ];
    const companies = [
        "PT Maju Jaya", "CV Sejahtera", "PT Sukses Bersama", "UD Makmur",
        "PT Teknologi Nusantara", "CV Digital Indonesia", null, null
    ];
    const cities = ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang", "Yogyakarta"];
    const statuses = ["Active", "Active", "Active", "Inactive", "Pending"];
    const categories = ["Personal", "Corporate"];

    names.forEach((name, index) => {
        const firstName = name.split(' ')[0].toLowerCase();
        const company = companies[index % companies.length];

        customers.push({
            id: `CU-${String(index + 1).padStart(4, '0')}`,
            customerName: name,
            email: `${firstName}${index + 1}@example.com`,
            phone: `+62 8${Math.floor(Math.random() * 90 + 10)}-${Math.floor(Math.random() * 9000 + 1000)}-${Math.floor(Math.random() * 9000 + 1000)}`,
            category: company ? "Corporate" : "Personal", // Corporate if has company, otherwise Personal
            company: company,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            address: `Jl. ${cities[index % cities.length]} No. ${Math.floor(Math.random() * 100 + 1)}`,
            city: cities[index % cities.length],
            country: "Indonesia",
            notes: index % 3 === 0 ? "VIP customer" : "",
            createdAt: new Date(2024, 11, Math.floor(Math.random() * 30 + 1)).toISOString(),
            updatedAt: new Date(2024, 11, Math.floor(Math.random() * 30 + 1)).toISOString()
        });
    });

    return customers;
};

const initialCustomers = generateMockCustomers();

// Initialize customers in localStorage
export function initializeCustomers() {
    const storedVersion = localStorage.getItem('dataVersion');
    if (!localStorage.getItem('customers') || storedVersion !== DATA_VERSION) {
        setLocalStorageItem('customers', initialCustomers);
        // Version is set by initializeAllData()
    }
}

// Auto-initialize customers
initializeCustomers();

// CRUD operations for Customers
export const customerService = {
    getAllCustomers: () => {
        return getLocalStorageItem('customers', []);
    },

    getCustomerById: (id) => {
        const customers = customerService.getAllCustomers();
        return customers.find(customer => customer.id === id);
    },

    createCustomer: (newCustomer) => {
        const customers = customerService.getAllCustomers();

        // Validate email uniqueness
        const emailExists = customers.some(c => c.email.toLowerCase() === newCustomer.email.toLowerCase());
        if (emailExists) {
            throw new Error('Email already exists');
        }

        // Validate phone uniqueness
        const phoneExists = customers.some(c => c.phone === newCustomer.phone);
        if (phoneExists) {
            throw new Error('Phone number already exists');
        }

        // Generate ID
        const newId = `CU-${String(customers.length + 1).padStart(4, '0')}`;
        const customerToSave = {
            ...newCustomer,
            id: newId,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        customers.push(customerToSave);
        setLocalStorageItem('customers', customers);
        return customerToSave;
    },

    updateCustomer: (updatedCustomer) => {
        let customers = customerService.getAllCustomers();
        const index = customers.findIndex(customer => customer.id === updatedCustomer.id);

        if (index === -1) {
            return null; // Customer not found
        }

        // Validate email uniqueness (excluding current customer)
        const emailExists = customers.some(c =>
            c.id !== updatedCustomer.id &&
            c.email.toLowerCase() === updatedCustomer.email.toLowerCase()
        );
        if (emailExists) {
            throw new Error('Email already exists');
        }

        // Validate phone uniqueness (excluding current customer)
        const phoneExists = customers.some(c =>
            c.id !== updatedCustomer.id &&
            c.phone === updatedCustomer.phone
        );
        if (phoneExists) {
            throw new Error('Phone number already exists');
        }

        customers[index] = {
            ...customers[index],
            ...updatedCustomer,
            updatedAt: new Date().toISOString()
        };
        setLocalStorageItem('customers', customers);
        return customers[index];
    },

    deleteCustomer: (id) => {
        // Check if customer has orders
        const orders = salesOrderService.getAllOrders();
        const customer = customerService.getCustomerById(id);

        if (customer) {
            const hasOrders = orders.some(order => order.customerName === customer.customerName);
            if (hasOrders) {
                throw new Error('Cannot delete customer with existing orders');
            }
        }

        let customers = customerService.getAllCustomers();
        const initialLength = customers.length;
        customers = customers.filter(customer => customer.id !== id);
        setLocalStorageItem('customers', customers);
        return customers.length < initialLength; // True if an item was removed
    }
};


// Product Service
const generateMockProducts = () => {
    return [
        {
            id: 'PR-001',
            productName: 'Laptop Dell XPS 15',
            category: 'Electronics',
            sku: 'LAPTOP-DELL-XPS15',
            price: 15000000,
            stockQuantity: 25,
            status: 'Active',
            description: 'High-performance laptop with 15-inch display',
            supplier: 'PT Elektronik Jaya',
            reorderLevel: 10,
            notes: 'Popular model, maintain stock levels',
            createdAt: new Date('2024-01-15').toISOString(),
            updatedAt: new Date('2024-01-15').toISOString()
        },
        {
            id: 'PR-002',
            productName: 'Cotton T-Shirt Blue',
            category: 'Clothing',
            sku: 'TSHIRT-BLU-M',
            price: 150000,
            stockQuantity: 50,
            status: 'Active',
            description: '100% cotton, medium size',
            supplier: 'CV Tekstil Indonesia',
            reorderLevel: 20,
            notes: '',
            createdAt: new Date('2024-02-01').toISOString(),
            updatedAt: new Date('2024-02-01').toISOString()
        },
        {
            id: 'PR-003',
            productName: 'Organic Coffee Beans 1kg',
            category: 'Food',
            sku: 'COFFEE-ORG-1KG',
            price: 250000,
            stockQuantity: 8,
            status: 'Active',
            description: 'Premium organic coffee beans',
            supplier: 'PT Kopi Nusantara',
            reorderLevel: 15,
            notes: 'Low stock - reorder soon',
            createdAt: new Date('2024-03-10').toISOString(),
            updatedAt: new Date('2024-03-10').toISOString()
        },
        {
            id: 'PR-004',
            productName: 'Programming Book - Python',
            category: 'Books',
            sku: 'BOOK-PY-101',
            price: 350000,
            stockQuantity: 30,
            status: 'Active',
            description: 'Complete Python programming guide',
            supplier: 'Toko Buku Ilmu',
            reorderLevel: 10,
            notes: '',
            createdAt: new Date('2024-04-05').toISOString(),
            updatedAt: new Date('2024-04-05').toISOString()
        },
        {
            id: 'PR-005',
            productName: 'Wireless Mouse',
            category: 'Electronics',
            sku: 'MOUSE-WL-BLK',
            price: 200000,
            stockQuantity: 100,
            status: 'Active',
            description: 'Ergonomic wireless mouse',
            supplier: 'PT Elektronik Jaya',
            reorderLevel: 25,
            notes: '',
            createdAt: new Date('2024-05-12').toISOString(),
            updatedAt: new Date('2024-05-12').toISOString()
        },
        {
            id: 'PR-006',
            productName: 'Denim Jeans',
            category: 'Clothing',
            sku: 'JEANS-DEN-L',
            price: 450000,
            stockQuantity: 5,
            status: 'Inactive',
            description: 'Classic denim jeans, large size',
            supplier: 'CV Tekstil Indonesia',
            reorderLevel: 10,
            notes: 'Discontinued model',
            createdAt: new Date('2024-06-20').toISOString(),
            updatedAt: new Date('2024-06-20').toISOString()
        },
        {
            id: 'PR-007',
            productName: 'Green Tea Pack',
            category: 'Food',
            sku: 'TEA-GRN-100',
            price: 75000,
            stockQuantity: 40,
            status: 'Active',
            description: 'Premium green tea, 100 bags',
            supplier: 'PT Kopi Nusantara',
            reorderLevel: 20,
            notes: '',
            createdAt: new Date('2024-07-08').toISOString(),
            updatedAt: new Date('2024-07-08').toISOString()
        },
        {
            id: 'PR-008',
            productName: 'Novel - Fiction',
            category: 'Books',
            sku: 'BOOK-FIC-001',
            price: 120000,
            stockQuantity: 0,
            status: 'Discontinued',
            description: 'Bestselling fiction novel',
            supplier: 'Toko Buku Ilmu',
            reorderLevel: 5,
            notes: 'Out of print',
            createdAt: new Date('2024-08-15').toISOString(),
            updatedAt: new Date('2024-08-15').toISOString()
        }
    ];
};

export const productService = {
    getAllProducts: () => {
        let products = getLocalStorageItem('products');
        if (!products || products.length === 0) {
            products = generateMockProducts();
            setLocalStorageItem('products', products);
        }
        return products;
    },

    getProductById: (id) => {
        const products = productService.getAllProducts();
        return products.find(p => p.id === id);
    },

    createProduct: (productData) => {
        const products = productService.getAllProducts();

        if (products.some(p => p.sku === productData.sku)) {
            throw new Error('SKU already exists');
        }

        const newProduct = {
            ...productData,
            id: `PR-${(products.length + 1).toString().padStart(3, '0')}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        products.push(newProduct);
        setLocalStorageItem('products', products);
        return newProduct;
    },

    updateProduct: (productData) => {
        const products = productService.getAllProducts();
        const index = products.findIndex(p => p.id === productData.id);

        if (index === -1) {
            throw new Error('Product not found');
        }

        if (products.some(p => p.sku === productData.sku && p.id !== productData.id)) {
            throw new Error('SKU already exists');
        }

        products[index] = {
            ...productData,
            createdAt: products[index].createdAt,
            updatedAt: new Date().toISOString()
        };

        setLocalStorageItem('products', products);
        return products[index];
    },

    deleteProduct: (id) => {
        const products = productService.getAllProducts();
        const filteredProducts = products.filter(p => p.id !== id);

        if (filteredProducts.length === products.length) {
            return false;
        }

        setLocalStorageItem('products', filteredProducts);
        return true;
    }
};

// ============================================================================
// Auto-initialize all data on module load
// This must be at the end of the file after all data generators are defined
// ============================================================================
initializeAllData();
