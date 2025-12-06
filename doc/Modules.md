# Application Modules Specification

## 1. Login Module

**Page:** `index.html`

**Features:**
- Clean, centered login form
- Email and password fields
- "Remember me" checkbox
- "Forgot password?" link (non-functional placeholder)
- Login button
- Responsive design (mobile-optimized)

**Behavior:**
- Demo credentials stored in localStorage
- Default: `demo@example.com` / `password123`
- Validation for empty fields
- Success: Redirect to `home.html`
- Session management via localStorage

**UI Components:**
- Logo/brand area (top)
- Form card with shadow elevation
- Input fields with focus states
- Primary action button
- Error message display area

## 2. Home Page Module

**Page:** `home.html`

**Layout Structure:**
```
┌──────────┬───────────────────────────────┐
│  Logo    │  Module/Section Header        │
├──────────┼───────────────────────────────┤
│          │  Filter Section               │
│          ├───────────────────────────────┤
│  Menu    │                               │
│  (Left)  │  Data Grid/Table              │
│          │  (Sales Orders)               │
│          │                               │
│          ├───────────────────────────────┤
│  User    │  Pagination                   │
│  Profile │                               │
└──────────┴───────────────────────────────┘
```

### 2.1 Left Sidebar Menu

**Features:**
- Fixed/collapsible navigation
- Menu items:
  - Dashboard (active by default)
  - Sales Orders
  - Customers
  - Products
  - Reports
  - Settings (opens theme selector)
  - Logout
- User profile card at bottom:
  - Avatar (initials or icon)
  - User name
  - User role/email
  - Status indicator

**Behavior:**
- Active state highlighting
- Hover effects
- Collapse to icons on mobile (<768px)
- Smooth transitions

### 2.2 Data Section (Right Panel)

**A. Filter Section**

**Components:**
- Search input (order ID, customer name)
- Date range picker (from/to dates)
- Status dropdown (All, Pending, Completed, Cancelled)
- Filter button
- Clear filters button
- "Add New Order" button (primary action)

**Layout:**
- Horizontal on desktop
- Stacked on mobile
- Sticky on scroll

**B. Sales Order Table**

**Columns:**
1. Order ID
2. Customer Name
3. Order Date
4. Total Amount
5. Status (badge)
6. Actions (Edit, Delete icons)

**Features:**
- Sortable columns
- Row hover effects
- Status badges (color-coded)
- Action buttons (icon buttons)
- Empty state message
- Loading state skeleton

**Sample Data Structure:**
```javascript
{
  id: "SO-001",
  customerName: "John Doe",
  orderDate: "2024-12-01",
  totalAmount: 1250.00,
  status: "Pending", // Pending, Completed, Cancelled
  items: [
    { product: "Product A", quantity: 2, price: 500 }
  ]
}
```

**C. Pagination**

**Components:**
- Items per page selector (10, 25, 50)
- Page numbers
- Previous/Next buttons
- Total count display

## 3. CRUD Operations

### 3.1 Create (Add New Order)

**Trigger:** Click "Add New Order" button

**Modal/Form Contents:**
- Order ID (auto-generated)
- Customer name (text input)
- Order date (date picker)
- Line items section:
  - Product name
  - Quantity
  - Unit price
  - Subtotal (calculated)
  - Add/Remove item buttons
- Total amount (calculated)
- Status (dropdown)
- Notes (textarea)
- Action buttons:
  - Save (primary)
  - Cancel (secondary)

**Validation:**
- Required fields marked with asterisk
- Inline validation messages
- Disable save until valid

### 3.2 Read (View)

**Implemented as:**
- Main table view (list)
- Optional: Detail view modal on row click

### 3.3 Update (Edit)

**Trigger:** Click edit icon in actions column

**Behavior:**
- Opens same modal as Create
- Pre-populated with existing data
- Save updates localStorage
- Updates table row immediately

### 3.4 Delete

**Trigger:** Click delete icon in actions column

**Behavior:**
- Confirmation dialog/modal:
  - Warning message
  - Confirm button (danger color)
  - Cancel button
- Success: Remove from localStorage and table
- Show success notification

## 4. Settings & Theme Module

**Access:** Menu > Settings

**Theme Options:**
- Blue (default)
- Purple
- Green

**Implementation:**
- CSS custom properties (CSS variables)
- Theme class on `<body>` element
- Persist selection in localStorage
- Instant theme switching without reload

**Theme Variables:**
```css
--primary-color
--primary-dark
--primary-light
--accent-color
--background
--surface
--text-primary
--text-secondary
```
