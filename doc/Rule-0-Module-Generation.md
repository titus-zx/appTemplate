# Module Generation Checklist

## Overview

This checklist provides a quick reference for generating new modules. **Always follow these documents in order:**

1. **[Rule-1-Module-Template.md](Rule-1-Module-Template.md)** - Standard HTML structure and template
2. **[Rule-2-Component-Patterns.md](Rule-2-Component-Patterns.md)** - Component patterns and CSS classes
3. **[Rule-3-JavaScript-Pattern.md](Rule-3-JavaScript-Pattern.md)** - JavaScript and modal patterns
4. **[Rule-4-CSS-Pattern.md](Rule-4-CSS-Pattern.md)** - CSS organization and best practices
5. **This Checklist** - Critical points and common mistakes to avoid

**Purpose:** This document highlights the most critical requirements and common pitfalls to prevent issues during module generation.

---

## Critical Requirements for New Modules

### ✅ HTML Head Section
```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[Module Name] - SmartApp</title>
    <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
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
```

**Key Points:**
- ✅ Include `reset.css` FIRST
- ✅ Use Phosphor Icons via CSS link, NOT script tag
- ✅ Title format: `[Module Name] - SmartApp`

### ✅ HTML Body Structure
```html
<body>
    <div class="app-container">
        <!-- Sidebar will be loaded here by menu.js -->
        <div class="sidebar-container"></div>
        <main class="main-content" role="main">
            <div class="main-header-container"></div>
            <script src="js/header.js"></script>

            <!-- [Module Name] Section -->
            <section class="module-section">
                <!-- Module content -->
            </section>
        </main>
    </div>

    <!-- Modals -->

    <!-- Scripts -->
    <script src="js/menu.js"></script>
    <script src="js/theme.js" type="module"></script>
    <script src="js/data.js" type="module"></script>
    <script src="js/[module-name].js" type="module"></script>
    <script src="js/utils.js"></script>
    <!-- Toast Container -->
    <div class="toast-container" id="toastContainer"></div>
</body>
```

**Critical Points:**
- ✅ Use `<div class="sidebar-container"></div>` for menu
- ✅ Use `<div class="main-header-container"></div>` for header
- ✅ Include `<script src="js/header.js"></script>` INLINE after header container
- ✅ Use `<main class="main-content" role="main">`
- ✅ All content inside `<section class="module-section">`

### ❌ Common Mistakes to AVOID

1. **DO NOT** include `sidebar.js` - This file doesn't exist!
2. **DO NOT** load `header.js` at the end - It must be inline
3. **DO NOT** use script tag for Phosphor Icons - Use CSS link
4. **DO NOT** forget `reset.css`
5. **DO NOT** forget `type="module"` for module scripts

### ✅ Script Loading Order (CRITICAL!)

**MUST follow this exact order:**
```html
<!-- At the END of body, before </body> -->
<script src="js/menu.js"></script>              <!-- 1. Menu/sidebar loader -->
<script src="js/theme.js" type="module"></script>    <!-- 2. Theme management -->
<script src="js/data.js" type="module"></script>     <!-- 3. Data services -->
<script src="js/[module-name].js" type="module"></script> <!-- 4. Module logic -->
<script src="js/utils.js"></script>              <!-- 5. Utilities -->
```

**Notes:**
- `menu.js` - NO `type="module"`
- `theme.js` - YES `type="module"`
- `data.js` - YES `type="module"`
- Module script - YES `type="module"`
- `utils.js` - NO `type="module"`

### ✅ Module Section Structure

