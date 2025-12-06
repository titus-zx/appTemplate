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
const initialSalesOrders = [
    {
        id: "SO-001",
        customerName: "Budi Santoso",
        orderDate: "2024-12-01",
        totalAmount: 1250000,
        status: "Pending",
        items: [{ product: "Product A", quantity: 2, price: 625000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-002",
        customerName: "Siti Nurhaliza",
        orderDate: "2024-11-28",
        totalAmount: 750000,
        status: "Completed",
        items: [{ product: "Product B", quantity: 1, price: 750000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-003",
        customerName: "Ahmad Wijaya",
        orderDate: "2024-11-25",
        totalAmount: 300500,
        status: "Cancelled",
        items: [{ product: "Product C", quantity: 3, price: 100167 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-004",
        customerName: "Dewi Lestari",
        orderDate: "2024-12-02",
        totalAmount: 2100000,
        status: "Pending",
        items: [{ product: "Product A", quantity: 4, price: 525000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-005",
        customerName: "Andi Prasetyo",
        orderDate: "2024-11-30",
        totalAmount: 99900,
        status: "Completed",
        items: [{ product: "Product D", quantity: 1, price: 99900 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-006",
        customerName: "Rina Kusuma",
        orderDate: "2024-11-29",
        totalAmount: 150000,
        status: "Pending",
        items: [{ product: "Product E", quantity: 5, price: 30000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-007",
        customerName: "Hendra Gunawan",
        orderDate: "2024-12-03",
        totalAmount: 500000,
        status: "Completed",
        items: [{ product: "Product A", quantity: 1, price: 500000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-008",
        customerName: "Maya Anggraini",
        orderDate: "2024-12-04",
        totalAmount: 600000,
        status: "Pending",
        items: [{ product: "Product F", quantity: 2, price: 300000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-009",
        customerName: "Rudi Hartono",
        orderDate: "2024-11-27",
        totalAmount: 180000,
        status: "Cancelled",
        items: [{ product: "Product G", quantity: 6, price: 30000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "SO-010",
        customerName: "Lina Marlina",
        orderDate: "2024-12-01",
        totalAmount: 420000,
        status: "Completed",
        items: [{ product: "Product H", quantity: 2, price: 210000 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Initialize sales orders in localStorage if not already present
export function initializeSalesOrders() {
    if (!localStorage.getItem('salesOrders')) {
        setLocalStorageItem('salesOrders', initialSalesOrders);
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
