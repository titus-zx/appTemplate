/* js/charts.js */
import { salesOrderService } from './data.js';

let pieChartInstance = null;
let lineChartInstance = null;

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
            options: commonOptions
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