```html
<section class="module-section">
    <!-- 1. Section Header -->
    <div class="section-header">
        <div class="filter-grid">
            <!-- 2-4 filters -->
        </div>
        <button class="btn btn-primary">
            <i class="ph ph-plus"></i>
            New [Entity]
        </button>
    </div>

    <!-- 2. Data Grid -->
    <div class="data-grid" aria-labelledby="[entity]TableTitle">
        <h4 id="[entity]TableTitle" class="visually-hidden">[Entity] Table</h4>
        <div class="table-wrapper">
            <table class="data-table" role="grid">
                <!-- Table content -->
            </table>
        </div>
        <div id="emptyState" class="empty-state" style="display: none;">
            <!-- Empty state -->
        </div>
        <div id="loadingState" class="loading-state" style="display: none;">
            <!-- Loading state -->
        </div>
    </div>

    <!-- 3. Pagination -->
    <div class="pagination-section" aria-label="Pagination controls">
        <div class="pagination-info">
            <!-- Items per page -->
        </div>
        <div class="pagination-controls">
            <!-- Navigation buttons -->
        </div>
    </div>
</section>
```

### ✅ CSS Classes to Use

**Generic Classes (DO NOT create module-specific variants):**
- `.module-section` - Main container
- `.section-header` - Header with filters
- `.filter-grid` - Filter container (3:2:2:2 ratio)
- `.filter-input-wrapper` - Each filter wrapper
- `.btn .btn-primary` - Primary action button (200px width)
- `.data-grid` - Table container
- `.table-wrapper` - Table wrapper
- `.data-table` - Table element
- `.pagination-section` - Pagination container

### ✅ Modal Pattern

**Use `.show` class for visibility:**
```javascript
// Open modal
modal.classList.add('show');  // ✅ Correct

// Close modal
modal.classList.remove('show');  // ✅ Correct

// ❌ DO NOT use .active class
```

### ✅ Menu Integration

**Update menu.html:**
```html
<li><a href="[module-name].html" data-page="[module-name]" role="menuitem">
        <i class="ph ph-[icon-name]"></i>
        <span>[Module Display Name]</span>
    </a></li>
```

### ✅ Data Service Pattern

**Add to data.js:**
```javascript
export const [module]Service = {
    getAll[Entities]: () => {
        let items = getLocalStorageItem('[entities]');
        if (!items || items.length === 0) {
            items = generateMock[Entities]();
            setLocalStorageItem('[entities]', items);
        }
        return items;
    },

    get[Entity]ById: (id) => {
        const items = [module]Service.getAll[Entities]();
        return items.find(item => item.id === id);
    },

    create[Entity]: (data) => {
        const items = [module]Service.getAll[Entities]();
        const newItem = {
            ...data,
            id: `[PREFIX]-${(items.length + 1).toString().padStart(3, '0')}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        items.push(newItem);
        setLocalStorageItem('[entities]', items);
        return newItem;
    },

    update[Entity]: (data) => {
        const items = [module]Service.getAll[Entities]();
        const index = items.findIndex(item => item.id === data.id);
        if (index === -1) throw new Error('[Entity] not found');
        items[index] = {
            ...data,
            createdAt: items[index].createdAt,
            updatedAt: new Date().toISOString()
        };
        setLocalStorageItem('[entities]', items);
        return items[index];
    },

    delete[Entity]: (id) => {
        const items = [module]Service.getAll[Entities]();
        const filtered = items.filter(item => item.id !== id);
        if (filtered.length === items.length) return false;
        setLocalStorageItem('[entities]', filtered);
        return true;
    }
};
```

### ✅ Data Versioning Pattern

**Purpose**: Automatically regenerate sample data when data structure changes

**Add to data.js (at top, after imports):**
```javascript
// Data Version - Increment when data structure changes to force regeneration
// Format: MAJOR.MINOR.PATCH (semantic versioning)
// - MAJOR: Breaking changes (field renamed/removed)
// - MINOR: New fields, status values changed  
// - PATCH: Sample data improvements only
const DATA_VERSION = '1.1.0'; // v1.1.0: Changed customer status Prospect → Pending
```

**When to Increment Version:**
- **MAJOR** (x.0.0): Breaking changes
  - Field renamed or removed
  - Data structure fundamentally changed
  - Example: `1.0.0` → `2.0.0`

- **MINOR** (0.x.0): Non-breaking additions
  - New fields added
  - Status/enum values changed
  - New relationships added
  - Example: `1.0.0` → `1.1.0`

- **PATCH** (0.0.x): Minor improvements
  - Sample data quality improvements
  - No structure changes
  - Example: `1.0.0` → `1.0.1`

**Initialization Pattern:**
```javascript
export function initialize[Module]() {
    const storedVersion = localStorage.getItem('dataVersion');
    if (!localStorage.getItem('[entities]') || storedVersion !== DATA_VERSION) {
        setLocalStorageItem('[entities]', initial[Entities]);
        // Version is set by initializeAllData()
    }
}

