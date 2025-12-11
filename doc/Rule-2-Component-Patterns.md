# Component Patterns

## Purpose
This document contains reusable HTML patterns for common UI components. Copy-paste these patterns when creating new modules to ensure consistency and save time.

---

## 1. Filter Section Pattern **[CRITICAL: FLEXIBLE GRID WITH RATIO]**

### Standard Filter Section
```html
<div class="section-header">
    <div class="filter-grid">
        <!-- Filter 1: Search (3 columns) -->
        <div class="filter-input-wrapper">
            <i class="ph ph-magnifying-glass"></i>
            <input type="text" id="search{Entity}" placeholder="Search ..." 
                aria-label="Search by {fields}">
        </div>
        
        <!-- Filter 2: Date/Category (2 columns) -->
        <div class="filter-input-wrapper">
            <i class="ph ph-calendar"></i>
            <input type="date" id="filterFromDate" aria-label="Filter from date">
        </div>
        
        <!-- Filter 3: Date/Category (2 columns) - OPTIONAL -->
        <div class="filter-input-wrapper">
            <i class="ph ph-calendar"></i>
            <input type="date" id="filterToDate" aria-label="Filter to date">
        </div>
        
        <!-- Filter 4: Status (2 columns) - OPTIONAL -->
        <div class="filter-input-wrapper">
            <i class="ph ph-funnel"></i>
            <select id="filter{Property}" aria-label="Filter by {property}">
                <option value="All">All {Property}</option>
                <option value="{Value1}">{Value1}</option>
                <option value="{Value2}">{Value2}</option>
            </select>
        </div>
    </div>
    
    <!-- Action Button (NO inline styles) -->
    <button id="addNew{Entity}" class="btn btn-primary">
        <i class="ph ph-plus"></i>
        New {Entity}
    </button>
</div>
```

**GRID RATIO SYSTEM**:
- **Search field**: 3 columns (wider)
- **Other fields**: 2 columns each (narrower)
- **Total**: Can have 2, 3, or 4 filters
- **Examples**:
  - 2 filters: Search (3) + Status (2) = 5 columns
  - 3 filters: Search (3) + Date (2) + Status (2) = 7 columns
  - 4 filters: Search (3) + Date (2) + Date (2) + Status (2) = 9 columns

**CSS Implementation**:
```css
.filter-grid {
    display: grid;
    grid-template-columns: 3fr 2fr 2fr 2fr;
    gap: var(--spacing-md);
}
```

**CRITICAL RULES**:
- ✅ **NO inline styles** - Button width (200px) applied via CSS
- ✅ **NO HTML comments** between filter wrappers (only in documentation)
- ✅ **NO extra blank lines** between elements
- ✅ First filter (search) always gets 3 columns
- ✅ Remaining filters get 2 columns each
- ✅ All filter inputs must be 40px height
- ✅ Primary button width: 200px (via CSS: `.section-header .btn-primary`)

**Variables to Replace**:
- `{Entity}` - Singular entity name (e.g., "Order", "Customer")
- `{Property}` - Filter property (e.g., "Status", "Category")
- `{Value1}`, `{Value2}` - Filter options
- `{fields}` - Searchable fields description

---

## 2. Data Table Pattern

### Complete Data Table
```html
<div class="data-grid" aria-labelledby="{entity}TableTitle">
    <h4 id="{entity}TableTitle" class="visually-hidden">{Entity} Table</h4>
    
    <div class="table-wrapper">
        <table class="data-table" role="grid">
            <thead>
                <tr>
                    <!-- Column Headers -->
                    <th scope="col" aria-sort="descending">
                        <i class="ph ph-{icon}"></i>
                        {Column Name}
                    </th>
                    <!-- Repeat for each column -->
                    
                    <!-- Actions Column -->
                    <th scope="col">
                        <i class="ph ph-gear"></i>
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody id="{entity}TableBody">
                <!-- Rows will be injected here by JavaScript -->
            </tbody>
        </table>
    </div>
    
    <!-- Empty State -->
    <div id="emptyState" class="empty-state" style="display: none;" role="alert">
        <div class="empty-state-icon">
            <i class="ph ph-inbox"></i>
        </div>
        <h3>No {Entities} Found</h3>
        <p>There are no {entities} matching your criteria. Try adjusting your filters or create a new {entity}.</p>
        <button class="btn btn-primary" id="emptyStateAdd{Entity}">
            <i class="ph ph-plus"></i>
            Create First {Entity}
        </button>
    </div>
    
    <!-- Loading State -->
    <div id="loadingState" class="loading-state" style="display: none;" role="status" aria-live="polite">
        <div class="spinner"></div>
        <p>Loading {entities}...</p>
    </div>
</div>
```

