package main

import (
	"fmt"
	"log"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
)

// Order represents a sales order with complete details
type Order struct {
	ID           string     `json:"id"`
	OrderID      string     `json:"orderId"`
	CustomerName string     `json:"customerName"`
	OrderDate    string     `json:"orderDate"`
	TotalAmount  float64    `json:"totalAmount"`
	Status       string     `json:"status"`
	Notes        string     `json:"notes,omitempty"`
	LineItems    []LineItem `json:"lineItems,omitempty"`
	CreatedAt    string     `json:"createdAt"`
	UpdatedAt    string     `json:"updatedAt"`
}

// LineItem represents a line item in an order
type LineItem struct {
	ProductID   string  `json:"productId"`
	ProductName string  `json:"productName"`
	Quantity    int     `json:"quantity"`
	Price       float64 `json:"price"`
	Total       float64 `json:"total"`
}

// Customer represents a customer with complete details
type Customer struct {
	ID           string `json:"id"`
	CustomerID   string `json:"customerId"`
	CustomerName string `json:"customerName"`
	Email        string `json:"email"`
	Phone        string `json:"phone"`
	Category     string `json:"category"`
	Company      string `json:"company,omitempty"`
	Status       string `json:"status"`
	Address      string `json:"address,omitempty"`
	City         string `json:"city,omitempty"`
	Country      string `json:"country,omitempty"`
	Notes        string `json:"notes,omitempty"`
	CreatedAt    string `json:"createdAt"`
	UpdatedAt    string `json:"updatedAt"`
}

// Product represents a product with complete details
type Product struct {
	ID           string  `json:"id"`
	ProductID    string  `json:"productId"`
	ProductName  string  `json:"productName"`
	Category     string  `json:"category"`
	SKU          string  `json:"sku"`
	Price        float64 `json:"price"`
	StockQty     int     `json:"stockQuantity"`
	Status       string  `json:"status"`
	Description  string  `json:"description,omitempty"`
	Supplier     string  `json:"supplier,omitempty"`
	ReorderLevel int     `json:"reorderLevel,omitempty"`
	Notes        string  `json:"notes,omitempty"`
	CreatedAt    string  `json:"createdAt"`
	UpdatedAt    string  `json:"updatedAt"`
}

// In-memory data storage
var (
	orders          []Order
	customers       []Customer
	products        []Product
	orderCounter    = 1
	customerCounter = 1
	productCounter  = 1
)

func main() {
	// Initialize sample data
	initSampleData()

	app := fiber.New(fiber.Config{
		ErrorHandler: func(c *fiber.Ctx, err error) error {
			code := fiber.StatusInternalServerError
			if e, ok := err.(*fiber.Error); ok {
				code = e.Code
			}
			return c.Status(code).JSON(fiber.Map{"error": err.Error()})
		},
	})

	// Middleware
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins:     "http://localhost:5173",
		AllowMethods:     "GET,POST,PUT,DELETE,OPTIONS",
		AllowHeaders:     "Accept,Authorization,Content-Type",
		AllowCredentials: true,
	}))

	// API routes
	api := app.Group("/api/v1")

	// Health check
	api.Get("/health", healthCheck)

	// Orders CRUD
	api.Get("/orders", getOrders)
	api.Get("/orders/:id", getOrder)
	api.Post("/orders", createOrder)
	api.Put("/orders/:id", updateOrder)
	api.Delete("/orders/:id", deleteOrder)

	// Customers CRUD
	api.Get("/customers", getCustomers)
	api.Get("/customers/:id", getCustomer)
	api.Post("/customers", createCustomer)
	api.Put("/customers/:id", updateCustomer)
	api.Delete("/customers/:id", deleteCustomer)

	// Products CRUD
	api.Get("/products", getProducts)
	api.Get("/products/:id", getProduct)
	api.Post("/products", createProduct)
	api.Put("/products/:id", updateProduct)
	api.Delete("/products/:id", deleteProduct)

	// Dashboard stats
	api.Get("/dashboard/stats", getDashboardStats)

	log.Println("🚀 Backend server starting on http://localhost:8080")
	if err := app.Listen(":8080"); err != nil {
		log.Fatal(err)
	}
}

// Health check handler
func healthCheck(c *fiber.Ctx) error {
	return c.JSON(fiber.Map{"status": "ok", "timestamp": time.Now().Format(time.RFC3339)})
}

// Order handlers
func getOrders(c *fiber.Ctx) error {
	return c.JSON(orders)
}

func getOrder(c *fiber.Ctx) error {
	id := c.Params("id")
	for _, order := range orders {
		if order.ID == id {
			return c.JSON(order)
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "order not found"})
}