// Centralized initialization (add at end of data.js)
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
    initializeProducts(); // Add as modules are created
    
    // Store version after all data is initialized
    if (isVersionMismatch) {
        localStorage.setItem('dataVersion', DATA_VERSION);
        console.log(`Data initialized with version ${DATA_VERSION}`);
    }
}

// Auto-initialize all data on module load
initializeAllData();
```

**Important Notes:**
- ⚠️ Version changes will **clear all localStorage data**
- Users will lose manually created data when version increments
- This is intentional for development/testing environments
- Production systems should use server-side persistence


```

## Pre-Launch Checklist

Before testing a new module, verify:

### HTML & Structure
- [ ] HTML head has all 5 CSS files in correct order
- [ ] Phosphor Icons loaded via CSS link (not script)
- [ ] `sidebar-container` div present
- [ ] `main-header-container` div present
- [ ] `header.js` loaded inline after header container
- [ ] All 5 scripts loaded at end in correct order
- [ ] NO `sidebar.js` reference
- [ ] `type="module"` on theme.js, data.js, and module script
- [ ] Toast container div at end
- [ ] Module uses `.module-section` class

### CSS & Styling
- [ ] All media queries are in `responsive.css` (NOT in layout.css or components.css)
- [ ] Using CSS variables for all values (no hardcoded colors, spacing, etc.)
- [ ] Using standard breakpoints (767px, 768px, 1023px, 1440px)
- [ ] Using generic class names (not module-specific)
- [ ] No deep CSS nesting (max 2-3 levels)

### Components & Layout
- [ ] Filter grid uses 3:2:2:2 ratio
- [ ] Primary button is 200px width
- [ ] Table rows are 40px height
- [ ] Modals use `.show` class (NOT `.active`)

### Integration
- [ ] **Menu item added to menu.html** (see Module-Spec-Rules.md Section 14)
- [ ] **Header title added to js/header.js** (see Module-Spec-Rules.md Section 14.2)
- [ ] Data service added to data.js

## Reference Documentation

### Primary Documents (Read in Order)
1. **[Module-Spec-Rules.md](Module-Spec-Rules.md)** - Overall module specifications and standards
2. **[Rule-1-Module-Template.md](Rule-1-Module-Template.md)** - Standard HTML structure template
3. **[Rule-2-Component-Patterns.md](Rule-2-Component-Patterns.md)** - Component patterns and CSS usage
4. **[Rule-3-JavaScript-Pattern.md](Rule-3-JavaScript-Pattern.md)** - Modal implementation pattern
5. **[Rule-5-CSS-Pattern.md](Rule-5-CSS-Pattern.md)** - CSS organization and best practices

### Reference Implementation Files
- **HTML Template**: `customers.html` (most up-to-date)
- **JavaScript Pattern**: `customers.js`
- **Data Service**: `data.js` (customerService, productService)
- **Menu Component**: `menu.html`

### Module Specifications (Examples)
- **[Module-1-Sales.md](Module-1-Sales.md)** - Sales Order module specification
- **[Module-2-Customers.md](Module-2-Customers.md)** - Customer module specification
- **[Module-3-Products.md](Module-3-Products.md)** - Product module specification

---

## Quick Start

1. Read [Rule-1-Module-Template.md](Rule-1-Module-Template.md) for HTML structure
2. Read [Rule-2-Component-Patterns.md](Rule-2-Component-Patterns.md) for components
3. Copy `customers.html` as starting point
4. Follow this checklist to avoid common mistakes
5. Test thoroughly before deployment