**Variables to Replace**:
- `{entity}` - Lowercase singular (e.g., "order", "customer")
- `{Entity}` - Capitalized singular (e.g., "Order", "Customer")
- `{entities}` - Lowercase plural (e.g., "orders", "customers")
- `{Entities}` - Capitalized plural (e.g., "Orders", "Customers")
- `{icon}` - Phosphor icon name for each column

---

## 3. Pagination Pattern

```html
<div class="pagination-section" aria-label="Pagination controls">
    <div class="pagination-info">
        <label for="itemsPerPage">Show:</label>
        <select id="itemsPerPage" aria-controls="{entity}TableBody">
            <option value="10">10 rows</option>
            <option value="25">25 rows</option>
            <option value="50">50 rows</option>
        </select>
        <span id="totalCount" class="total-count">Total: 0 {entities}</span>
    </div>
    
    <div class="pagination-controls">
        <button id="firstPage" class="pagination-btn pagination-btn-icon" 
            aria-label="First page" title="First page">
            <i class="ph ph-caret-double-left"></i>
        </button>
        <button id="prevPage" class="pagination-btn pagination-btn-icon" 
            aria-label="Previous page" title="Previous page">
            <i class="ph ph-caret-left"></i>
        </button>
        <span id="pageInfo" class="page-info" aria-live="polite">Page 1 of 1</span>
        <button id="nextPage" class="pagination-btn pagination-btn-icon" 
            aria-label="Next page" title="Next page">
            <i class="ph ph-caret-right"></i>
        </button>
        <button id="lastPage" class="pagination-btn pagination-btn-icon" 
            aria-label="Last page" title="Last page">
            <i class="ph ph-caret-double-right"></i>
        </button>
    </div>
</div>
```

---

## 4. Modal Pattern

### Add/Edit Modal
```html
<div id="{entity}Modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="{entity}ModalTitle">
    <div class="modal-content">
        <!-- Modal Header -->
        <div class="modal-header">
            <h2 id="{entity}ModalTitle">
                <i class="ph ph-{icon}"></i>
                New {Entity}
            </h2>
            <div class="modal-header-actions">
                <button type="submit" form="{entity}Form" class="icon-button save-button" 
                    aria-label="Save {entity}" title="Save">
                    <i class="ph ph-floppy-disk"></i>
                </button>
                <button type="button" class="close-button" aria-label="Close dialog">
                    <i class="ph ph-x"></i>
                </button>
            </div>
        </div>
        
        <!-- Modal Body with Form -->
        <form id="{entity}Form">
            <div class="modal-body">
                <!-- Form sections go here -->
            </div>
        </form>
    </div>
</div>
```

### Delete Confirmation Modal
```html
<div id="deleteModal" class="modal" role="dialog" aria-modal="true" aria-labelledby="deleteModalTitle">
    <div class="modal-content modal-sm">
        <div class="modal-header">
            <h2 id="deleteModalTitle">
                <i class="ph ph-warning"></i>
                Confirm Delete
            </h2>
            <button class="close-button" aria-label="Close dialog">
                <i class="ph ph-x"></i>
            </button>
        </div>
        
        <div class="modal-body">
            <div class="warning-message">
                <i class="ph ph-warning-circle"></i>
                <p>Are you sure you want to delete this {entity}? This action cannot be undone.</p>
            </div>
        </div>
        
        <div class="modal-footer">
            <button class="btn btn-outline cancel-button">
                <i class="ph ph-x"></i>
                Cancel
            </button>
            <button id="confirmDelete" class="btn btn-danger">
                <i class="ph ph-trash"></i>
                Delete {Entity}
            </button>
        </div>
    </div>
</div>
```

---

## 5. Form Section Pattern

