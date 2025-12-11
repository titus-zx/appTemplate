# SmartApp Frontend (React + Vite + TypeScript)

Modern, responsive React application built with Vite, TypeScript, and React Query.

## Tech Stack

- **React** 18.3+ - UI library
- **TypeScript** 5.6+ - Type safety
- **Vite** 5.0+ - Build tool & dev server
- **React Router** 6.27+ - Client-side routing
- **TanStack Query (React Query)** 5.56+ - Data fetching & caching
- **Phosphor Icons** - Icon library
- **CSS3** - Modern styling with CSS variables

## Features

- ✅ **Dashboard** - KPI cards and statistics visualization
- ✅ **Sales Orders** - Complete CRUD with line items management
- ✅ **Customers** - Customer management with full details
- ✅ **Products** - Product catalog with inventory tracking
- ✅ **Reports** - Placeholder for future reporting features
- ✅ **Authentication** - Simple login/logout flow with route protection
- ✅ **Theme Switcher** - Blue, Green, and Purple themes
- ✅ **Responsive Design** - Mobile-friendly layout
- ✅ **Modern UI/UX** - Clean, professional interface

## Getting Started

### Prerequisites

- Node.js 18+ (or 20+ recommended)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
frontend/
├── index.html                  # HTML entry point
├── package.json                # Dependencies & scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── src/
    ├── main.tsx               # App entry point with routing
    ├── services/
    │   └── api.ts            # API service layer
    ├── pages/
    │   ├── AppLayout.tsx     # Main layout with sidebar & header
    │   ├── Login.tsx         # Login page
    │   ├── Dashboard.tsx     # Dashboard with KPIs
    │   ├── Sales.tsx         # Sales orders management
    │   ├── Customers.tsx     # Customer management
    │   ├── Products.tsx      # Product management
    │   └── Reports.tsx       # Reports (placeholder)
    └── styles/
        ├── reset.css         # CSS reset
        ├── variables.css     # CSS custom properties & themes
        ├── layout.css        # Layout styles
        ├── components.css    # Component styles
        └── responsive.css    # Media queries
```

## Features Guide

### Authentication

Simple authentication system for demo purposes:
- **Login**: Use any email and password
- **Protected Routes**: All app routes require authentication
- **Logout**: Available in user menu (top-right)

### Dashboard

- **KPI Cards**: Total Orders, Revenue, Active Customers, Pending Orders
- **Orders by Status**: Visual bar chart showing order distribution
- **Quick Stats**: Additional metrics and calculations

### Sales Orders

- **List View**: Searchable, filterable table of all orders
- **Create/Edit**: Modal form with line items management
- **Delete**: Confirmation dialog before deletion
- **Status Tracking**: Visual badges (Pending, Processing, Shipped, Delivered, Cancelled)
- **Line Items**: Add multiple products with quantity and pricing

### Customers

- **List View**: Searchable table with status filtering
- **Create/Edit**: Comprehensive form with personal/corporate categories
- **Categories**: Personal or Corporate customers
- **Status Management**: Active, Inactive, Pending
- **Full Details**: Contact info, address, company details

### Products

- **List View**: Searchable table with category filtering
- **Create/Edit**: Product form with inventory management
- **Categories**: Electronics, Furniture, Clothing, Food, Books, Other
- **Stock Tracking**: Visual indicators for stock levels
- **Reorder Alerts**: Low stock warnings based on reorder level

### Theme System

Switch between three color themes:
- **Blue** (default) - Professional blue theme
- **Green** - Fresh green theme
- **Purple** - Creative purple theme

Themes are implemented using CSS custom properties and persist across navigation.

## API Integration

The frontend communicates with the Go Fiber backend via REST API:

```typescript
// API Service (src/services/api.ts)
const API_BASE_URL = 'http://localhost:8080/api/v1';

// Example usage with React Query
const { data: orders } = useQuery({
  queryKey: ['orders'],
  queryFn: () => api.getOrders(),
});
```

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### TypeScript

The project uses strict TypeScript configuration. All API types are defined in `src/services/api.ts`:

```typescript
export interface Order {
  id: string;
  orderId: string;
  customerName: string;
  orderDate: string;
  totalAmount: number;
  status: string;
  // ...
}
```

### Styling

Styles are organized by purpose:
- `reset.css` - Normalize browser defaults
- `variables.css` - Theme colors and global styles
- `layout.css` - Page layouts, sidebar, header
- `components.css` - Reusable components (buttons, forms, modals, tables)
- `responsive.css` - Media queries for mobile responsiveness

### Icons

Using [Phosphor Icons](https://phosphoricons.com/):
```html
<i className="ph ph-shopping-cart"></i>
<i className="ph ph-users"></i>
<i className="ph ph-package"></i>
```

## Configuration

### API Base URL

Update in `src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:8080/api/v1';
```

### Vite Proxy (if needed)

Add to `vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:8080'
    }
  }
})
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Code Splitting**: Automatic route-based code splitting
- **React Query Caching**: Smart data caching and background updates
- **Lazy Loading**: Components loaded on-demand
- **Optimized Build**: Vite's optimized production build

## Next Steps

- [ ] Add form validation with Zod or Yup
- [ ] Implement advanced filtering and sorting
- [ ] Add pagination for large datasets
- [ ] Create actual chart visualizations (Chart.js or Recharts)
- [ ] Add toast notifications for actions
- [ ] Implement error boundaries
- [ ] Add loading skeletons
- [ ] Create print-friendly views
- [ ] Add export functionality (CSV, PDF)
- [ ] Implement real authentication (JWT)
- [ ] Add user profile management
- [ ] Create admin settings page
- [ ] Add dark mode support

## License

MIT