func createOrder(c *fiber.Ctx) error {
	var order Order
	if err := c.BodyParser(&order); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request body"})
	}

	now := time.Now().Format(time.RFC3339)
	order.ID = generateID()
	order.OrderID = fmt.Sprintf("SO-%03d", orderCounter)
	orderCounter++
	order.CreatedAt = now
	order.UpdatedAt = now

	// Calculate total from line items
	if len(order.LineItems) > 0 {
		total := 0.0
		for _, item := range order.LineItems {
			total += item.Total
		}
		order.TotalAmount = total
	}

	orders = append(orders, order)
	return c.Status(fiber.StatusCreated).JSON(order)
}

func updateOrder(c *fiber.Ctx) error {
	id := c.Params("id")
	var payload Order
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request body"})
	}

	for i := range orders {
		if orders[i].ID == id {
			payload.ID = id
			payload.OrderID = orders[i].OrderID
			payload.CreatedAt = orders[i].CreatedAt
			payload.UpdatedAt = time.Now().Format(time.RFC3339)

			// Recalculate total from line items
			if len(payload.LineItems) > 0 {
				total := 0.0
				for _, item := range payload.LineItems {
					total += item.Total
				}
				payload.TotalAmount = total
			}

			orders[i] = payload
			return c.JSON(orders[i])
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "order not found"})
}

func deleteOrder(c *fiber.Ctx) error {
	id := c.Params("id")
	for i := range orders {
		if orders[i].ID == id {
			orders = append(orders[:i], orders[i+1:]...)
			return c.SendStatus(fiber.StatusNoContent)
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "order not found"})
}

// Customer handlers
func getCustomers(c *fiber.Ctx) error {
	return c.JSON(customers)
}

func getCustomer(c *fiber.Ctx) error {
	id := c.Params("id")
	for _, customer := range customers {
		if customer.ID == id {
			return c.JSON(customer)
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "customer not found"})
}

func createCustomer(c *fiber.Ctx) error {
	var customer Customer
	if err := c.BodyParser(&customer); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request body"})
	}

	now := time.Now().Format(time.RFC3339)
	customer.ID = generateID()
	customer.CustomerID = fmt.Sprintf("CU-%03d", customerCounter)
	customerCounter++
	customer.CreatedAt = now
	customer.UpdatedAt = now

	customers = append(customers, customer)
	return c.Status(fiber.StatusCreated).JSON(customer)
}

func updateCustomer(c *fiber.Ctx) error {
	id := c.Params("id")
	var payload Customer
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request body"})
	}

	for i := range customers {
		if customers[i].ID == id {
			payload.ID = id
			payload.CustomerID = customers[i].CustomerID
			payload.CreatedAt = customers[i].CreatedAt
			payload.UpdatedAt = time.Now().Format(time.RFC3339)
			customers[i] = payload
			return c.JSON(customers[i])
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "customer not found"})
}

func deleteCustomer(c *fiber.Ctx) error {
	id := c.Params("id")
	for i := range customers {
		if customers[i].ID == id {
			customers = append(customers[:i], customers[i+1:]...)
			return c.SendStatus(fiber.StatusNoContent)
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "customer not found"})
}

// Product handlers
func getProducts(c *fiber.Ctx) error {
	return c.JSON(products)
}

func getProduct(c *fiber.Ctx) error {
	id := c.Params("id")
	for _, product := range products {
		if product.ID == id {
			return c.JSON(product)
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "product not found"})
}

func createProduct(c *fiber.Ctx) error {
	var product Product
	if err := c.BodyParser(&product); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request body"})
	}

	now := time.Now().Format(time.RFC3339)
	product.ID = generateID()
	product.ProductID = fmt.Sprintf("PR-%03d", productCounter)
	productCounter++
	product.CreatedAt = now
	product.UpdatedAt = now

	products = append(products, product)
	return c.Status(fiber.StatusCreated).JSON(product)
}

func updateProduct(c *fiber.Ctx) error {
	id := c.Params("id")
	var payload Product
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request body"})
	}

	for i := range products {
		if products[i].ID == id {
			payload.ID = id
			payload.ProductID = products[i].ProductID
			payload.CreatedAt = products[i].CreatedAt
			payload.UpdatedAt = time.Now().Format(time.RFC3339)
			products[i] = payload
			return c.JSON(products[i])
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "product not found"})
}

func deleteProduct(c *fiber.Ctx) error {
	id := c.Params("id")
	for i := range products {
		if products[i].ID == id {
			products = append(products[:i], products[i+1:]...)
			return c.SendStatus(fiber.StatusNoContent)
		}
	}
	return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "product not found"})
}