### Basic Form Section
```html
<div class="form-section">
    <h3 class="form-section-title">
        <i class="ph ph-{icon}"></i>
        {Section Title}
    </h3>
    
    <div class="form-grid">
        <!-- Text Input -->
        <div class="input-group">
            <label for="modal{FieldName}">
                <i class="ph ph-{icon}"></i>
                {Field Label} <span class="required">*</span>
            </label>
            <input type="text" id="modal{FieldName}" name="{fieldName}" 
                required aria-required="true" placeholder="Enter {field}">
        </div>
        
        <!-- Select/Dropdown -->
        <div class="input-group">
            <label for="modal{FieldName}">
                <i class="ph ph-{icon}"></i>
                {Field Label} <span class="required">*</span>
            </label>
            <select id="modal{FieldName}" name="{fieldName}" required aria-required="true">
                <option value="{value1}">{Value1}</option>
                <option value="{value2}">{Value2}</option>
            </select>
        </div>
        
        <!-- Date Input -->
        <div class="input-group">
            <label for="modal{FieldName}">
                <i class="ph ph-calendar"></i>
                {Field Label} <span class="required">*</span>
            </label>
            <input type="date" id="modal{FieldName}" name="{fieldName}" 
                required aria-required="true">
        </div>
        
        <!-- Number Input -->
        <div class="input-group">
            <label for="modal{FieldName}">
                <i class="ph ph-{icon}"></i>
                {Field Label}
            </label>
            <input type="number" id="modal{FieldName}" name="{fieldName}" 
                readonly aria-readonly="true" placeholder="{placeholder}">
        </div>
        
        <!-- Textarea (Full Width) -->
        <div class="input-group full-width">
            <label for="modal{FieldName}">
                <i class="ph ph-note"></i>
                {Field Label}
            </label>
            <textarea id="modal{FieldName}" name="{fieldName}" 
                aria-label="{Field} notes" placeholder="{placeholder}"></textarea>
        </div>
    </div>
</div>
```

---

## 6. KPI Card Pattern

### Single KPI Card
```html
<div class="kpi-card">
    <div class="kpi-icon {color}">
        <i class="ph ph-{icon}"></i>
    </div>
    <div class="kpi-content">
        <div class="kpi-label">{KPI Label}</div>
        <div class="kpi-value" id="{kpiId}">0</div>
        <div class="kpi-trend positive">
            <i class="ph ph-arrow-up"></i>
            <span>{percentage}% vs last month</span>
        </div>
    </div>
</div>
```

**Color Options**: `purple`, `pink`, `blue`, `green`  
**Trend Classes**: `positive` (green), `negative` (red)

### KPI Section (Multiple Cards)
```html
<section class="kpi-section" aria-label="Key Performance Indicators">
    <!-- Repeat KPI card pattern for each metric -->
</section>
```

---

## 7. Chart Pattern

### Chart Container
```html
<section class="charts-section" aria-label="{Chart Section Label}">
    <!-- Chart Controls (optional) -->
    <div class="chart-controls">
        <div class="input-group">
            <select id="chart{Filter}" class="form-select">
                <!-- Options will be populated by JS -->
            </select>
        </div>
    </div>
    
    <!-- Charts Row -->
    <div class="charts-row">
        <!-- Pie Chart -->
        <div class="chart-container chart-container-pie">
            <h3>{Chart Title}</h3>
            <div class="canvas-wrapper">
                <canvas id="{chartId}Chart"></canvas>
            </div>
        </div>
        
        <!-- Line Chart -->
        <div class="chart-container chart-container-line">
            <h3>{Chart Title}</h3>
            <div class="canvas-wrapper">
                <canvas id="{chartId}Chart"></canvas>
            </div>
        </div>
    </div>
</section>
```

---

## Quick Reference

### Common Icons
- Search: `ph-magnifying-glass`
- Calendar: `ph-calendar`
- Filter: `ph-funnel`
- Add: `ph-plus`
- Edit: `ph-pencil`
- Delete: `ph-trash`
- Save: `ph-floppy-disk`
- Close: `ph-x`
- User: `ph-user`
- Shopping Cart: `ph-shopping-cart`
- Currency: `ph-currency-dollar`
- Info: `ph-info`
- Warning: `ph-warning`
- Settings: `ph-gear`

### Common Button Classes
- Primary: `btn btn-primary`
- Secondary: `btn btn-secondary`
- Outline: `btn btn-outline`
- Danger: `btn btn-danger`
- Small: `btn btn-sm`
- Icon Only: `icon-button`

### Common Input Wrapper
```html
<div class="filter-input-wrapper">
    <i class="ph ph-{icon}"></i>
    <input/select>
</div>
```

### Required Field Indicator
```html
<span class="required">*</span>
```

### Accessibility Attributes
- `aria-label` - For inputs without visible labels
- `aria-required="true"` - For required fields
- `aria-readonly="true"` - For readonly fields
- `aria-labelledby` - Link to heading/label
- `role="grid"` - For data tables
- `role="dialog"` - For modals
- `aria-modal="true"` - For modal dialogs
- - -  
 