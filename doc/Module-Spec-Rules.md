# Module Specifications - SmartApp

## Document Purpose
This document defines the common data specification rules, standards, and guidelines for all modules in the SmartApp application. Each module-specific specification document should follow these standards.

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024-12-06 | Initial module specification standards document |
| 1.1 | 2024-12-11 | Added requirement for version history at top of module specs; Added version history consolidation rules with examples |

> **Version History Rules**:
> 
> 1. **When updating this specification**, add a new row to the version history table above with the version number, date, and a brief description of changes.
> 
> 2. **Same-Day Changes**: If multiple changes are made on the same day, consolidate them under a **single version entry** rather than creating multiple rows. This makes it easier to see all changes for a given version.
>    - ✅ **Correct**: One version entry with combined changes description
>    - ❌ **Incorrect**: Multiple version entries with the same date
> 
> 3. **Change Description Format**:
>    - Use semicolons (`;`) to separate multiple changes in the same version
>    - Keep descriptions concise but clear
>    - Example: `Added field X; Updated validation for Y; Removed deprecated Z`
> 
> 4. **Version Numbering**: Follow semantic versioning (MAJOR.MINOR.PATCH)
>    - Increment MINOR for new sections or significant additions
>    - Increment PATCH for clarifications or minor updates
> 
> **Examples**:
> 
> ✅ **Correct** - Same-day changes consolidated:
> ```
> | 1.2 | 2024-12-11 | Added Data Versioning section; Updated field validation rules; Fixed typos in examples |
> ```
> 
> ❌ **Incorrect** - Same-day changes split:
> ```
> | 1.2 | 2024-12-11 | Added Data Versioning section |
> | 1.3 | 2024-12-11 | Updated field validation rules |
> | 1.4 | 2024-12-11 | Fixed typos in examples |
> ```

---

## 1. Data Specification Standards

### 1.1 Field Specification Format

Each module must document its data fields using the following table format:

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|

#### Column Definitions

**No**
- Sequential number for field identification
- Used for reference in documentation

**Field Name**
- Human-readable name of the field
- Should match the label shown in the UI
- Use title case (e.g., "Customer Name", "Order Date")

**Data Type**
- Specifies the type of data stored
- Allowed values:
  - `text` - String/text data
  - `number` - Numeric data (integer or decimal)
  - `date` - Date only (YYYY-MM-DD)
  - `datetime` - Date and time (ISO 8601 format)
  - `boolean` - True/false values
  - `title` - Section header (not a data field)
  - `json` - Complex structured data
  - `enum` - Predefined set of values

**Mandatory**
- Indicates if the field is required
- Values:
  - `Y` - Yes, field is required
  - `N` - No, field is optional
  - `-` - Not applicable (for title/section headers)

**Main View**
- Indicates if the field is displayed in the main table/grid view
- Values:
  - `Y` - Yes, shown in main view
  - `N` - No, only shown in detail/edit view
  - `-` - Not applicable

**Field Type**
- Specifies the UI control type
- Common values:
  - `input` - Text input field
  - `input (readonly)` - Read-only text input
  - `input (number)` - Numeric input field
  - `textarea` - Multi-line text input
  - `combobox` / `dropdown` / `select` - Dropdown selection
  - `date picker` - Date selection control
  - `datetime picker` - Date and time selection
  - `checkbox` - Boolean checkbox
  - `radio` - Radio button group
  - `calculated` - Auto-calculated field
  - `-` - Not applicable (for titles or system fields)

**Description**
- Brief explanation of the field's purpose
- Include format, validation rules, or examples
- Mention if auto-generated or calculated

---

## 2. Module Structure Standards

### 2.1 Required Sections

Each module specification must include:

1. **Module Overview**
   - Module Name
   - Module ID
   - Purpose
   - File reference

2. **Version History** ⭐ MUST BE AT TOP
   - Placed immediately after Module Overview
   - Table format with Version, Date, Author, Changes columns
   - Most recent version at the bottom
   - Update when specification changes

