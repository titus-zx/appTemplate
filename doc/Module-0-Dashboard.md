# Module 0: Dashboard - Data Specification

## Module Overview
**Module Name**: Dashboard / Home  
**Module ID**: Module-0-Dashboard  
**Purpose**: Display key performance indicators (KPIs) and visual analytics for sales data  
**File**: [home.html](file:///c:/Workspace/xapiens/appTemplate/src/home.html)

---

## Menu Integration

| Property | Value |
|----------|-------|
| **Display Name** | Dashboard |
| **Menu Icon** | ph-chart-line |
| **Menu Section** | MAIN |
| **Menu Order** | 1 |
| **Header Title** | Dashboard |
| **Header Subtitle** | - |
| **Page Identifier** | home |
| **File Name** | home.html |

### Generated Code

**menu.html entry:**
```html
<li><a href="home.html" data-page="home" role="menuitem">
        <i class="ph ph-chart-line"></i>
        <span>Dashboard</span>
    </a></li>
```

**header.js entry:**
```javascript
'home': { title: 'Dashboard', icon: 'ph-chart-line' }
```

**HTML title:**
```html
<title>Dashboard - SmartApp</title>
```

---

## 1. KPI Cards Section

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **Key Performance Indicators** | title | - | - | - | Section header for KPI cards |
| 2 | Total Orders | number | N | Y | calculated (display) | Total count of all orders |
| 3 | Total Orders Trend | text | N | Y | calculated (display) | Percentage change vs last month |
| 4 | Total Revenue | number | N | Y | calculated (display) | Sum of all order amounts |
| 5 | Total Revenue Trend | text | N | Y | calculated (display) | Percentage change vs last month |
| 6 | Active Customers | number | N | Y | calculated (display) | Count of unique customers with orders |
| 7 | Active Customers Trend | text | N | Y | calculated (display) | Percentage change vs last month |
| 8 | Pending Orders | number | N | Y | calculated (display) | Count of orders with "Pending" status |
| 9 | Pending Orders Trend | text | N | Y | calculated (display) | Percentage change vs last month |

### KPI Card Details

#### Total Orders
- **Calculation**: Count of all sales orders
- **Display Format**: Integer (e.g., "156")
- **Icon**: ph-shopping-cart
- **Color Theme**: Purple
- **Data Source**: salesOrders collection
- **Update Frequency**: Real-time (on data change)

#### Total Revenue
- **Calculation**: Sum of totalAmount from all orders
- **Display Format**: Currency (Rp X,XXX,XXX)
- **Icon**: ph-currency-dollar
- **Color Theme**: Pink
- **Data Source**: salesOrders.totalAmount
- **Update Frequency**: Real-time (on data change)

#### Active Customers
- **Calculation**: Count of unique customerName values
- **Display Format**: Integer (e.g., "42")
- **Icon**: ph-users
- **Color Theme**: Blue
- **Data Source**: Distinct salesOrders.customerName
- **Update Frequency**: Real-time (on data change)

#### Pending Orders
- **Calculation**: Count of orders where status = "Pending"
- **Display Format**: Integer (e.g., "23")
- **Icon**: ph-clock
- **Color Theme**: Green
- **Data Source**: salesOrders filtered by status
- **Update Frequency**: Real-time (on data change)

### Trend Indicators

| Trend Type | Icon | Color | Description |
|------------|------|-------|-------------|
| Positive | ph-arrow-up | Green | Indicates increase vs previous period |
| Negative | ph-arrow-down | Red | Indicates decrease vs previous period |

**Trend Format**: "{percentage}% vs last month"  
**Examples**: "12% vs last month", "8% vs last month"

---

## 2. Charts Section

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **Sales Charts** | title | - | - | - | Section header for charts |
| 2 | Chart Month Filter | date | N | Y | dropdown | Month/Year selector for filtering chart data |
| 3 | Orders by Status | chart | N | Y | pie chart | Distribution of orders by status |
| 4 | Daily Orders | chart | N | Y | line chart | Daily order count trend for selected month |

### Chart Specifications

#### Chart Month Filter
- **Type**: Dropdown select
- **Options**: Dynamic list of months with order data
- **Format**: "Month YYYY" (e.g., "December 2024")
- **Default**: Current month
- **Behavior**: Updates both charts when changed
- **Data Source**: Unique month-year combinations from order dates

#### Orders by Status (Pie Chart)
- **Chart Type**: Pie Chart
- **Library**: Chart.js
- **Data Source**: Sales orders filtered by selected month
- **Grouping**: By order status
- **Labels**: Status names (Pending, Processing, Shipped, Delivered, Cancelled)
- **Values**: Count of orders per status
- **Colors**:
  - Light Purple: #c084fc
  - Indigo: #818cf8
  - Purple-400: #a78bfa
  - Blue-400: #60a5fa
  - Sky-400: #38bdf8
- **Legend**: Displayed
- **Responsive**: Yes

**Data Structure**:
```javascript
{
  labels: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
  datasets: [{
    data: [count1, count2, count3, count4, count5],
    backgroundColor: ["#c084fc", "#818cf8", "#a78bfa", "#60a5fa", "#38bdf8"]
  }]
}
```

#### Daily Orders (Line Chart)
- **Chart Type**: Line Chart
- **Library**: Chart.js
- **Data Source**: Sales orders filtered by selected month
- **X-Axis**: Days of the month (1-31)
- **Y-Axis**: Order count
- **Line Color**: #3b82f6 (Blue)
- **Fill**: Yes, with opacity (rgba(59, 130, 246, 0.1))
- **Tension**: 0.4 (curved line)
- **Y-Axis**: Begins at zero, integer steps
- **Responsive**: Yes

**Data Structure**:
```javascript
{
  labels: [1, 2, 3, ..., 31],
  datasets: [{
    label: "Orders",
    data: [count_day1, count_day2, ..., count_day31],
    borderColor: "#3b82f6",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    tension: 0.4,
    fill: true
  }]
}
```

---

## 3. Data Calculations

### 3.1 KPI Calculations

**Total Orders**
```javascript
totalOrders = salesOrders.length
```

**Total Revenue**
```javascript
totalRevenue = salesOrders.reduce((sum, order) => sum + order.totalAmount, 0)
```

**Active Customers**
```javascript
activeCustomers = new Set(salesOrders.map(order => order.customerName)).size
```

**Pending Orders**
```javascript
pendingOrders = salesOrders.filter(order => order.status === "Pending").length
```

### 3.2 Chart Data Calculations

**Orders by Status (for selected month)**
```javascript
// Filter orders by selected month/year
monthlyOrders = salesOrders.filter(order => {
  orderMonth === selectedMonth && orderYear === selectedYear
})

// Group by status
statusCounts = {
  "Pending": count,
  "Processing": count,
  "Shipped": count,
  "Delivered": count,
  "Cancelled": count
}
```

**Daily Orders (for selected month)**
```javascript
// Get days in selected month
daysInMonth = new Date(year, month + 1, 0).getDate()

// Count orders per day
dailyCounts = Array(daysInMonth).fill(0)
monthlyOrders.forEach(order => {
  day = new Date(order.orderDate).getDate()
  dailyCounts[day - 1]++
})
```

---

## 4. Display Specifications

### 4.1 KPI Card Layout
- **Grid**: 4 columns on desktop, responsive on mobile
- **Card Structure**:
  - Icon (colored circle)
  - Label (text)
  - Value (large number/currency)
  - Trend (arrow + percentage)

### 4.2 KPI Card Colors
| KPI | Icon Color | Class |
|-----|------------|-------|
| Total Orders | Purple | `.kpi-icon.purple` |
| Total Revenue | Pink | `.kpi-icon.pink` |
| Active Customers | Blue | `.kpi-icon.blue` |
| Pending Orders | Green | `.kpi-icon.green` |

### 4.3 Charts Layout
- **Grid**: 2 columns on desktop (pie + line)
- **Responsive**: Stack vertically on mobile
- **Chart Controls**: Month selector above charts
- **Chart Containers**: Equal height, responsive width

---

## 5. Data Sources

### 5.1 Primary Data Source
- **Source**: localStorage key `salesOrders`
- **Format**: JSON array of order objects
- **Service**: `salesOrderService` from data.js

### 5.2 Data Dependencies
All dashboard metrics depend on the sales orders data:
```javascript
{
  id: "SO-XXX",
  customerName: "string",
  orderDate: "YYYY-MM-DD",
  totalAmount: number,
  status: "Pending|Processing|Shipped|Delivered|Cancelled",
  items: [...],
  createdAt: "ISO datetime",
  updatedAt: "ISO datetime"
}
```

---

## 6. Update Triggers

### 6.1 Real-Time Updates
KPIs and charts update automatically when:
- New order is created
- Existing order is updated
- Order is deleted
- Page is loaded/refreshed

### 6.2 User-Triggered Updates
- **Chart Month Filter**: User selects different month
  - Updates both pie chart and line chart
  - Filters data to selected month/year

---

## 7. Accessibility Features

### 7.1 ARIA Labels
- KPI section: `aria-label="Key Performance Indicators"`
- Charts section: `aria-label="Sales Charts"`
- Chart month select: Proper label association

### 7.2 Semantic HTML
- Section elements for logical grouping
- Heading hierarchy (h3 for chart titles)
- Canvas elements for charts

---

## 8. Chart Configuration

### 8.1 Common Chart Options
```javascript
{
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom'
    }
  }
}
```

### 8.2 Pie Chart Specific
- No additional axes
- Legend at bottom
- Percentage/count tooltips

### 8.3 Line Chart Specific
- Y-axis starts at 0
- Integer step size (1)
- Grid lines enabled
- Filled area under line

---

## 9. Performance Considerations

### 9.1 Data Loading
- Charts initialize on page load
- Data fetched from localStorage (fast)
- No external API calls

### 9.2 Chart Updates
- Use Chart.js `.update()` method
- Only update data, not recreate charts
- Efficient re-rendering

### 9.3 Calculations
- All calculations performed client-side
- Minimal processing for KPIs
- Chart data pre-aggregated before rendering

---

## 10. Error Handling

### 10.1 No Data Scenarios
- **No Orders**: Display 0 for all KPIs
- **No Data for Selected Month**: Empty charts with message
- **Missing Chart Elements**: Graceful degradation

### 10.2 Chart Initialization
- Check for canvas elements before initialization
- Verify Chart.js library loaded
- Handle missing data gracefully

---

## 11. Integration Points

### 11.1 Data Service
- **Module**: data.js
- **Service**: salesOrderService
- **Methods Used**:
  - `getAllOrders()` - Fetch all orders for calculations

### 11.2 Chart Library
- **Library**: Chart.js (CDN)
- **Version**: Latest from CDN
- **Documentation**: https://www.chartjs.org/

### 11.3 Related Modules
- **Sales Module**: Source of order data
- **Theme Module**: Color scheme integration

---

## 12. Future Enhancements

### 12.1 Potential KPIs
- Average Order Value
- Conversion Rate
- Top Products
- Revenue by Customer

### 12.2 Potential Charts
- Revenue Trend (line chart)
- Top Customers (bar chart)
- Product Distribution (pie chart)
- Monthly Comparison (bar chart)

### 12.3 Filters
- Date range selector
- Status filter
- Customer filter
- Product filter

---

## 13. Business Rules

### 13.1 KPI Calculation Rules
1. All KPIs calculated from complete dataset
2. Trends show comparison to previous month
3. Currency values formatted with Rp prefix
4. Counts displayed as integers

### 13.2 Chart Display Rules
1. Charts filter by selected month only
2. Empty months show zero values, not gaps
3. Status colors consistent across charts
4. Month selector shows only months with data

---

## Version History
| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-12-06 | System | Initial dashboard specification |
