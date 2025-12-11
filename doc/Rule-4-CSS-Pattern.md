# CSS Pattern and Organization Rules - CRITICAL

## CSS File Structure

**CRITICAL**: All modules MUST follow this CSS file organization pattern.

### CSS Files and Their Purpose

```html
<!-- MUST be loaded in this exact order -->
<link rel="stylesheet" href="css/reset.css">      <!-- 1. Browser reset -->
<link rel="stylesheet" href="css/variables.css">  <!-- 2. CSS variables -->
<link rel="stylesheet" href="css/layout.css">     <!-- 3. Layout & structure -->
<link rel="stylesheet" href="css/components.css"> <!-- 4. Reusable components -->
<link rel="stylesheet" href="css/responsive.css"> <!-- 5. Media queries -->
```

**File Responsibilities:**

1. **`reset.css`** - Browser normalization only
2. **`variables.css`** - CSS custom properties (colors, spacing, etc.)
3. **`layout.css`** - Page structure, grids, containers
4. **`components.css`** - Reusable UI components (buttons, cards, modals)
5. **`responsive.css`** - ALL media queries and responsive styles

---

## CSS Organization Rules

### ✅ Rule 1: No Media Queries in layout.css or components.css

**CRITICAL**: All responsive styles MUST be in `responsive.css`.

```css
/* ❌ WRONG - Media query in layout.css */
/* layout.css */
.chart-controls {
    display: flex;
}

@media (max-width: 768px) {
    .chart-controls {
        flex-direction: column;  /* ❌ DON'T DO THIS HERE */
    }
}

/* ✅ CORRECT - Media query in responsive.css */
/* layout.css */
.chart-controls {
    display: flex;
}

/* responsive.css */
@media (max-width: 767px) {
    .chart-controls {
        flex-direction: column;  /* ✅ DO THIS */
        align-items: flex-start;
    }
}
```

### ✅ Rule 2: Use CSS Variables for All Values

**CRITICAL**: Never use hardcoded values. Always use CSS variables from `variables.css`.

```css
/* ❌ WRONG - Hardcoded values */
.button {
    padding: 8px 16px;
    margin-bottom: 16px;
    border-radius: 6px;
    color: #6366f1;
}

/* ✅ CORRECT - Using CSS variables */
.button {
    padding: var(--spacing-sm) var(--spacing-md);
    margin-bottom: var(--spacing-md);
    border-radius: var(--border-radius);
    color: var(--primary-color);
}
```

**Available CSS Variables:**

```css
/* Spacing */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
--spacing-xxl: 48px;

/* Colors */
--primary-color: #6366f1;
--brand-color: #6366f1;
--text-primary: #1f2937;
--text-secondary: #6b7280;
--surface: #ffffff;
--background: #f9fafb;
--border-color: #e5e7eb;
--hover-bg: #f3f4f6;

/* Typography */
--font-size-sm: 0.875rem;
--font-size-base: 1rem;
--font-size-lg: 1.125rem;
--font-size-xl: 1.25rem;

/* Other */
--border-radius: 6px;
--transition-speed: 0.2s;
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
```

### ✅ Rule 3: Responsive Breakpoints

**CRITICAL**: Use these exact breakpoints consistently.

```css
/* Mobile: 320px - 767px */
@media (max-width: 767px) {
    /* Mobile styles */
}

/* Tablet: 768px - 1023px */
@media (min-width: 768px) and (max-width: 1023px) {
    /* Tablet styles */
}

/* Desktop: 1024px+ (default, no media query needed) */

/* Large Desktop: 1440px+ */
@media (min-width: 1440px) {
    /* Large desktop styles */
}
```

**Note**: Use `max-width: 767px` for mobile (NOT 768px) to avoid overlap.

### ✅ Rule 4: Class Naming Conventions

**CRITICAL**: Use semantic, reusable class names. Avoid module-specific classes.

```css
/* ❌ WRONG - Module-specific classes */
.sales-section { }
.customer-header { }
.product-table { }

/* ✅ CORRECT - Generic, reusable classes */
.module-section { }
.section-header { }
.data-table { }
```

**Standard Class Patterns:**

- **Containers**: `.module-section`, `.data-grid`, `.filter-section`
- **Components**: `.btn`, `.card`, `.modal`, `.input-group`
- **Modifiers**: `.btn-primary`, `.btn-outline`, `.modal-sm`
- **States**: `.show`, `.active`, `.disabled`

### ✅ Rule 5: Component Modifier Pattern