3. **Menu Integration**
   - Display Name
   - Menu Icon (Phosphor Icons)
   - Menu Section (MAIN/SETTINGS)
   - Menu Order
   - Header Title
   - Header Subtitle
   - Page Identifier
   - File Name
   - Generated code examples

4. **Main Table Specification**
   - Complete field list with all columns
   - Field details subsection
   - Data type specifications

5. **Child Tables** (if applicable)
   - Separate table for each child entity
   - Relationship documentation

6. **Relationships**
   - Parent-child relationships
   - Data integrity rules

5. **Filter & Search Specifications**
   - Available filters
   - Search capabilities

6. **Pagination Specifications**
   - Items per page options
   - Navigation controls

7. **Actions & Operations**
   - CRUD operations
   - Permission requirements

8. **Validation Rules**
   - Field-level validation
   - Business rules

9. **Display Specifications**
   - Column visibility
   - Status indicators
   - Empty/loading states

10. **Data Storage**
    - Storage method
    - Data structure
    - Example JSON

11. **Accessibility Features**
    - ARIA labels
    - Keyboard navigation

12. **Version History**
    - Change tracking

---

## 3. Data Type Specifications

### 3.1 Text Fields
- **Max Length**: Should be specified in field details
- **Validation**: Required/optional, pattern matching if applicable
- **Example**: "Customer Name" (max 255 chars)

### 3.2 Number Fields
- **Type**: Integer or Decimal
- **Precision**: Specify decimal places if applicable
- **Range**: Min/max values if applicable
- **Format**: Display format (e.g., currency, percentage)

### 3.3 Date/DateTime Fields
- **Format**: ISO 8601 (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss.sssZ)
- **Timezone**: Specify if relevant
- **Display Format**: User-friendly format for display

### 3.4 Enum Fields
- **Values**: List all possible values
- **Default**: Specify default value if applicable
- **Display**: How values are shown to users

### 3.5 Calculated Fields
- **Formula**: Document calculation method
- **Dependencies**: List fields used in calculation
- **Update Trigger**: When calculation is performed

---

## 4. Validation Rules Standards

### 4.1 Field-Level Validation
- Required field validation
- Data type validation
- Format validation (email, phone, etc.)
- Length constraints
- Range constraints

### 4.2 Business Rules
- Cross-field validation
- Conditional requirements
- Data integrity rules
- Workflow rules

### 4.3 Error Messages
- Should be clear and actionable
- Indicate which field has the error
- Suggest how to fix the error

---

## 5. Relationship Standards

### 5.1 Relationship Types
- **One-to-One**: Single parent, single child
- **One-to-Many**: Single parent, multiple children
- **Many-to-Many**: Multiple parents, multiple children (via junction table)

### 5.2 Cascade Rules
- **Cascade Delete**: Child records deleted when parent is deleted
- **Cascade Update**: Child records updated when parent is updated
- **Restrict**: Prevent parent deletion if children exist
- **Set Null**: Set child foreign key to null when parent is deleted

---

## 6. UI Component Standards

### 6.1 Form Layout
- Use grid layout for multi-column forms
- Group related fields in sections
- Section headers use `title` data type
- Maintain consistent spacing

### 6.2 Table/Grid Display
- Show most important fields in main view
- Provide sorting capability
- Include pagination for large datasets
- Show row count and current page

### 6.3 Modal Dialogs
- Header with title and icon
- Body with form content
- Footer with action buttons (Save/Cancel)
- Close button (X) in header

### 6.4 Status Indicators
- Use colored badges for status fields
- Define color scheme in specifications
- Ensure sufficient contrast for accessibility

### 6.4.5 Complete UI/UX Consistency **[CRITICAL]**
All data table modules must have IDENTICAL structure and styling:

