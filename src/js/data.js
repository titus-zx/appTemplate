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
