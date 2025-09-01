# Customer Management App

This is a full-stack web application for managing customers and their associated addresses. It is built with a modern JavaScript tech stack and follows best practices for UI/UX and backend design.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Backend Setup (Server)](#backend-setup-server)
- [Frontend Setup (Client)](#frontend-setup-client)
- [Database Design](#database-design)
- [Frontend Components](#frontend-components)
- [Key Features](#key-features)
- [Usage](#usage)
- [License](#license)

---

## Project Overview

This project provides a customer management system where users can create, view, update, and delete customers and their multiple addresses. The frontend is built with React and React Router, and the backend is an Express.js API with an SQLite database.

---

## Tech Stack

- **Database:** SQLite (lightweight, file-based)
- **Backend:** Node.js, Express.js, SQLite, CORS
- **Frontend:** React.js, React Router, Axios, Tailwind CSS

---

## Folder Structure

```
customer-management-app/
├── client/ # React frontend application
├── server/ # Node.js backend API and database
```

---

## Backend Setup (Server)

1. Navigate to the `server` folder:
   `cd server`

2. Initialize Node.js project and install dependencies:
   `npm install`

3. .env :

   ```
   Ex: PORT = 3000
   ```

4. Start the backend development server:
   `npm run dev`

### Backend API Endpoints

All routes are prefixed with `/api`.

#### Customer Routes

- `POST /api/customers` - Create a customer
- `GET /api/customers` - List all customers (supports search, filter, pagination)
- `GET /api/customers/:id` - Get customer details
- `PUT /api/customers/:id` - Update a customer
- `DELETE /api/customers/:id` - Delete a customer

#### Address Routes

- `POST /api/customers/:id/addresses` - Add a new address for a customer
- `GET /api/customers/:id/addresses` - List all addresses for a customer
- `PUT /api/addresses/:addressId` - Update a specific address
- `DELETE /api/addresses/:addressId` - Delete a specific address

---

## Frontend Setup (Client)

1. Navigate to the `client` folder:
   `cd client`

2. Install dependencies:
   `npm install`

3. .env :

   ```
   Ex: VITE_API_URL = http://localhost:3000/api
   ```

4. Start the frontend development server:
   `npm run dev`

---

## Database Design

### Customers Table Schema

| Column       | Type    | Constraints               | Description             |
| ------------ | ------- | ------------------------- | ----------------------- |
| id           | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique identifier       |
| first_name   | TEXT    | NOT NULL                  | Customer's first name   |
| last_name    | TEXT    | NOT NULL                  | Customer's last name    |
| phone_number | TEXT    | NOT NULL, UNIQUE          | Customer's phone number |

### Addresses Table Schema

| Column          | Type    | Constraints               | Description            |
| --------------- | ------- | ------------------------- | ---------------------- |
| id              | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique identifier      |
| customer_id     | INTEGER | FOREIGN KEY (customers)   | Links to the customer  |
| address_details | TEXT    | NOT NULL                  | Street, building, etc. |
| city            | TEXT    | NOT NULL                  | City name              |
| state           | TEXT    | NOT NULL                  | State name             |
| pin_code        | TEXT    | NOT NULL                  | Postal/ZIP code        |

---

## Frontend Components

- **App.js:** Defines routes using React Router.
- **CustomerList.js:** Displays customers with search, filters, and pagination.
- **CustomerForm.js:** Form for adding/editing customer details.
- **CustomerDetailPage.js:** Shows detailed customer info and addresses.
- **AddressList.js:** Lists addresses for a customer.
- **AddressForm.js:** Form for adding/editing addresses.

---

## Key Features

- **Client-side validation** on forms for immediate feedback.
- **Server-side validation** ensures data integrity and security.
- **Search and filtering:** Filter customers by name, phone, city, etc.
- **Pagination:** Efficient data loading with page navigation.
- **Responsive design:** Fully functional UI on desktop and mobile devices.
- **Swiss-inspired clean, minimal aesthetic:** Clear typography, balanced spacing, premium palette.
- **CRUD operations:** Create, read, update, delete customers and addresses.
- **Dynamic routing with React Router:** Nested routes for a smooth user experience.

---

## Usage

- Start backend server on port 5000.
- Start frontend React app on port 3000.
- Use the browser to navigate through the app:
- View all customers, search and paginate through them.
- Click a customer to view details and manage addresses.
- Add, edit, or delete customers and addresses using forms.
- The frontend communicates with backend APIs to store and fetch data dynamically.

---

## License

This project is open-source.