- **No Inline Styles**: All styling must be in CSS files, never inline `style="..."` attributes
- **Consistent Spacing**: No extra blank lines between major sections
- **Identical Class Names**: Use exact same class names for same elements
- **Same HTML Structure**: Follow exact same nesting and element order
- **Consistent Comments**: Use same comment style and placement
- **Button Styling**: All primary action buttons get min-width from CSS, not inline
- **Icon Usage**: Use same Phosphor icons for same purposes across modules

**Verification Checklist**:
- [ ] No inline styles in HTML
- [ ] Same number of blank lines between sections
- [ ] Same class names for equivalent elements
- [ ] Same ARIA attributes
- [ ] Same icon classes
- [ ] Same button structure
- [ ] Same table structure
- [ ] Same modal structure

### 6.5 Filter Section Layout **[CRITICAL FOR CONSISTENCY]**

**Grid Ratio System**:
- **Search field**: 3 columns (wider for better UX)
- **Other fields**: 2 columns each (narrower)
- **Flexible**: Can have 2, 3, or 4 filters total
- **Grid Template**: `grid-template-columns: 3fr 2fr 2fr 2fr`

**Filter Configurations**:
- **2 Filters**: Search (3) + Status (2) = 5 columns used
- **3 Filters**: Search (3) + Category (2) + Status (2) = 7 columns used  
- **4 Filters**: Search (3) + Date (2) + Date (2) + Status (2) = 9 columns used

**Example Structure**:
```html
<div class="filter-grid">
    <div class="filter-input-wrapper"><!-- Search: 3 columns --></div>
    <div class="filter-input-wrapper"><!-- Filter 2: 2 columns --></div>
    <div class="filter-input-wrapper"><!-- Filter 3: 2 columns (optional) --></div>
    <div class="filter-input-wrapper"><!-- Filter 4: 2 columns (optional) --></div>
</div>
```

**CSS Specification**:
```css
.filter-grid {
    display: grid;
    grid-template-columns: 3fr 2fr 2fr 2fr;
    gap: var(--spacing-md);
}
```

### 6.6 Button Sizing Standards **[CRITICAL FOR CONSISTENCY]**
- **Primary Action Button** (New Order, New Customer, etc.):
  - Width: `200px` (fixed, not minimum)
  - Padding: `10px 20px`
  - Height: `40px`
  - Icon size: `20px`
  - Text centered
  - Use `white-space: nowrap` to prevent text wrapping
  - Applied via CSS: `.section-header .btn-primary { width: 200px; }`
  
- **Icon-Only Buttons** (Edit, Delete):
  - Max height: `32px`
  - Icon size: `18px`
  - Centered icon
  - Padding: `var(--spacing-xs)`

- **Pagination Buttons**:
  - Icon buttons: `32px × 32px`
  - Icon size: `16px`

### 6.7 Table Layout Standards **[CRITICAL FOR CONSISTENCY]**

**CRITICAL**: All data table modules MUST use the generic `.module-section` class and follow this exact structure:

```html
<section class="module-section">
    <div class="section-header">
        <div class="filter-grid"><!-- filters --></div>
        <button class="btn btn-primary"><!-- action button --></button>
    </div>
    <div class="data-grid">
        <h4 class="visually-hidden">Table Title</h4>
        <div class="table-wrapper">
            <table class="data-table"><!-- table content --></table>
        </div>
        <div class="empty-state"><!-- empty state --></div>
        <div class="loading-state"><!-- loading state --></div>
    </div>
    <div class="pagination-section">
        <div class="pagination-info"><!-- items per page --></div>
        <div class="pagination-controls"><!-- page navigation --></div>
    </div>
</section>
```

**Row Heights** (EXACT VALUES):
- **Header Row**: `height: 40px`, `max-height: 40px`
- **Data Row**: `height: 40px`, `max-height: 40px` (SAME as header)
- **Cell Padding**: `padding: 0 16px` (NO vertical padding)
- **Vertical Alignment**: `vertical-align: middle`
- **Box Sizing**: `box-sizing: border-box` (REQUIRED)

