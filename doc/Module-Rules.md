# Module Specifications - SmartApp

## Document Purpose
This document defines the common data specification rules, standards, and guidelines for all modules in the SmartApp application. Each module-specific specification document should follow these standards.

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

2. **Main Table Specification**
   - Complete field list with all columns
   - Field details subsection
   - Data type specifications

3. **Child Tables** (if applicable)
   - Separate table for each child entity
   - Relationship documentation

4. **Relationships**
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
| Module-0-Dashboard | Dashboard / Home | [home.html](file:///c:/Workspace/xapiens/appTemplate/src/home.html) | ✅ Documented |
| Module-1-Sales | Sales Order Management | [sales.html](file:///c:/Workspace/xapiens/appTemplate/src/sales.html) | ✅ Documented |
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

## Document History
| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-12-06 | System | Initial module specification standards |
