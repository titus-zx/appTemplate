# Module Template Reference

## Purpose
This template serves as the standard structure for all new modules. Use this as a reference when creating new modules from data specifications.

---

## Standard HTML Template

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{ModuleName} - SmartApp</title>
    <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
    
    <!-- Optional: Add module-specific libraries here -->
    <!-- Example: <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> -->
    
    <!-- Standard Stylesheets -->
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/variables.css">
    <link rel="stylesheet" href="css/layout.css">
    <link rel="stylesheet" href="css/components.css">
    <link rel="stylesheet" href="css/responsive.css">
    
    <!-- Phosphor Icons -->
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
    <link rel="dns-prefetch" href="https://cdn.jsdelivr.net">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>

<body>
    <div class="app-container">
        <!-- Sidebar will be loaded here by menu.js -->
        <div class="sidebar-container"></div>
        
        <main class="main-content" role="main">
            <!-- Header will be loaded here by header.js -->
            <div class="main-header-container"></div>
            <script src="js/header.js"></script>


            <!-- MODULE-SPECIFIC CONTENT STARTS HERE -->
            
            <!-- Data Table Module (Sales, Customers, Products, etc.) -->
            <section class="module-section">
                <!-- Section Header: Filters + Action Button -->
                <div class="section-header">
                    <div class="filter-grid">
                        <div class="filter-input-wrapper">
                            <i class="ph ph-magnifying-glass"></i>
                            <input type="text" id="search{Module}" placeholder="Search ..."
                                aria-label="Search by...">
                        </div>
                        <!-- Add 2-3 more filters as needed -->
                    </div>
                    <button id="addNew{Module}" class="btn btn-primary">
                        <i class="ph ph-plus"></i>
                        New {Module}
                    </button>
                </div>
                
                <!-- Data Grid: Table + States -->
                <div class="data-grid" aria-labelledby="{module}TableTitle">
                    <h4 id="{module}TableTitle" class="visually-hidden">{Module} Table</h4>
                    <div class="table-wrapper">
                        <table class="data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col"><!-- Column headers --></th>
                                </tr>
                            </thead>
                            <tbody id="{module}TableBody">
                                <!-- Rows injected by JavaScript -->
                            </tbody>
                        </table>
                    </div>
                    <div id="emptyState" class="empty-state" style="display: none;" role="alert">
                        <!-- Empty state content -->
                    </div>
                    <div id="loadingState" class="loading-state" style="display: none;" role="status">
                        <!-- Loading state content -->
                    </div>
                </div>
                
                <!-- Pagination Section -->
                <div class="pagination-section" aria-label="Pagination controls">
                    <div class="pagination-info">
                        <label for="itemsPerPage">Show:</label>
                        <select id="itemsPerPage">
                            <option value="10">10 rows</option>
                            <option value="25">25 rows</option>
                            <option value="50">50 rows</option>
                        </select>
                        <span id="totalCount" class="total-count">Total: 0 items</span>
                    </div>
                    <div class="pagination-controls">
                        <!-- Pagination buttons -->
                    </div>
                </div>
            </section>
            
            <!-- MODULE-SPECIFIC CONTENT ENDS HERE -->
        </main>
    </div>

    <!-- Modals (if needed) -->
    <!-- Add/Edit Modal -->
    <!-- Delete Confirmation Modal -->

    <!-- Standard Scripts -->
    <script src="js/menu.js"></script>
    <script src="js/theme.js" type="module"></script>
    <script src="js/data.js" type="module"></script>
    
    <!-- Module-specific scripts -->
    <script src="js/{module}.js" type="module"></script>
    
    <script src="js/utils.js"></script>
    
    <!-- Toast Container -->
    <div class="toast-container" id="toastContainer"></div>
</body>

</html>
```

---

## Template Sections Explained

### 1. Head Section
**Always Include**:
- Standard meta tags
- Title (format: "{ModuleName} - SmartApp")
- Favicon
- All 5 standard stylesheets (in order)
- Phosphor Icons
- Google Fonts

**Conditionally Include**:
- Module-specific libraries (e.g., Chart.js for dashboard)

### 2. Body Structure
**Fixed Structure**:
```html
<div class="app-container">
    <div class="sidebar-container"></div>  <!-- Loaded by menu.js -->
    <main class="main-content">
        <div class="main-header-container"></div>  <!-- Loaded by header.js -->
        <script src="js/header.js"></script>
        
        <!-- Your module content here -->
    </main>
