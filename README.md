# E-Commerce Admin Dashboard

A MERN stack-based admin dashboard designed to manage e-commerce operations with secure authentication and Role-Based Access Control (RBAC).

## Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, React Router, Axios, React Hook Form
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcrypt, Email OTP
- **Image Upload:** Cloudinary, Multer
- **Real-time Communication:** Socket.IO

## Features

### 1. Admin Authentication
- Secure admin login using email and password.
- Email OTP verification as an additional authentication step.
- JWT-based authentication to maintain authenticated sessions.
- Protected routes to prevent unauthorized dashboard access.

### 2. Role-Based Access Control (RBAC)
- Create, update, and manage admin roles.
- Assign specific permissions to each role.
- Control access to dashboard sections and individual actions based on assigned permissions.
- Backend middleware to verify permissions before allowing protected API operations.
- Different admin roles can have different levels of access.

### 3. Product Management
- View the list of products.
- Add new products with details such as name, category, price, stock, and description.
- Update existing product information.
- Delete products.
- Upload product images directly to Cloudinary.
- Manage product availability and status.

### 4. Category Management
- View all product categories.
- Create new categories with images and descriptions.
- Update existing category information.
- Delete categories.
- Activate or deactivate categories.
- Manage category sorting order.

### 5. User Management
- View registered users.
- Access individual user information.
- Update user details.
- Manage user records through the admin dashboard.

### 6. Order Management
- View customer orders and their details.
- View ordered products, quantities, and total amounts.
- Track payment methods and payment statuses.
- Update order statuses throughout the order process.

### 7. Real-time Communication
- Socket.IO integration for real-time communication between the frontend and backend.
- Authenticated socket connections for admin users.

