# Module 3: Product Management - Data Specification

## Module Overview
**Module Name**: Product Management  
**Module ID**: Module-3-Products  
**Purpose**: Manage product catalog including product information, pricing, and inventory  
**File**: [products.html](../src/products.html)

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-12-07 | System | Initial product management specification |

---

## Menu Integration

| Property | Value |
|----------|-------|
| **Display Name** | Products |
| **Menu Icon** | ph-package |
| **Menu Section** | MAIN |
| **Menu Order** | 4 |
| **Header Title** | Products |
| **Header Subtitle** | Manage product catalog and inventory |
| **Page Identifier** | products |
| **File Name** | products.html |

### Generated Code

**menu.html entry:**
```html
<li><a href="products.html" data-page="products" role="menuitem">
        <i class="ph ph-package"></i>
        <span>Products</span>
    </a></li>
```

**header.js entry:**
```javascript
'products': { title: 'Products', icon: 'ph-package' }
```

**HTML title:**
```html
<title>Products - SmartApp</title>
```

---

## 1. Main Table: Product

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **Product Information** | title | - | - | - | Section header for product details |
| 2 | Product ID | text | N | Y | input (readonly) | Auto-generated unique identifier (format: PR-XXX) |
| 3 | Product Name | text | Y | Y | input | Name of the product |
| 4 | Category | text | Y | Y | combobox | Product category (Electronics/Clothing/Food/Books/Other) |
| 5 | SKU | text | Y | Y | input | Stock Keeping Unit - unique product code |
| 6 | Price | number | Y | Y | input | Unit price of the product |
| 7 | Stock Quantity | number | Y | Y | input | Current stock quantity |
| 8 | Status | text | Y | Y | combobox | Product status (Active/Inactive/Discontinued) |
| 9 | Description | text | N | N | textarea | Detailed product description |
| 10 | Supplier | text | N | N | input | Supplier name |
| 11 | Reorder Level | number | N | N | input | Minimum stock level before reorder |
| 12 | Notes | text | N | N | textarea | Additional notes or comments about the product |
| 13 | Created At | datetime | N | N | - | Timestamp when product was created (system field) |
| 14 | Updated At | datetime | N | N | - | Timestamp when product was last updated (system field) |

### Field Details

#### Product ID
- **Format**: PR-{sequence number}
- **Example**: PR-001, PR-1234
- **Generation**: Auto-generated on product creation
- **Editable**: No (readonly)

#### Product Name
- **Max Length**: 255 characters
- **Validation**: Required, non-empty string
- **Example**: "Laptop Dell XPS 15", "Cotton T-Shirt Blue"

#### Category
- **Options**:
  - Electronics
  - Clothing
  - Food
  - Books
  - Other
- **Default**: Other
- **Validation**: Must be one of the predefined values

#### SKU
- **Max Length**: 50 characters
- **Validation**: Required, unique across all products
- **Pattern**: Alphanumeric with optional hyphens
- **Example**: "LAPTOP-DELL-XPS15", "TSHIRT-BLU-M"

#### Price
- **Type**: Decimal (2 decimal places)
- **Validation**: Required, must be > 0
- **Format**: Currency (Rp)
- **Example**: 15000000, 150000

#### Stock Quantity
- **Type**: Integer
- **Validation**: Required, must be >= 0
- **Min**: 0
- **Example**: 0, 50, 1000

#### Status
- **Options**:
  - Active
  - Inactive
  - Discontinued
- **Default**: Active
- **Validation**: Must be one of the predefined values

#### Description
- **Type**: Multi-line text
- **Max Length**: 1000 characters
- **Optional**: Yes

#### Supplier
- **Max Length**: 255 characters
- **Optional**: Yes
- **Example**: "PT Elektronik Jaya", "CV Tekstil Indonesia"

#### Reorder Level
- **Type**: Integer
- **Validation**: Optional, must be >= 0 if provided
- **Min**: 0
- **Example**: 10, 50
- **Purpose**: Alert when stock falls below this level

#### Notes
- **Type**: Multi-line text
- **Max Length**: 1000 characters
- **Optional**: Yes

---

## 2. Relationships

### Related Entities
- **Sales Orders**: One-to-Many (one product can appear in many order line items)
- **Relationship Type**: Referenced by product name in Sales Order Line Items
- **Cascade Delete**: Restrict (cannot delete product if it appears in orders)

### Data Integrity Rules
1. Product ID must be unique across all products
2. SKU must be unique across all products
3. Product Name is required and cannot be empty
4. Price must be greater than zero
5. Stock Quantity cannot be negative
6. Cannot delete product if it appears in any sales orders

---

## 3. Filter & Search Specifications

### Main View Filters
| Filter Name | Field Type | Options/Format | Description |
|-------------|------------|----------------|-------------|
| Search | text input | Free text | Search by Product ID, Name, or SKU |
| Category | dropdown | All/Electronics/Clothing/Food/Books/Other | Filter by product category |
| Status | dropdown | All/Active/Inactive/Discontinued | Filter by product status |

---

## 4. Pagination Specifications

| Setting | Type | Options | Default |
|---------|------|---------|---------|
| Items Per Page | dropdown | 10/25/50 rows | 10 |
| Navigation | buttons | First/Previous/Next/Last | - |
| Page Info | display | "Page X of Y" | - |
| Total Count | display | "Total: X products" | - |

---

## 5. Actions & Operations

### Main View Actions
| Action | Icon | Permission | Description |
|--------|------|------------|-------------|
| New Product | ph-plus | Create | Open modal to create new product |
| Edit | ph-pencil | Update | Open modal to edit existing product |
| Delete | ph-trash | Delete | Show confirmation modal, then delete product |
| View Stock | ph-package | Read | View stock history for this product |