Use BEM-like modifiers for component variants.

```css
/* Base component */
.btn {
    padding: var(--spacing-sm) var(--spacing-md);
    border-radius: var(--border-radius);
}

/* Modifiers */
.btn-primary {
    background-color: var(--primary-color);
    color: white;
}

.btn-outline {
    border: 1px solid var(--border-color);
    background: transparent;
}

.btn-sm {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: var(--font-size-sm);
}
```

### ✅ Rule 6: Chart Section Pattern

**Standard pattern for chart sections:**

```css
/* layout.css - Base structure */
.charts-section {
    background-color: var(--surface);
    border-radius: var(--border-radius);
    padding: var(--spacing-lg);
    margin-bottom: var(--spacing-md);
}

.chart-controls {
    display: flex;
    justify-content: flex-end;
    gap: var(--spacing-md);
}

.charts-row {
    display: flex;
    gap: var(--spacing-lg);
}

/* responsive.css - Mobile adjustments */
@media (max-width: 767px) {
    .chart-controls {
        flex-direction: column;
        align-items: flex-start;
        gap: var(--spacing-sm);
    }
    
    .charts-row {
        flex-direction: column;
    }
}
```

### ✅ Rule 7: Modal Visibility Pattern

**CRITICAL**: Always use `.show` class for modal visibility.

```css
/* components.css */
.modal {
    display: none;
    position: fixed;
    /* ... other styles ... */
}

.modal.show {
    display: flex;
    animation: modalFadeIn 0.3s ease;
}

/* ❌ NEVER use .active for modals */
.modal.active { /* DON'T DO THIS */ }
```

---

## CSS Writing Best Practices

### ✅ Property Order

Follow this order for CSS properties:

```css
.element {
    /* 1. Display & Box Model */
    display: flex;
    position: relative;
    
    /* 2. Dimensions */
    width: 100%;
    height: auto;
    padding: var(--spacing-md);
    margin: 0;
    
    /* 3. Borders & Background */
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    background-color: var(--surface);
    
    /* 4. Typography */
    font-size: var(--font-size-base);
    color: var(--text-primary);
    
    /* 5. Other */
    transition: all var(--transition-speed) ease;
}
```

### ✅ Avoid Deep Nesting

```css
/* ❌ WRONG - Too specific, hard to override */
.module-section .section-header .filter-grid .input-group input {
    /* ... */
}

/* ✅ CORRECT - Flatter, more maintainable */
.filter-grid input {
    /* ... */
}
```

### ✅ Use Shorthand Properties

```css
/* ❌ WRONG - Verbose */
padding-top: var(--spacing-md);
padding-right: var(--spacing-lg);
padding-bottom: var(--spacing-md);
padding-left: var(--spacing-lg);

/* ✅ CORRECT - Concise */
padding: var(--spacing-md) var(--spacing-lg);
```

---

## Common Mistakes to Avoid

### ❌ Mistake 1: Media Queries in Wrong File

```css
/* ❌ WRONG - In layout.css or components.css */
@media (max-width: 768px) { }

/* ✅ CORRECT - In responsive.css */
@media (max-width: 767px) { }
```

### ❌ Mistake 2: Hardcoded Values

```css
/* ❌ WRONG */
margin: 16px;
color: #6366f1;

/* ✅ CORRECT */
margin: var(--spacing-md);
color: var(--primary-color);
```

### ❌ Mistake 3: Module-Specific Classes

```css
/* ❌ WRONG */
.sales-order-section { }
.customer-data-grid { }

/* ✅ CORRECT */
.module-section { }
.data-grid { }
```

### ❌ Mistake 4: Inconsistent Breakpoints

```css
/* ❌ WRONG - Random breakpoints */
@media (max-width: 600px) { }
@media (max-width: 900px) { }

/* ✅ CORRECT - Standard breakpoints */
@media (max-width: 767px) { }
@media (min-width: 768px) and (max-width: 1023px) { }
```

---

## Verification Checklist

Before creating new CSS, verify:

- [ ] All media queries are in `responsive.css`
- [ ] Using CSS variables (no hardcoded values)
- [ ] Using standard breakpoints (767px, 768px, 1023px, 1440px)
- [ ] Using generic class names (not module-specific)
- [ ] Modal uses `.show` class
- [ ] Following property order convention
- [ ] No deep nesting (max 2-3 levels)
- [ ] Using shorthand properties where possible

---

**Reference Implementation**: See existing CSS files in `src/css/` for examples of proper organization.
