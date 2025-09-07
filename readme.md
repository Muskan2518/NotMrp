# Business Management System API

A RESTful API for managing business operations, including user authentication, product inventory, contacts, transactions, and reports.  

The system is built with **Node.js**, **Express**, and **MongoDB**.  

---

## Getting Started

### Prerequisites
- **Node.js** (JavaScript runtime environment)  
- **MongoDB** (NoSQL database)  
- An `.env` file in the project root containing the following variable:  
  ```bash
  MONGODB_URI=<your_mongodb_connection_string>
  ```

> **Note:** There is no need to manually generate a JWT secret. The application automatically generates the required private and public keys for JWT when `app.js` is initialized.

---

## Authentication

All protected endpoints require a **JSON Web Token (JWT)**.  
The token must be included in the `Authorization` header.  

**Header Format:**
```
Authorization: Bearer <your_jwt_token>
```

---

## API Endpoints

All endpoints are prefixed with `/api`.

---

### 1. Authentication Endpoints

#### Register a new user
- **POST** `/api/register`  
- **Request Body:**
```json
{
  "username": "john_doe",
  "email": "john.doe@example.com",
  "password": "strong_password123"
}
```

#### Login a user
- **POST** `/api/login`  
- **Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "strong_password123"
}
```

#### Logout a user
- **POST** `/api/logout`  
- **Request Body:** None  

---

### 2. Products Endpoints

#### Get all products
- **GET** `/api/products`  

#### Create a new product
- **POST** `/api/products`  
- **Request Body:**
```json
{
  "name": "Wireless Mouse",
  "description": "A comfortable and responsive wireless mouse.",
  "price": 25.50,
  "stock": 150,
  "category": "Electronics"
}
```

#### Get a product by ID
- **GET** `/api/products/:id`  

#### Update a product
- **PUT** `/api/products/:id`  
- **Request Body (Partial update example):**
```json
{
  "price": 27.00,
  "stock": 120
}
```

#### Delete a product
- **DELETE** `/api/products/:id`  

---

### 3. Contacts Endpoints

#### Get all contacts
- **GET** `/api/contacts`  

#### Create a new contact
- **POST** `/api/contacts`  
- **Request Body:**
```json
{
  "name": "Jane Doe",
  "phone": "555-123-4567",
  "email": "jane.doe@example.com",
  "address": "123 Main St, Anytown",
  "type": "customer"
}
```

#### Get a contact by ID
- **GET** `/api/contacts/:id`  

#### Update a contact
- **PUT** `/api/contacts/:id`  
- **Request Body (Partial update example):**
```json
{
  "phone": "555-987-6543"
}
```

#### Delete a contact
- **DELETE** `/api/contacts/:id`  

---

### 4. Transactions Endpoints

#### Get all transactions
- **GET** `/api/transactions`  
- **Query Parameters (optional):**  
  - `type=sale|purchase`  
  - `startDate=YYYY-MM-DD`  
  - `endDate=YYYY-MM-DD`  

#### Record a new transaction
- **POST** `/api/transactions`  

**Request Body (Sale example):**
```json
{
  "type": "sale",
  "products": [
    { "productId": "id1", "quantity": 2, "price": 25.50 }
  ],
  "customerId": "customer_id_here"
}
```

**Request Body (Purchase example):**
```json
{
  "type": "purchase",
  "products": [
    { "productId": "id2", "quantity": 50, "price": 10.00 }
  ],
  "vendorId": "vendor_id_here"
}
```

---

### 5. Reports Endpoints

#### Inventory report
- **GET** `/api/reports/inventory`  
- **Description:** Provides a summary of current product inventory.  

#### Transactions report
- **GET** `/api/reports/transactions`  
- **Query Parameters:**  
  - `startDate=YYYY-MM-DD`  
  - `endDate=YYYY-MM-DD`  
