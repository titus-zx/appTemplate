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

// Sample Data Structure for Sales Orders
// Sample Data Generator
const generateMockOrders = () => {
    const orders = [];
    const products = [
        { name: "Product A", price: 625000 },
        { name: "Product B", price: 750000 },
        { name: "Product C", price: 100167 },
        { name: "Product D", price: 2500000 },
        { name: "Product E", price: 150000 }
    ];
    const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
    const customers = ["Budi Santoso", "Siti Nurhaliza", "Ahmad Wijaya", "Dewi Lestari", "Rina Kurnia", "Eko Prasetyo"];

    // Generate orders for December 2024 (and some for Jan 2025)
    for (let day = 1; day <= 31; day++) {
        // Generate 1-3 orders per day to vary the line chart
        const ordersPerDay = Math.floor(Math.random() * 3) + 1;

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
                items: [{ product: randomProduct.name, quantity: quantity, price: randomProduct.price }],
                createdAt: new Date(dateStr).toISOString(),
                updatedAt: new Date(dateStr).toISOString()
            });
        }
    }
    return orders;
};

const initialSalesOrders = generateMockOrders();


// Initialize sales orders in localStorage if not already present
// Initialize sales orders in localStorage if not already present
const DATA_VERSION = 'v1.4'; // Increment this to force data reset
export function initializeSalesOrders() {
    const storedVersion = localStorage.getItem('dataVersion');
    if (!localStorage.getItem('salesOrders') || storedVersion !== DATA_VERSION) {
        setLocalStorageItem('salesOrders', initialSalesOrders);
        localStorage.setItem('dataVersion', DATA_VERSION);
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
    const statuses = ["Active", "Active", "Active", "Inactive", "Prospect"];

    names.forEach((name, index) => {
        const firstName = name.split(' ')[0].toLowerCase();
        const company = companies[index % companies.length];

        customers.push({
            id: `CU-${String(index + 1).padStart(4, '0')}`,
            customerName: name,
            email: `${firstName}${index + 1}@example.com`,
            phone: `+62 8${Math.floor(Math.random() * 90 + 10)}-${Math.floor(Math.random() * 9000 + 1000)}-${Math.floor(Math.random() * 9000 + 1000)}`,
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