**Table Cell Alignment**:
- Text fields: Left-aligned
- Numbers/Currency: Right-aligned  
- Status badges: Left-aligned
- **Actions**: **Left-aligned** (changed from right)

**Actions Column**:
- Display: `flex`
- Gap: `var(--spacing-sm)`
- Justify: `flex-start` (left-aligned)
- Align items: `center`
- No wrap: `white-space: nowrap`
- Max height for buttons: `32px`

**CSS Specification**:
```css
.data-table thead tr {
    height: 40px;
    max-height: 40px;
    box-sizing: border-box;
}

.data-table tbody tr {
    height: 40px;
    max-height: 40px;
    box-sizing: border-box;
}

.data-table td {
    padding: 0 16px;  /* NO vertical padding */
    height: 40px;
    max-height: 40px;
    box-sizing: border-box;
    vertical-align: middle;
}

.data-table .actions {
    display: flex;
    gap: var(--spacing-sm);
    white-space: nowrap;
    align-items: center;
  
- **Modal Structure**:
  - Header: Title + Save button + Close button
  - Body: Form sections with `.form-grid`
  - No footer (actions in header)
  - Close on: X button, Cancel, outside click, Escape key
  
- **Form Validation**:
  - Required fields marked with `*`
  - Validation on submit
  - Error messages displayed clearly
  - Focus on first error field

### 6.9 Theme Consistency **[CRITICAL FOR CONSISTENCY]**
All modules must support theme switching and use CSS variables:

- **Colors**: Use CSS variables from `variables.css`
  - `--brand-color` for primary elements
  - `--background` for main background
  - `--sidebar-bg` for sidebar and secondary backgrounds
  - `--text-primary` and `--text-secondary` for text
  - `--hover-bg` for hover states
  
- **Buttons**: Must use theme-aware classes
  - `.btn-primary` uses `var(--gradient-primary)`
  - Status badges use theme colors
  - Icon buttons use `var(--brand-color)` on hover
  
- **Modal Headers**: Use `var(--sidebar-bg)` background
- **Table Headers**: Use `var(--background)` background
- **No Hardcoded Colors**: All colors must be CSS variables

### 6.10 Mobile Responsiveness **[CRITICAL FOR CONSISTENCY]**
All data table modules must be fully responsive:

- **Breakpoint**: 768px (mobile vs desktop)

- **Mobile Filter Section**:
  - Stack filters vertically
  - Full-width inputs
  - "New {Entity}" button full-width below filters
  
- **Mobile Table**:
  - Convert to card-based layout
  - Each row becomes a card
  - Use `data-label` attributes for field labels
  - 4px left border with `var(--primary-color)`
  - Actions aligned to right
  
- **Mobile Pagination**:
  - Compact layout
  - Smaller buttons
  - Stacked on very small screens
  
- **Mobile Modal**:
  - Full-screen or near full-screen
  - Scrollable content
  - Larger touch targets (min 44px)
  - Bottom sheet style preferred

**Required CSS**:
```css
@media (max-width: 767px) {
    .filter-grid {
        grid-template-columns: 1fr;
    }
    
    .data-table {
        /* Card-based layout */
    }
    
    .data-table tr {
        border-left: 4px solid var(--primary-color);
    }
}
```

---

## 7. Accessibility Standards

### 7.1 ARIA Attributes
- `aria-label` for icon-only buttons
- `aria-required` for required fields
- `aria-modal` for modal dialogs
- `aria-labelledby` for dialog titles
- `role` attributes for semantic HTML

### 7.2 Keyboard Navigation
- Tab order follows logical flow
- Enter submits forms
- Escape closes modals
- Arrow keys for navigation where appropriate

### 7.3 Screen Reader Support
- Proper heading hierarchy
- Descriptive labels
- Status announcements with `aria-live`

---

## 8. Data Storage Standards

### 8.1 localStorage
- **Key Naming**: Use camelCase (e.g., `salesOrders`)
- **Format**: JSON
- **Versioning**: Include data version for migration support
- **Size Limit**: Be aware of ~5-10MB limit

### 8.2 Data Structure
- Use consistent field naming (camelCase)
- Include metadata fields:
  - `id` - Unique identifier
  - `createdAt` - Creation timestamp
  - `updatedAt` - Last update timestamp
- Maintain referential integrity

---

## 9. Icon Standards

### 9.1 Icon Library
- **Primary**: Phosphor Icons (@phosphor-icons/web)
- **Class Format**: `ph ph-{icon-name}`
- **Size**: Use CSS variables for consistent sizing

### 9.2 Common Icon Mappings
| Context | Icon | Class |
|---------|------|-------|
| Add/Create | Plus | `ph ph-plus` |
| Edit | Pencil | `ph ph-pencil` |
| Delete | Trash | `ph ph-trash` |
| Save | Floppy Disk | `ph ph-floppy-disk` |
| Close | X | `ph ph-x` |
| Search | Magnifying Glass | `ph ph-magnifying-glass` |
| Calendar | Calendar | `ph ph-calendar` |
| User | User | `ph ph-user` |
| Settings | Gear | `ph ph-gear` |
| Info | Info | `ph ph-info` |
| Warning | Warning | `ph ph-warning` |

---

## 10. Naming Conventions

### 10.1 File Naming
- Module files: `{module-name}.html` (lowercase, hyphenated)
- Spec files: `Module-{number}-{Name}.md` (PascalCase)

### 10.2 ID Naming
- HTML IDs: camelCase (e.g., `orderModal`, `addNewOrder`)
- CSS Classes: kebab-case (e.g., `modal-header`, `btn-primary`)
- JavaScript Variables: camelCase (e.g., `salesOrderService`)

### 10.3 Database/Storage Keys
- Use camelCase for consistency
- Plural for collections (e.g., `salesOrders`)
- Singular for single items (e.g., `currentUser`)

---

## 11. Module List

| Module ID | Module Name | File | Status |
|-----------|-------------|------|--------|
| Module-0-Dashboard | Dashboard / Home | [home.html](../src/home.html) | ✅ Documented |
| Module-1-Sales | Sales Order Management | [sales.html](../src/sales.html) | ✅ Documented |
| Module-2-Customers | Customer Management | - | 📝 Pending |
| Module-3-Products | Product Management | - | 📝 Pending |
| Module-4-Reports | Reports & Analytics | - | 📝 Pending |

---

## 12. Version Control

### 12.1 Specification Versioning
- Use semantic versioning (MAJOR.MINOR.PATCH)
- Document changes in Version History section
- Include date, author, and change description

### 12.2 Change Management
- Update specification when data model changes
- Review specifications during code reviews
- Keep specifications in sync with implementation

---

## 13. Best Practices

### 13.1 Documentation
- Keep specifications up-to-date
- Use clear, concise language
- Include examples where helpful
- Link to related files and resources

### 13.2 Data Design
- Normalize data to reduce redundancy
- Use appropriate data types
- Plan for scalability
- Consider performance implications

### 13.3 User Experience
- Minimize required fields
- Provide helpful defaults
- Show clear validation messages
- Ensure responsive design

### 13.4 Maintainability
- Follow consistent patterns
- Document complex logic
- Use meaningful names
- Keep code DRY (Don't Repeat Yourself)

---

## 14. Menu Integration

### 14.1 Adding New Module to Menu

When creating a new module, you **must** add a menu item to `src/menu.html`.

#### Menu Item Structure
```html
<li><a href="[module-name].html" data-page="[module-name]" role="menuitem">
        <i class="ph ph-[icon-name]"></i>
        <span>[Display Name]</span>
    </a></li>
