# Module 2: Customer Management - Data Specification

## Module Overview
**Module Name**: Customer Management  
**Module ID**: Module-2-Customers  
**Purpose**: Manage customer information and relationships  
**File**: [customers.html](../src/customers.html)

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-12-07 | System | Initial customer management specification |
| 1.1 | 2024-12-11 | System | Replaced 'Prospect' status with 'Pending'; Added Category field (Personal/Corporate) after Phone |

---

## Menu Integration

| Property | Value |
|----------|-------|
| **Display Name** | Customers |
| **Menu Icon** | ph-users |
| **Menu Section** | MAIN |
| **Menu Order** | 3 |
| **Header Title** | Customers |
| **Header Subtitle** | Manage customer information |
| **Page Identifier** | customers |
| **File Name** | customers.html |

### Generated Code

**menu.html entry:**
```html
<li><a href="customers.html" data-page="customers" role="menuitem">
        <i class="ph ph-users"></i>
        <span>Customers</span>
    </a></li>
```

**header.js entry:**
```javascript
'customers': { title: 'Customers', icon: 'ph-users' }
```

**HTML title:**
```html
<title>Customers - SmartApp</title>
```

---

## 1. Main Table: Customer

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **Customer Information** | title | - | - | - | Section header for customer details |
| 2 | Customer ID | text | N | Y | input (readonly) | Auto-generated unique identifier (format: CU-XXX) |
| 3 | Customer Name | text | Y | Y | input | Full name of the customer |
| 4 | Email | text | Y | Y | input | Customer email address |
| 5 | Phone | text | Y | Y | input | Customer phone number |
| 6 | Category | text | Y | Y | combobox | Customer category (Personal/Corporate) |
| 7 | Company | text | N | Y | input | Company name (if applicable) |
| 8 | Status | text | Y | Y | combobox | Customer status (Active/Inactive/Pending) |
| 9 | Address | text | N | N | textarea | Full address of the customer |
| 10 | City | text | N | N | input | City name |
| 11 | Country | text | N | N | input | Country name |
| 12 | Notes | text | N | N | textarea | Additional notes or comments about the customer |
| 13 | Created At | datetime | N | N | - | Timestamp when customer was created (system field) |
| 14 | Updated At | datetime | N | N | - | Timestamp when customer was last updated (system field) |

### Field Details

#### Customer ID
- **Format**: CU-{sequence number}
- **Example**: CU-001, CU-1234
- **Generation**: Auto-generated on customer creation
- **Editable**: No (readonly)

#### Customer Name
- **Max Length**: 255 characters
- **Validation**: Required, non-empty string
- **Example**: "Budi Santoso", "Siti Nurhaliza"

#### Email
- **Max Length**: 255 characters
- **Validation**: Required, valid email format
- **Pattern**: `^[^\s@]+@[^\s@]+\.[^\s@]+$`
- **Example**: "budi.santoso@example.com"

#### Phone
- **Max Length**: 20 characters
- **Validation**: Required, valid phone format
- **Pattern**: Numeric with optional +, -, (, ), spaces
- **Example**: "+62 812-3456-7890", "08123456789"

#### Category
- **Options**:
  - Personal
  - Corporate
- **Default**: Personal
- **Validation**: Must be one of the predefined values
- **Usage**: Determines customer type for segmentation and reporting

#### Company
- **Max Length**: 255 characters
- **Validation**: Optional
- **Example**: "PT Maju Jaya", "ABC Corporation"

#### Status
- **Options**:
  - Active
  - Inactive
  - Pending
- **Default**: Active
- **Validation**: Must be one of the predefined values

#### Address
- **Type**: Multi-line text
- **Max Length**: 500 characters
- **Optional**: Yes

#### City
- **Max Length**: 100 characters
- **Optional**: Yes
- **Example**: "Jakarta", "Surabaya"

#### Country
- **Max Length**: 100 characters
- **Optional**: Yes
- **Default**: "Indonesia"
- **Example**: "Indonesia", "Singapore"

#### Notes
- **Type**: Multi-line text
- **Max Length**: 1000 characters
- **Optional**: Yes

---

## 2. Relationships

### Related Entities
- **Sales Orders**: One-to-Many (one customer can have many orders)
- **Relationship Type**: Referenced by customerName in Sales Orders
- **Cascade Delete**: Restrict (cannot delete customer if they have orders)

### Data Integrity Rules
1. Customer ID must be unique across all customers
2. Email must be unique across all customers
3. Phone must be unique across all customers
4. Customer Name is required and cannot be empty
5. Cannot delete customer if they have associated orders

---

## 3. Filter & Search Specifications