// Dashboard stats handler
func getDashboardStats(c *fiber.Ctx) error {
	totalOrders := len(orders)
	totalRevenue := 0.0
	pendingOrders := 0

	statusCounts := make(map[string]int)
	for _, order := range orders {
		totalRevenue += order.TotalAmount
		if order.Status == "Pending" {
			pendingOrders++
		}
		statusCounts[order.Status]++
	}

	stats := fiber.Map{
		"totalOrders":     totalOrders,
		"totalRevenue":    totalRevenue,
		"activeCustomers": len(customers),
		"pendingOrders":   pendingOrders,
		"ordersByStatus":  statusCounts,
		"totalProducts":   len(products),
	}

	return c.JSON(stats)
}

// Helper functions
func generateID() string {
	return fmt.Sprintf("%d", time.Now().UnixNano())
}

func initSampleData() {
	now := time.Now().Format(time.RFC3339)

	// Sample customers
	customers = []Customer{
		{
			ID: "1", CustomerID: "CU-001", CustomerName: "Acme Corp", Email: "contact@acme.test",
			Phone: "+1-555-0101", Category: "Corporate", Company: "Acme Corporation",
			Status: "Active", City: "New York", Country: "USA", CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "2", CustomerID: "CU-002", CustomerName: "Globex Inc", Email: "info@globex.test",
			Phone: "+1-555-0102", Category: "Corporate", Company: "Globex Industries",
			Status: "Active", City: "Los Angeles", Country: "USA", CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "3", CustomerID: "CU-003", CustomerName: "John Smith", Email: "john.smith@email.test",
			Phone: "+1-555-0103", Category: "Personal", Status: "Active",
			City: "Chicago", Country: "USA", CreatedAt: now, UpdatedAt: now,
		},
	}
	customerCounter = 4

	// Sample products
	products = []Product{
		{
			ID: "1", ProductID: "PR-001", ProductName: "Laptop Dell XPS 15", Category: "Electronics",
			SKU: "LAPTOP-DELL-XPS15", Price: 1299.99, StockQty: 25, Status: "Active",
			Description: "High-performance laptop with 15.6-inch display", Supplier: "Dell",
			ReorderLevel: 5, CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "2", ProductID: "PR-002", ProductName: "Wireless Mouse", Category: "Electronics",
			SKU: "MOUSE-WIRELESS-001", Price: 29.99, StockQty: 150, Status: "Active",
			Description: "Ergonomic wireless mouse", Supplier: "Logitech",
			ReorderLevel: 20, CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "3", ProductID: "PR-003", ProductName: "Office Chair", Category: "Furniture",
			SKU: "CHAIR-OFFICE-001", Price: 249.99, StockQty: 40, Status: "Active",
			Description: "Ergonomic office chair with lumbar support", Supplier: "Herman Miller",
			ReorderLevel: 10, CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "4", ProductID: "PR-004", ProductName: "USB-C Cable", Category: "Electronics",
			SKU: "CABLE-USBC-001", Price: 12.99, StockQty: 200, Status: "Active",
			Description: "USB-C to USB-C cable 2m", Supplier: "Anker",
			ReorderLevel: 50, CreatedAt: now, UpdatedAt: now,
		},
	}
	productCounter = 5

	// Sample orders
	orders = []Order{
		{
			ID: "1", OrderID: "SO-001", CustomerName: "Acme Corp", OrderDate: "2025-12-01",
			TotalAmount: 1329.98, Status: "Pending", Notes: "Rush order",
			LineItems: []LineItem{
				{ProductID: "1", ProductName: "Laptop Dell XPS 15", Quantity: 1, Price: 1299.99, Total: 1299.99},
				{ProductID: "2", ProductName: "Wireless Mouse", Quantity: 1, Price: 29.99, Total: 29.99},
			},
			CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "2", OrderID: "SO-002", CustomerName: "Globex Inc", OrderDate: "2025-12-02",
			TotalAmount: 999.96, Status: "Processing", Notes: "",
			LineItems: []LineItem{
				{ProductID: "3", ProductName: "Office Chair", Quantity: 4, Price: 249.99, Total: 999.96},
			},
			CreatedAt: now, UpdatedAt: now,
		},
		{
			ID: "3", OrderID: "SO-003", CustomerName: "John Smith", OrderDate: "2025-12-05",
			TotalAmount: 1579.96, Status: "Shipped", Notes: "Deliver to home address",
			LineItems: []LineItem{
				{ProductID: "1", ProductName: "Laptop Dell XPS 15", Quantity: 1, Price: 1299.99, Total: 1299.99},
				{ProductID: "2", ProductName: "Wireless Mouse", Quantity: 2, Price: 29.99, Total: 59.98},
				{ProductID: "4", ProductName: "USB-C Cable", Quantity: 17, Price: 12.99, Total: 220.83},
			},
			CreatedAt: now, UpdatedAt: now,
		},
	}
	orderCounter = 4
}
