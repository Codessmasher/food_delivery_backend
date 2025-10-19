
---

# 🍔 Single Restaurant Food Delivery App – Backend API

This is a **Node.js + Express** backend API for a food delivery application built for a **single restaurant**. It includes user authentication, role-based access control (admin, user, delivery partner), menu management, and order processing.

---

## 🚀 Features

* User registration and login with JWT authentication
* Role-based authorization (`admin`, `user`, `deliveryPartner`)
* Menu management (CRUD operations for menu items)
* Order creation and tracking
* Admin dashboard access to users and orders
* Delivery partner interface to view and update assigned deliveries

---

## 📁 Project Structure

```
/controllers      # All business logic (auth, user, menu, order, delivery)
/db               # Database connection
/middleware       # Auth and role-based access control middleware
/routes           # API route definitions
/models           # Mongoose models (not shown here)
/utils            # Utility files
server.js         # Entry point
README.md         # Project documentation
```

---

## 🔐 User Roles

* **Admin** – Can manage users, menu items, and assign delivery partners
* **User** – Can browse menu, place orders, and view their own orders
* **Delivery Partner** – Can view assigned orders and update delivery status

---

## 📦 API Endpoints

### 🧪 Health Check

`GET /`
Returns basic API status.

---

### 👤 Auth & User Routes

| Method | Endpoint          | Description           | Access        |
| ------ | ----------------- | --------------------- | ------------- |
| POST   | `/users/register` | Register a new user   | Public        |
| POST   | `/users/login`    | Login and receive JWT | Public        |
| GET    | `/users/profile`  | Get own profile       | Authenticated |
| PUT    | `/users/profile`  | Update own profile    | Authenticated |
| GET    | `/users`          | Get all users         | Admin         |
| GET    | `/users/:id`      | Get user by ID        | Admin         |
| PATCH  | `/users/:id/role` | Update user role      | Admin         |
| DELETE | `/users/:id`      | Delete a user         | Admin         |

---

### 📋 Menu Routes

| Method | Endpoint    | Description            | Access |
| ------ | ----------- | ---------------------- | ------ |
| GET    | `/menu`     | Get all menu items     | Public |
| GET    | `/menu/:id` | Get menu item by ID    | Public |
| POST   | `/menu`     | Create a new menu item | Admin  |
| PUT    | `/menu/:id` | Update menu item       | Admin  |
| DELETE | `/menu/:id` | Delete menu item       | Admin  |

---

### 🛒 Order Routes

| Method | Endpoint             | Description                      | Access        |
| ------ | -------------------- | -------------------------------- | ------------- |
| POST   | `/orders`            | Place a new order                | User          |
| GET    | `/orders`            | Get all orders                   | Admin         |
| GET    | `/orders/my`         | Get logged-in user's orders      | User          |
| GET    | `/orders/:id`        | Get order by ID                  | Authenticated |
| PATCH  | `/orders/:id/assign` | Assign order to delivery partner | Admin         |

---

### 🚚 Delivery Partner Routes

| Method | Endpoint                      | Description            | Access           |
| ------ | ----------------------------- | ---------------------- | ---------------- |
| GET    | `/delivery/orders`            | Get assigned orders    | Delivery Partner |
| PATCH  | `/delivery/orders/:id/status` | Update delivery status | Delivery Partner |

---

## 🧰 Tech Stack

* **Backend**: Node.js, Express
* **Database**: MongoDB (with Mongoose)
* **Authentication**: JWT, bcrypt
* **Authorization**: Custom middleware
* **HTTP Client Testing**: Postman 

---

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/Codessmasher/food_delivery_backend.git
cd food_delivery_backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start the server
npm run dev
```

---

## ⚙️ Environment Variables

Create a `.env` file with the following keys:

```env
PORT=4000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

---

## 📬 Future Enhancements

* Payment integration (e.g., Stripe, Razorpay)
* Restaurant analytics dashboard
* Mobile app integration
* OTP-based login or 2FA
* Admin reports on sales, delivery time, etc.

---
 