### Main View Filters
| Filter Name | Field Type | Options/Format | Description |
|-------------|------------|----------------|-------------|
| Search | text input | Free text | Search by Customer ID, Name, Email, or Phone |
| Status | dropdown | All/Active/Inactive/Pending | Filter by customer status |
| Company | text input | Free text | Filter by company name |

---

## 4. Pagination Specifications

| Setting | Type | Options | Default |
|---------|------|---------|---------|
| Items Per Page | dropdown | 10/25/50 rows | 10 |
| Navigation | buttons | First/Previous/Next/Last | - |
| Page Info | display | "Page X of Y" | - |
| Total Count | display | "Total: X customers" | - |

---

## 5. Actions & Operations

### Main View Actions
| Action | Icon | Permission | Description |
|--------|------|------------|-------------|
| New Customer | ph-plus | Create | Open modal to create new customer |
| Edit | ph-pencil | Update | Open modal to edit existing customer |
| Delete | ph-trash | Delete | Show confirmation modal, then delete customer |
| View Orders | ph-shopping-cart | Read | View all orders for this customer |

### Form Actions
| Action | Icon | Type | Description |
|--------|------|------|-------------|
| Save | ph-floppy-disk | Submit | Save customer (create or update) |
| Close | ph-x | Cancel | Close modal without saving |

---

## 6. Validation Rules

### Customer Level
1. Customer Name is required
2. Email is required and must be valid email format
3. Email must be unique
4. Phone is required and must be valid phone format
5. Phone must be unique
6. Status must be one of the predefined values

### Business Rules
1. Customer ID is auto-generated and cannot be changed
2. Created At and Updated At timestamps are system-managed
3. Deleting a customer requires confirmation
4. Cannot delete customer if they have associated orders
5. Email and phone uniqueness is enforced

---

## 7. Display Specifications

### Main Table Columns
Columns displayed in the main data grid:
1. Customer ID
2. Customer Name
3. Email
4. Phone
5. Company
6. Status (with colored badge)
7. Actions (Edit/Delete/View Orders buttons)

### Status Badge Colors
- **Active**: Green (#10b981)
- **Inactive**: Gray (#6b7280)
- **Pending**: Blue (#3b82f6)

### Empty State
- **Icon**: ph-users
- **Title**: "No Customers Found"
- **Message**: "There are no customers matching your criteria. Try adjusting your filters or create a new customer."
- **Action**: "Create First Customer" button

### Loading State
- **Indicator**: Spinner animation
- **Message**: "Loading customers..."

---

## 7.5. UI/UX Implementation Details

### Module Structure
- **Class**: `.module-section` (generic, same as Sales)
- **Sections**: Section Header, Data Grid, Pagination

### Section Header
- **Height**: `85px` (fixed)
- **Padding**: `0 var(--spacing-lg)` (no vertical padding)
- **Alignment**: Vertically centered
- **Display**: Flex with space-between

### Filter Grid
- **Grid Template**: `3fr 2fr 2fr 2fr`
- **Filters**: 3 total (Search: 3 columns, Company: 2 columns, Status: 2 columns)
- **Gap**: `var(--spacing-md)`

### Primary Action Button
- **Width**: `200px` (fixed)
- **Text**: "New Customer"
- **Icon**: Plus icon (`ph-plus`)

### Table Specifications
- **Row Height**: `40px` (both header and data rows)
- **Cell Padding**: `0 16px` (no vertical padding)
- **Vertical Align**: `middle`
- **Actions Column**: Left-aligned

### Modal Behavior
- **Open Class**: `.show` (NOT `.active`)
- **Add Mode**: Title "New Customer" with plus icon
- **Edit Mode**: Title "Edit Customer" with pencil icon
- **Close Triggers**: Close button, Cancel, Outside click

---

## 8. Data Storage

### Storage Method
- **Type**: Browser localStorage
- **Key**: `customers`
- **Format**: JSON array

### Data Structure Example
```json
{
  "id": "CU-1234",
  "customerName": "Budi Santoso",
  "email": "budi.santoso@example.com",
  "phone": "+62 812-3456-7890",
  "company": "PT Maju Jaya",
  "status": "Active",
  "address": "Jl. Sudirman No. 123",
  "city": "Jakarta",
  "country": "Indonesia",
  "notes": "VIP customer, prefers email communication",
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
- **Sales Orders**: Customer name is referenced in sales orders
- **Dashboard**: Customer count displayed in KPI cards

### Data Dependencies
- Sales orders reference customer by customerName field
- Deleting a customer is restricted if orders exist

---

## 11. Sample Data

### Initial Data Set
Include 10-15 sample customers on first load:
- Mix of Active, Inactive, and Pending statuses
- Various companies and locations
- Realistic Indonesian names and contact information

---
