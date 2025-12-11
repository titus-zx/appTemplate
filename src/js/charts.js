/* js/charts.js */
import { salesOrderService } from './data.js';

// Register the datalabels plugin but disable it by default
// We'll enable it only for pie charts
// Only register if Chart.js is loaded (for pages that use charts)
if (typeof Chart !== 'undefined' && typeof ChartDataLabels !== 'undefined') {
    Chart.register(ChartDataLabels);
    Chart.defaults.plugins.datalabels.display = false;
}

let pieChartInstance = null;
let lineChartInstance = null;
let categoryPieChartInstance = null;
let categoryStackedBarChartInstance = null;

export const initDashboardCharts = () => {
    const chartMonthSelect = document.getElementById('chartMonth');
    const orderStatusCanvas = document.getElementById('orderStatusChart');
    const dailyOrdersCanvas = document.getElementById('dailyOrdersChart');

    if (!chartMonthSelect || !orderStatusCanvas || !dailyOrdersCanvas) return;

    // Populate Month Select based on available data
    const populateMonthSelect = () => {
        const allOrders = salesOrderService.getAllOrders();

        // Get unique Month-Year combinations
        const dates = new Set();
        allOrders.forEach(order => {
            const d = new Date(order.orderDate);
            dates.add(`${d.getMonth()}-${d.getFullYear()}`);
        });

        // Convert to array and sort descending (latest first)
        const sortedDates = Array.from(dates).map(str => {
            const [month, year] = str.split('-').map(Number);
            return { month, year };
        }).sort((a, b) => {
            if (a.year !== b.year) return b.year - a.year;
            return b.month - a.month;
        });

        // Clear existing options
        chartMonthSelect.innerHTML = '';

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        if (sortedDates.length === 0) {
            // Fallback if no data
            const now = new Date();
            const option = document.createElement('option');
            option.value = `${now.getMonth()}-${now.getFullYear()}`;
            option.textContent = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
            chartMonthSelect.appendChild(option);
        } else {
            sortedDates.forEach(({ month, year }) => {
                const option = document.createElement('option');
                option.value = `${month}-${year}`;
                option.textContent = `${monthNames[month]} ${year}`;
                chartMonthSelect.appendChild(option);
            });
        }
    };

    populateMonthSelect();

    // Chart Options
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false, // Important for flex layout
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'rect', // Ensures square shape
                    padding: 20
                }
            }
        }
    };

    // Initialize Charts
    const initCharts = () => {
        // Pie Chart
        pieChartInstance = new Chart(orderStatusCanvas, {
            type: 'pie',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [
                        '#c084fc', // Light Purple
                        '#818cf8', // Indigo
                        '#a78bfa', // Purple-400
                        '#60a5fa', // Blue-400
                        '#38bdf8'  // Sky-400
                    ]
                }]
            },
            options: {
                ...commonOptions,
                plugins: {
                    ...commonOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        color: '#4b5563',
                        font: {
                            weight: 'bold',
                            size: 14
                        },
                        formatter: (value, context) => {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return percentage + '%';
                        }
                    }
                }
            }
        });

        // Line Chart
        lineChartInstance = new Chart(dailyOrdersCanvas, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Current Period',
                    data: [],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2
                }, {
                    label: 'Previous Period',
                    data: [],
                    borderColor: '#94a3b8',
                    backgroundColor: 'transparent',
                    tension: 0.4,
                    fill: false,
                    borderWidth: 2,
                    borderDash: [5, 5]  // Dashed line
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    };

    initCharts();
    updateCharts();

    // Event Listener
    chartMonthSelect.addEventListener('change', updateCharts);
};