</div>
```

### 3. Module Content Section
**Pattern**:
```html
<section class="{module}-section">
    <!-- 1. Filters/Controls (optional) -->
    <!-- 2. Main Content (table/cards/charts) -->
    <!-- 3. Pagination (optional) -->
</section>
```

### 4. Scripts Section
**Always Include** (in order):
1. `menu.js` - Loads sidebar
2. `theme.js` - Theme management
3. `data.js` - Data services
4. Module-specific script
5. `utils.js` - Utility functions

**Always Include at End**:
- Toast container div

---

## Module Types

### Type 1: Data Table Module (e.g., Sales)
**Sections**:
- Filter section with search/date/status filters
- Data table with sortable columns
- Pagination controls
- Add/Edit modal
- Delete confirmation modal

**Example**: `sales.html`

### Type 2: Dashboard Module (e.g., Home)
**Sections**:
- KPI cards section
- Charts section with controls
- No modals needed

**Example**: `home.html`

### Type 3: Form Module (future)
**Sections**:
- Form sections with input groups
- Save/Cancel buttons
- Validation messages

---

## Naming Conventions

### File Names
- HTML: `{module}.html` (lowercase, e.g., `sales.html`, `customers.html`)
- JS: `js/{module}.js` (lowercase, e.g., `js/sales.js`)
- Spec: `doc/Module-{N}-{Name}.md` (PascalCase, e.g., `Module-1-Sales.md`)

### IDs
- Format: camelCase
- Pattern: `{action}{Entity}` or `{entity}{Property}`
- Examples: `addNewOrder`, `searchOrderId`, `filterStatus`

### Classes
- Format: kebab-case
- Use semantic names
- Examples: `section-header`, `btn-primary`, `data-grid`

---

## Critical Consistency Standards

### Filter Section **[MUST FOLLOW]**
- **Always use 4-column grid** (`.filter-grid`)
- Even if module has fewer than 4 filters, maintain 4-column layout
- Order: Search → Date/Category → Status → Empty/Future
- All filter inputs: 40px height
- Each filter wrapped in `.filter-input-wrapper`

### Button Sizing **[MUST FOLLOW]**
- **Primary action buttons**: min-width 140px, height 40px
- Icon-only buttons: 32×32px
- Pagination buttons: 32×32px
- Use `white-space: nowrap` on text buttons

### Table Layout **[MUST FOLLOW]**
- **Header rows**: Exactly 48px height
- **Data rows**: Exactly 56px height
- Cell padding: 12px 16px
- Actions column: min 100px width, right-aligned

### Modal Behavior **[MUST FOLLOW]**
- **Add mode**: Empty form, "New {Entity}" title
- **Edit mode**: Pre-populated form, "Edit {Entity}" title  
- **Delete mode**: Separate confirmation modal with warning
- Save button in header (no footer)
- Close on: X button, outside click, Escape key

### Theme Support **[MUST FOLLOW]**
- All colors use CSS variables
- No hardcoded colors
- Use `--brand-color`, `--background`, `--sidebar-bg`, etc.

### Mobile Responsive **[MUST FOLLOW]**
- Breakpoint: 768px
- Filters stack vertically on mobile
- Tables convert to cards with `data-label` attributes
- 4px left border with `var(--primary-color)` on mobile rows
- Touch targets minimum 44px

---

## Quick Reference

**Creating a new module**:
1. Copy this template
2. Replace `{ModuleName}` with actual name
3. Replace `{module}` with lowercase module name
4. Add module-specific content in the designated section
5. Create corresponding JS file if needed
6. Update menu.html to add navigation link

**Module-specific content goes between**:
```html
<!-- MODULE-SPECIFIC CONTENT STARTS HERE -->
...
<!-- MODULE-SPECIFIC CONTENT ENDS HERE -->
```

Everything else should remain identical across all modules.
