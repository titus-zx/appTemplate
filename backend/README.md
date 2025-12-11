# SmartApp Backend (Go Fiber)

Modern REST API backend built with Go Fiber framework.

## Tech Stack

- **Go** 1.23
- **Fiber** v2 - Fast HTTP web framework
- **CORS** middleware for cross-origin requests
- In-memory data storage (easily replaceable with database)

## Features

- ✅ RESTful API endpoints for Orders, Customers, and Products
- ✅ CRUD operations for all entities
- ✅ Dashboard statistics endpoint
- ✅ Auto-generated IDs for entities
- ✅ Comprehensive error handling
- ✅ Request logging middleware
- ✅ Sample data initialization

## API Endpoints

### Health Check
- `GET /api/v1/health` - Server health check

### Dashboard
- `GET /api/v1/dashboard/stats` - Get dashboard statistics

### Orders
- `GET /api/v1/orders` - List all orders
- `GET /api/v1/orders/:id` - Get order by ID
- `POST /api/v1/orders` - Create new order
- `PUT /api/v1/orders/:id` - Update order
- `DELETE /api/v1/orders/:id` - Delete order

### Customers
- `GET /api/v1/customers` - List all customers
- `GET /api/v1/customers/:id` - Get customer by ID
- `POST /api/v1/customers` - Create new customer
- `PUT /api/v1/customers/:id` - Update customer
- `DELETE /api/v1/customers/:id` - Delete customer

### Products
- `GET /api/v1/products` - List all products
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create new product
- `PUT /api/v1/products/:id` - Update product
- `DELETE /api/v1/products/:id` - Delete product

## Getting Started

### Prerequisites

- Go 1.23 or higher
- Make (optional, for using Makefile commands)

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
go mod download
```

3. Run the server:
```bash
go run main.go
```

Or using Make:
```bash
make run
```

The server will start on `http://localhost:8080`

### Using Make Commands

```bash
make run          # Run the application
make build        # Build the binary
make clean        # Clean build artifacts
make test         # Run tests
```

## Development

### Project Structure

```
backend/
├── main.go       # Main application entry point
├── go.mod        # Go module dependencies
├── go.sum        # Dependencies checksum
└── Makefile      # Build automation
```

### Data Models

#### Order
```go
type Order struct {
    ID           string      `json:"id"`
    OrderID      string      `json:"orderId"`      // Format: SO-XXX
    CustomerName string      `json:"customerName"`
    OrderDate    string      `json:"orderDate"`
    TotalAmount  float64     `json:"totalAmount"`
    Status       string      `json:"status"`       // Pending, Processing, Shipped, Delivered, Cancelled
    Notes        string      `json:"notes,omitempty"`
    LineItems    []LineItem  `json:"lineItems,omitempty"`
    CreatedAt    string      `json:"createdAt"`
    UpdatedAt    string      `json:"updatedAt"`
}
```

#### Customer
```go
type Customer struct {
    ID           string `json:"id"`
    CustomerID   string `json:"customerId"`       // Format: CU-XXX
    CustomerName string `json:"customerName"`
    Email        string `json:"email"`
    Phone        string `json:"phone"`
    Category     string `json:"category"`         // Personal, Corporate
    Company      string `json:"company,omitempty"`
    Status       string `json:"status"`           // Active, Inactive, Pending
    Address      string `json:"address,omitempty"`
    City         string `json:"city,omitempty"`
    Country      string `json:"country,omitempty"`
    Notes        string `json:"notes,omitempty"`
    CreatedAt    string `json:"createdAt"`
    UpdatedAt    string `json:"updatedAt"`
}
```

#### Product
```go
type Product struct {
    ID           string  `json:"id"`
    ProductID    string  `json:"productId"`       // Format: PR-XXX
    ProductName  string  `json:"productName"`
    Category     string  `json:"category"`        // Electronics, Furniture, etc.
    SKU          string  `json:"sku"`
    Price        float64 `json:"price"`
    StockQty     int     `json:"stockQuantity"`
    Status       string  `json:"status"`          // Active, Inactive, Discontinued
    Description  string  `json:"description,omitempty"`
    Supplier     string  `json:"supplier,omitempty"`
    ReorderLevel int     `json:"reorderLevel,omitempty"`
    Notes        string  `json:"notes,omitempty"`
    CreatedAt    string  `json:"createdAt"`
    UpdatedAt    string  `json:"updatedAt"`
}
```

## Configuration

### CORS Settings
The server allows requests from `http://localhost:5173` (Vite dev server). To modify:

```go
app.Use(cors.New(cors.Config{
    AllowOrigins:     "http://localhost:5173",
    AllowMethods:     "GET,POST,PUT,DELETE,OPTIONS",
    AllowHeaders:     "Accept,Authorization,Content-Type",
    AllowCredentials: true,
}))
```

### Port Configuration
Default port is `8080`. To change, modify the Listen call in `main.go`:

```go
app.Listen(":8080")
```

## Next Steps

- [ ] Add PostgreSQL/MySQL database integration
- [ ] Implement JWT authentication
- [ ] Add data validation with validator library
- [ ] Implement pagination for list endpoints
- [ ] Add filtering and sorting capabilities
- [ ] Write comprehensive unit tests
- [ ] Add API documentation with Swagger
- [ ] Implement rate limiting
- [ ] Add caching layer (Redis)
- [ ] Environment-based configuration

## License

MIT