### Form Actions
| Action | Icon | Type | Description |
|--------|------|------|-------------|
| Save | ph-floppy-disk | Submit | Save product (create or update) |
| Close | ph-x | Cancel | Close modal without saving |

---

## 6. Validation Rules

### Product Level
1. Product Name is required
2. SKU is required and must be unique
3. Category must be one of the predefined values
4. Price is required and must be greater than zero
5. Stock Quantity is required and cannot be negative
6. Status must be one of the predefined values

### Business Rules
1. Product ID is auto-generated and cannot be changed
2. Created At and Updated At timestamps are system-managed
3. Deleting a product requires confirmation
4. Cannot delete product if it appears in any sales orders
5. SKU uniqueness is enforced
6. Low stock alert when Stock Quantity <= Reorder Level

---

## 7. Display Specifications

### Main Table Columns
Columns displayed in the main data grid:
1. Product ID
2. Product Name
3. Category
4. SKU
5. Price (formatted as currency)
6. Stock Quantity
7. Status (with colored badge)
8. Actions (Edit/Delete buttons)

### Status Badge Colors
- **Active**: Green (#10b981)
- **Inactive**: Gray (#6b7280)
- **Discontinued**: Red (#ef4444)

### Category Badge Colors
- **Electronics**: Blue (#3b82f6)
- **Clothing**: Purple (#9333ea)
- **Food**: Orange (#f59e0b)
- **Books**: Teal (#14b8a6)
- **Other**: Gray (#6b7280)

### Empty State
- **Icon**: ph-package
- **Title**: "No Products Found"
- **Message**: "There are no products matching your criteria. Try adjusting your filters or create a new product."
- **Action**: "Create First Product" button

### Loading State
- **Indicator**: Spinner animation
- **Message**: "Loading products..."

---

## 7.5. UI/UX Implementation Details

### Module Structure
- **Class**: `.module-section` (generic, same as Sales and Customers)
- **Sections**: Section Header, Data Grid, Pagination

### Section Header
- **Height**: `85px` (fixed)
- **Padding**: `0 var(--spacing-lg)` (no vertical padding)
- **Alignment**: Vertically centered
- **Display**: Flex with space-between

### Filter Grid
- **Grid Template**: `3fr 2fr 2fr 2fr`
- **Filters**: 3 total (Search: 3 columns, Category: 2 columns, Status: 2 columns)
- **Gap**: `var(--spacing-md)`

### Primary Action Button
- **Width**: `200px` (fixed)
- **Text**: "New Product"
- **Icon**: Plus icon (`ph-plus`)

### Table Specifications
- **Row Height**: `40px` (both header and data rows)
- **Cell Padding**: `0 16px` (no vertical padding)
- **Vertical Align**: `middle`
- **Actions Column**: Left-aligned

### Modal Behavior
- **Open Class**: `.show` (NOT `.active`)
- **Add Mode**: Title "New Product" with plus icon
- **Edit Mode**: Title "Edit Product" with pencil icon
- **Close Triggers**: Close button, Cancel, Outside click

---

## 8. Data Storage

### Storage Method
- **Type**: Browser localStorage
- **Key**: `products`
- **Format**: JSON array

### Data Structure Example
```json
{
  "id": "PR-1234",
  "productName": "Laptop Dell XPS 15",
  "category": "Electronics",
  "sku": "LAPTOP-DELL-XPS15",
  "price": 15000000,
  "stockQuantity": 25,
  "status": "Active",
  "description": "High-performance laptop with 15-inch display",
  "supplier": "PT Elektronik Jaya",
  "reorderLevel": 10,
  "notes": "Popular model, maintain stock levels",
  "createdAt": "2024-12-01T10:30:00.000Z",
  "updatedAt": "2024-12-06T15:45:00.000Z"
}
```

---

## 9. Accessibility Features

### ARIA Labels
- Form fields have proper labels and aria-required attributes
- Modal dialogs have aria-modal and aria-labelledby
- Table has proper scope attributes for headers
- Buttons have aria-label for icon-only buttons

### Keyboard Navigation
- Tab order follows logical flow
- Enter key submits forms
- Escape key closes modals
- Arrow keys navigate pagination

---

## 10. Integration Points

### Related Modules
- **Sales Orders**: Product name is referenced in sales order line items
- **Dashboard**: Product count and low stock alerts displayed in KPI cards

### Data Dependencies
- Sales order line items reference products by product name
- Deleting a product is restricted if it appears in orders
- Low stock alerts trigger when stockQuantity <= reorderLevel

---

## 11. Sample Data

### Initial Data Set
Include 15-20 sample products on first load:
- Mix of Active, Inactive, and Discontinued statuses
- Various categories (Electronics, Clothing, Food, Books, Other)
- Realistic product names, SKUs, and pricing
- Some products with low stock (below reorder level)
- Mix of products with and without suppliers

### Sample Products
1. Laptop Dell XPS 15 (Electronics, Active, High stock)
2. Cotton T-Shirt Blue (Clothing, Active, Medium stock)
3. Organic Coffee Beans 1kg (Food, Active, Low stock)
4. Programming Book - Python (Books, Active, Medium stock)
5. Wireless Mouse (Electronics, Active, High stock)
6. Denim Jeans (Clothing, Inactive, Low stock)
7. Green Tea Pack (Food, Active, Medium stock)
8. Novel - Fiction (Books, Discontinued, Zero stock)


---
