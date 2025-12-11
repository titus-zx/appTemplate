# SmartApp - Modern Full-Stack Application

A complete business management application built with **React + TypeScript** frontend and **Go Fiber** backend.

![Tech Stack](https://img.shields.io/badge/React-18.3-blue)
![Tech Stack](https://img.shields.io/badge/TypeScript-5.6-blue)
![Tech Stack](https://img.shields.io/badge/Go-1.23-00ADD8)
![Tech Stack](https://img.shields.io/badge/Fiber-v2-00ACD7)

## 🎯 Overview

SmartApp is a modern, full-stack business management system featuring:
- **Dashboard** with real-time KPIs and analytics
- **Sales Order Management** with line items
- **Customer Management** with comprehensive profiles
- **Product Catalog** with inventory tracking
- **RESTful API** backend
- **Responsive UI** with theme support

## 🚀 Quick Start

### Prerequisites
- **Go** 1.23+
- **Node.js** 18+
- **npm** or **yarn**

### 1. Start the Backend

```bash
cd backend
go mod download
go run main.go
```

Backend runs at `http://localhost:8080`

### Frontend
```zsh
cd ~/Code/appTemplate/frontend
npm install
npm run dev
```
Frontend dev server at `http://localhost:5173` (proxy to `/api`).

## Notes
- Sample endpoint: `GET /api/v1/orders`
- Additional: `GET/POST/PUT/DELETE /api/v1/customers`, `/api/v1/products`
- CORS allows `localhost:5173`
- Add CRUD handlers and React pages incrementally.

### Go Version
Uses Go `1.25.0`. Ensure your local Go version matches.