const updateCharts = () => {
    const chartMonthSelect = document.getElementById('chartMonth');
    if (!chartMonthSelect || !pieChartInstance || !lineChartInstance) return;

    if (!chartMonthSelect.value) return;

    const [selectedMonth, selectedYear] = chartMonthSelect.value.split('-').map(Number);

    const allOrders = salesOrderService.getAllOrders();

    // Filter orders by month/year
    const monthlyOrders = allOrders.filter(order => {
        const orderDate = new Date(order.orderDate);
        return orderDate.getMonth() === selectedMonth && orderDate.getFullYear() === selectedYear;
    });

    // 1. Prepare Pie Chart Data (Status Distribution)
    // 1. Prepare Pie Chart Data (Status Distribution)
    const statusCounts = {};
    monthlyOrders.forEach(order => {
        statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
    });

    const pieLabels = Object.keys(statusCounts);
    const data = Object.values(statusCounts);

    // Define Colors Map (Light Pastel variants - 200 series)
    const statusColors = {
        'Pending': '#fde68a',   // Yellow (amber-200)
        'Processing': '#e9d5ff', // Purple (purple-200)
        'Shipped': '#bae6fd',    // Blue (sky-200)
        'Delivered': '#bbf7d0',  // Green (green-200)
        'Cancelled': '#fecdd3'   // Red/Rose (rose-200)
    };

    const backgroundColors = pieLabels.map(status => statusColors[status] || '#cbd5e1'); // Default fallback

    pieChartInstance.data.labels = pieLabels;
    pieChartInstance.data.datasets[0].data = data;
    pieChartInstance.data.datasets[0].backgroundColor = backgroundColors;
    pieChartInstance.update();

    // 2. Prepare Line Chart Data (Daily Trends)
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const dailyCounts = new Array(daysInMonth).fill(0);
    const lineLabels = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    monthlyOrders.forEach(order => {
        const day = new Date(order.orderDate).getDate();
        dailyCounts[day - 1]++;
    });

    // Calculate previous period (same month, previous year)
    const prevYear = selectedYear - 1;
    const prevMonthOrders = allOrders.filter(order => {
        const orderDate = new Date(order.orderDate);
        return orderDate.getMonth() === selectedMonth && orderDate.getFullYear() === prevYear;
    });

    const prevDaysInMonth = new Date(prevYear, selectedMonth + 1, 0).getDate();
    const prevDailyCounts = new Array(daysInMonth).fill(0);

    prevMonthOrders.forEach(order => {
        const day = new Date(order.orderDate).getDate();
        if (day <= daysInMonth) {  // Only include if day exists in current month
            prevDailyCounts[day - 1]++;
        }
    });

    lineChartInstance.data.labels = lineLabels;
    lineChartInstance.data.datasets[0].data = dailyCounts;
    lineChartInstance.data.datasets[1].data = prevDailyCounts;
    lineChartInstance.update();
};

// Category Charts Initialization
export const initCategoryCharts = () => {
    const chartMonthCategorySelect = document.getElementById('chartMonthCategory');
    const categoryFilterSelect = document.getElementById('categoryFilter');
    const orderCategoryCanvas = document.getElementById('orderCategoryChart');
    const dailyCategoryCanvas = document.getElementById('dailyCategoryChart');

    if (!chartMonthCategorySelect || !orderCategoryCanvas || !dailyCategoryCanvas) return;

    // Populate Month Select based on available data
    const populateMonthSelect = () => {
        const allOrders = salesOrderService.getAllOrders();

        // Get unique Month-Year combinations
        const dates = new Set();
        allOrders.forEach(order => {
            const d = new Date(order.orderDate);
            dates.add(`${d.getMonth()}-${d.getFullYear()}`);
        });

        // Convert to array and sort descending (latest first)
        const sortedDates = Array.from(dates).map(str => {
            const [month, year] = str.split('-').map(Number);
            return { month, year };
        }).sort((a, b) => {
            if (a.year !== b.year) return b.year - a.year;
            return b.month - a.month;
        });

        // Clear existing options
        chartMonthCategorySelect.innerHTML = '';

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        if (sortedDates.length === 0) {
            // Fallback if no data
            const now = new Date();
            const option = document.createElement('option');
            option.value = `${now.getMonth()}-${now.getFullYear()}`;
            option.textContent = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
            chartMonthCategorySelect.appendChild(option);
        } else {
            sortedDates.forEach(({ month, year }) => {
                const option = document.createElement('option');
                option.value = `${month}-${year}`;
                option.textContent = `${monthNames[month]} ${year}`;
                chartMonthCategorySelect.appendChild(option);
            });
        }
    };

    populateMonthSelect();

    // Chart Options
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'rect',
                    padding: 20
                }
            }
        }
    };

    // Initialize Category Pie Chart
    categoryPieChartInstance = new Chart(orderCategoryCanvas, {
        type: 'pie',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    '#fde68a', // Amber-200 for Electronics
                    '#e9d5ff', // Purple-200 for Clothing
                    '#bbf7d0', // Green-200 for Food
                    '#bae6fd'  // Sky-200 for Books
                ]
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                },
                datalabels: {
                    display: true,
                    color: '#4b5563',
                    font: {
                        weight: 'bold',
                        size: 14
                    },
                    formatter: (value, context) => {
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return percentage + '%';
                    }
                }
            }
        }
    });

    // Initialize Stacked Bar Chart
    categoryStackedBarChartInstance = new Chart(dailyCategoryCanvas, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'Electronics',
                    data: [],
                    backgroundColor: '#fde68a',
                    borderColor: '#fbbf24',
                    borderWidth: 1
                },
                {
                    label: 'Clothing',
                    data: [],
                    backgroundColor: '#e9d5ff',
                    borderColor: '#c084fc',
                    borderWidth: 1
                },
                {
                    label: 'Food',
                    data: [],
                    backgroundColor: '#bbf7d0',
                    borderColor: '#4ade80',
                    borderWidth: 1
                },
                {
                    label: 'Books',
                    data: [],
                    backgroundColor: '#bae6fd',
                    borderColor: '#38bdf8',
                    borderWidth: 1
                }
            ]
        },
        options: {
            ...commonOptions,
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });

    updateCategoryCharts();

    // Event Listeners
    chartMonthCategorySelect.addEventListener('change', updateCategoryCharts);
    if (categoryFilterSelect) {
        categoryFilterSelect.addEventListener('change', updateCategoryCharts);
    }
};

