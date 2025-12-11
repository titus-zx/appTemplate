# Module 1: Sales Order Management - Data Specification

## Module Overview
**Module Name**: Sales Order Management  
**Module ID**: Module-1-Sales  
**Purpose**: Manage sales orders including order details, customer information, and line items  
**File**: [sales.html](../src/sales.html)

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-01-01 | System | Initial specification |
| 1.1 | 2024-12-07 | System | Updated UI/UX standards: 40px rows, 85px header, 3:2:2:2 filter grid, .show modal class |

---

## Menu Integration

| Property | Value |
|----------|-------|
| **Display Name** | Sales Orders |
| **Menu Icon** | ph-shopping-cart |
| **Menu Section** | MAIN |
| **Menu Order** | 2 |
| **Header Title** | Sales Orders |
| **Header Subtitle** | Manage sales orders and transactions |
| **Page Identifier** | sales |
| **File Name** | sales.html |

### Generated Code

**menu.html entry:**
```html
<li><a href="sales.html" data-page="sales" role="menuitem">
        <i class="ph ph-shopping-cart"></i>
        <span>Sales Orders</span>
    </a></li>
```

**header.js entry:**
```javascript
'sales': { title: 'Sales Orders', icon: 'ph-shopping-cart' }
```

**HTML title:**
```html
<title>Sales Orders - SmartApp</title>
```

---

## 1. Main Table: Sales Order

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **Order Information** | title | - | - | - | Section header for order details |
| 2 | Order ID | text | N | Y | input (readonly) | Auto-generated unique identifier (format: SO-XXX) |
| 3 | Status | text | Y | Y | combobox | Order status (Pending/Processing/Shipped/Delivered/Cancelled) |
| 4 | Customer Name | text | Y | Y | input | Name of the customer placing the order |
| 5 | Order Date | date | Y | Y | date picker | Date when the order was placed |
| 6 | Total Amount | number | N | Y | input (readonly, calculated) | Total order value calculated from line items |
| 7 | Notes | text | N | N | textarea | Additional notes or comments about the order |
| 8 | Created At | datetime | N | N | - | Timestamp when order was created (system field) |
| 9 | Updated At | datetime | N | N | - | Timestamp when order was last updated (system field) |

### Field Details

#### Order ID
- **Format**: SO-{sequence number}
- **Example**: SO-001, SO-1062
- **Generation**: Auto-generated on order creation
- **Editable**: No (readonly)

#### Status
- **Options**:
  - Pending
  - Processing  
  - Shipped
  - Delivered
  - Cancelled
- **Default**: Pending
- **Validation**: Must be one of the predefined values

#### Customer Name
- **Max Length**: 255 characters
- **Validation**: Required, non-empty string
- **Example**: "Budi Santoso", "Siti Nurhaliza"

#### Order Date
- **Format**: YYYY-MM-DD
- **Validation**: Required, valid date
- **Default**: Current date (on new order)

#### Total Amount
- **Format**: Numeric (decimal)
- **Calculation**: Sum of (quantity × price) for all line items
- **Display**: Currency format (Rp X,XXX,XXX)
- **Editable**: No (auto-calculated)

#### Notes
- **Type**: Multi-line text
- **Max Length**: 1000 characters
- **Optional**: Yes

---

## 2. Child Table: Line Items

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **Line Items** | title | - | - | - | Section header for order line items |
| 2 | Product | text | Y | Y | input | Name or description of the product |
| 3 | Quantity | number | Y | Y | input (number) | Quantity of the product ordered |
| 4 | Price | number | Y | Y | input (number) | Unit price of the product |
| 5 | Line Total | number | N | Y | calculated | Calculated as quantity × price |

### Field Details

#### Product
- **Max Length**: 255 characters
- **Validation**: Required, non-empty string
- **Example**: "Product A", "Product B"

#### Quantity
- **Type**: Integer
- **Validation**: Required, must be > 0
- **Min**: 1
- **Example**: 1, 5, 10

#### Price
- **Type**: Decimal (2 decimal places)
- **Validation**: Required, must be > 0
- **Format**: Currency (Rp)
- **Example**: 625000, 750000

#### Line Total
- **Calculation**: quantity × price
- **Display**: Currency format
- **Editable**: No (auto-calculated)

---

## 3. Relationships

### Parent-Child Relationship
- **Parent**: Sales Order (1)
- **Child**: Line Items (Many)
- **Relationship Type**: One-to-Many
- **Cascade Delete**: Yes (deleting an order deletes all its line items)

### Data Integrity Rules
1. An order must have at least one line item
2. Total Amount must equal the sum of all line item totals
3. Order ID must be unique across all orders
4. Line items cannot exist without a parent order

---

## 4. Filter & Search Specifications

### Main View Filters
| Filter Name | Field Type | Options/Format | Description |
|-------------|------------|----------------|-------------|
| Search | text input | Free text | Search by Order ID or Customer Name |
| From Date | date picker | YYYY-MM-DD | Filter orders from this date |
| To Date | date picker | YYYY-MM-DD | Filter orders up to this date |
| Status | dropdown | All/Pending/Completed/Cancelled | Filter by order status |