```

#### Example: Adding Products Module
```html
<li><a href="products.html" data-page="products" role="menuitem">
        <i class="ph ph-package"></i>
        <span>Products</span>
    </a></li>
```

#### Menu Placement
- **MAIN Section**: For core business modules (Sales, Customers, Products, etc.)
- **SETTINGS Section**: For configuration and system modules

#### Required Attributes
- `href`: Link to module HTML file (e.g., `customers.html`)
- `data-page`: Page identifier for active state (e.g., `customers`)
- `role="menuitem"`: Accessibility attribute

#### Icon Selection
Use Phosphor Icons (https://phosphoricons.com/):
- **Dashboard**: `ph-chart-line`
- **Sales**: `ph-shopping-cart`
- **Customers**: `ph-users`
- **Products**: `ph-package`
- **Reports**: `ph-file-text`
- **Settings**: `ph-gear`

### 14.2 Header Title Updates

The header title is automatically updated by `js/header.js` based on the current page.

#### Header Configuration
The header displays:
- **Icon**: Phosphor icon matching the menu
- **Title**: Module display name

#### Page Title Mapping
Edit `js/header.js` to add new page titles:

```javascript
const pageTitles = {
    'home': { title: 'Dashboard', icon: 'ph-chart-line' },
    'sales': { title: 'Sales Orders', icon: 'ph-shopping-cart' },
    'customers': { title: 'Customers', icon: 'ph-users' },
    'products': { title: 'Products', icon: 'ph-package' },
    // Add new module here
};
```

#### Example: Adding Products Module
```javascript
'products': { title: 'Products', icon: 'ph-package' }
```

### 14.3 Active Menu State

The menu automatically highlights the active page using the `data-page` attribute.

#### How It Works
1. `menu.js` loads the menu HTML
2. Detects current page from URL
3. Adds `.active` class to matching menu item
4. Updates header title and icon

#### CSS Styling
Active menu items use:
```css
.nav-link.active {
    background-color: var(--primary-color);
    color: white;
}
```

### 14.4 Menu Integration Checklist

When adding a new module, complete these steps:

- [ ] **1. Create module HTML file** (e.g., `products.html`)
- [ ] **2. Add menu item to `menu.html`**
  - Use correct href (module filename)
  - Set data-page attribute
  - Choose appropriate Phosphor icon
  - Add to correct section (MAIN or SETTINGS)
- [ ] **3. Update `js/header.js`**
  - Add page title mapping
  - Use same icon as menu
- [ ] **4. Test navigation**
  - Click menu item
  - Verify active state
  - Check header title updates
  - Test on mobile

### 14.5 Menu Best Practices

**Icon Consistency**
- Use the same icon in menu and header
- Choose icons that represent the module function
- Avoid similar icons for different modules

**Display Names**
- Keep names concise (1-2 words)
- Use title case (e.g., "Sales Orders")
- Match the module's primary purpose

**Menu Order**
- Place most-used modules first
- Group related modules together
- Maintain logical workflow order

**Mobile Considerations**
- Menu collapses to hamburger on mobile
- Icons help with recognition
- Keep display names short

### 14.6 Example: Complete Module Integration

**Step 1: Create `inventory.html`**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Inventory - SmartApp</title>
    <!-- ... standard head content ... -->
</head>
<body>
    <div class="app-container">
        <div class="sidebar-container"></div>
        <main class="main-content" role="main">
            <div class="main-header-container"></div>
            <script src="js/header.js"></script>
            <!-- Module content -->
        </main>
    </div>
    <!-- Scripts -->
</body>
</html>
```

**Step 2: Add to `menu.html`**
```html
<li><a href="inventory.html" data-page="inventory" role="menuitem">
        <i class="ph ph-warehouse"></i>
        <span>Inventory</span>
    </a></li>
```

**Step 3: Update `js/header.js`**
```javascript
const pageTitles = {
    // ... existing entries ...
    'inventory': { title: 'Inventory', icon: 'ph-warehouse' }
};
```

**Step 4: Test**
- Navigate to inventory.html
- Verify menu highlights "Inventory"
- Check header shows "Inventory" with warehouse icon

---

## Document History
| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-12-06 | System | Initial module specification standards |