const updateCategoryCharts = () => {
    const chartMonthCategorySelect = document.getElementById('chartMonthCategory');
    const categoryFilterSelect = document.getElementById('categoryFilter');
    if (!chartMonthCategorySelect || !categoryPieChartInstance || !categoryStackedBarChartInstance) return;

    if (!chartMonthCategorySelect.value) return;

    const [selectedMonth, selectedYear] = chartMonthCategorySelect.value.split('-').map(Number);
    const selectedCategory = categoryFilterSelect ? categoryFilterSelect.value : 'All';

    const allOrders = salesOrderService.getAllOrders();

    // Filter orders by month/year
    const monthlyOrders = allOrders.filter(order => {
        const orderDate = new Date(order.orderDate);
        return orderDate.getMonth() === selectedMonth && orderDate.getFullYear() === selectedYear;
    });

    // 1. Prepare Category Pie Chart Data
    const categoryCounts = {};
    monthlyOrders.forEach(order => {
        // Get category from order items
        if (order.items && order.items.length > 0) {
            const category = order.items[0].category;
            if (category) {
                categoryCounts[category] = (categoryCounts[category] || 0) + 1;
            }
        }
    });

    const pieLabels = Object.keys(categoryCounts);
    const pieData = Object.values(categoryCounts);

    // Define category colors (matching pastel 200-series from Order by Status)
    const categoryColors = {
        'Electronics': '#fde68a',
        'Clothing': '#e9d5ff',
        'Food': '#bbf7d0',
        'Books': '#bae6fd'
    };

    const backgroundColors = pieLabels.map(category => categoryColors[category] || '#cbd5e1');

    categoryPieChartInstance.data.labels = pieLabels;
    categoryPieChartInstance.data.datasets[0].data = pieData;
    categoryPieChartInstance.data.datasets[0].backgroundColor = backgroundColors;
    categoryPieChartInstance.update();

    // 2. Prepare Stacked Bar Chart Data (Daily Orders by Category)
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const lineLabels = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    // Initialize daily counts for each category
    const categories = ['Electronics', 'Clothing', 'Food', 'Books'];
    const dailyCategoryCounts = {};
    categories.forEach(cat => {
        dailyCategoryCounts[cat] = new Array(daysInMonth).fill(0);
    });

    // Count orders by day and category
    monthlyOrders.forEach(order => {
        const day = new Date(order.orderDate).getDate();
        if (order.items && order.items.length > 0) {
            const category = order.items[0].category;
            if (category && dailyCategoryCounts[category]) {
                dailyCategoryCounts[category][day - 1]++;
            }
        }
    });

    // Update chart data based on filter
    categoryStackedBarChartInstance.data.labels = lineLabels;

    if (selectedCategory === 'All') {
        // Show all categories (stacked)
        categoryStackedBarChartInstance.data.datasets[0].data = dailyCategoryCounts['Electronics'];
        categoryStackedBarChartInstance.data.datasets[1].data = dailyCategoryCounts['Clothing'];
        categoryStackedBarChartInstance.data.datasets[2].data = dailyCategoryCounts['Food'];
        categoryStackedBarChartInstance.data.datasets[3].data = dailyCategoryCounts['Books'];

        // Show all datasets
        categoryStackedBarChartInstance.data.datasets.forEach(dataset => {
            dataset.hidden = false;
        });
    } else {
        // Show only selected category
        categoryStackedBarChartInstance.data.datasets.forEach((dataset, index) => {
            const categoryName = categories[index];
            if (categoryName === selectedCategory) {
                dataset.data = dailyCategoryCounts[categoryName];
                dataset.hidden = false;
            } else {
                dataset.hidden = true;
            }
        });
    }

    categoryStackedBarChartInstance.update();
};