---

## 5. Pagination Specifications

| Setting | Type | Options | Default |
|---------|------|---------|---------|
| Items Per Page | dropdown | 10/25/50 rows | 10 |
| Navigation | buttons | First/Previous/Next/Last | - |
| Page Info | display | "Page X of Y" | - |
| Total Count | display | "Total: X orders" | - |

---

## 6. Actions & Operations

### Main View Actions
| Action | Icon | Permission | Description |
|--------|------|------------|-------------|
| New Order | ph-plus | Create | Open modal to create new order |
| Edit | ph-pencil | Update | Open modal to edit existing order |
| Delete | ph-trash | Delete | Show confirmation modal, then delete order |

### Form Actions
| Action | Icon | Type | Description |
|--------|------|------|-------------|
| Save | ph-floppy-disk | Submit | Save order (create or update) |
| Close | ph-x | Cancel | Close modal without saving |
| Add Item | ph-plus | Button | Add new line item to order |
| Remove Item | ph-trash | Button | Remove line item from order |

---

## 7. Validation Rules

### Order Level
1. Customer Name is required
2. Order Date is required and must be a valid date
3. Status must be one of the predefined values
4. At least one line item must be present

### Line Item Level
1. Product name is required
2. Quantity must be a positive integer (> 0)
3. Price must be a positive number (> 0)
4. Each line item must have all required fields filled

### Business Rules
1. Total Amount is automatically calculated and cannot be manually edited
2. Order ID is auto-generated and cannot be changed
3. Created At and Updated At timestamps are system-managed
4. Deleting an order requires confirmation

---

## 8. Display Specifications

### Main Table Columns
Columns displayed in the main data grid:
1. Order ID
2. Customer Name
3. Order Date
4. Total Amount
5. Status (with colored badge)
6. Actions (Edit/Delete buttons)

### Status Badge Colors
- **Pending**: Blue (#3b82f6)
- **Processing**: Yellow (#f59e0b)
- **Shipped**: Purple (#9333ea)
- **Delivered**: Green (#10b981)
- **Cancelled**: Red (#ef4444)

### Empty State
- **Icon**: Shopping cart icon
- **Message**: "No orders found"
- **Action**: "Create New Order" button

---

## 9. UI/UX Implementation Details

### Module Structure
```html
<section class="module-section">
  <div class="section-header"><!-- Filters + Action Button --></div>
  <div class="data-grid"><!-- Table + States --></div>
  <div class="pagination-section"><!-- Pagination --></div>
</section>
```

### Section Header
- **Height**: `85px` (fixed)
- **Padding**: `0 var(--spacing-lg)` (no vertical padding)
- **Alignment**: Vertically centered (`align-items: center`)
- **Display**: Flex with `justify-content: space-between`
- **Border**: Bottom border `1px solid var(--border-color)`

### Filter Grid
- **Grid Template**: `3fr 2fr 2fr 2fr` (Search: 3 columns, Others: 2 columns each)
- **Filters**: 4 total (Search, From Date, To Date, Status)
- **Gap**: `var(--spacing-md)`
- **Alignment**: `align-items: center`

### Primary Action Button
- **Width**: `200px` (fixed)
- **Min-Width**: `200px`
- **Text**: "New Order"
- **Icon**: Plus icon (`ph-plus`)
- **Class**: `.btn .btn-primary`

### Table Specifications
- **Row Height**: `40px` (header and data rows)
- **Cell Padding**: `0 16px` (no vertical padding)
- **Vertical Align**: `middle`
- **Box Sizing**: `border-box`
- **Actions Column**: Left-aligned (`justify-content: flex-start`)

### Modal Behavior
- **Open Class**: `.show` (NOT `.active`)
- **Add Mode**: 
  - Title: "New Order" with plus icon
  - Form: Empty/default values
- **Edit Mode**:
  - Title: "Edit Order" with pencil icon
  - Form: Pre-populated with existing data
- **Close Triggers**: Close button, Cancel button, Outside click

### Pagination
- **Items Per Page**: 10, 25, 50 rows
- **Controls**: First, Previous, Next, Last buttons
- **Info Display**: "Page X of Y" and "Total: N orders"

### Responsive Behavior
- **Breakpoint**: 768px
- **Mobile**: Filters stack vertically, table converts to cards
- **Touch Targets**: Minimum 44px for mobile

---

## 10. Data Storage

### localStorage Key
- **Key Name**: `salesOrders`
- **Format**: JSON array of order objects
- **Structure**:
```json
{
  "id": "SO-001",
  "customerName": "John Doe",
  "orderDate": "2024-01-15",
  "status": "Pending",
  "totalAmount": 1500000,
  "notes": "",
  "lineItems": [...],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

## 11. Accessibility

### ARIA Attributes
- `aria-label` for icon-only buttons
- `aria-labelledby` for modal dialogs
- `aria-modal="true"` for modals
- `role="grid"` for data table
- `aria-live="polite"` for pagination info

### Keyboard Navigation
- Tab order follows logical flow
- Enter submits forms
- Escape closes modals
- Focus visible on all interactive elements

---
