# 🏫 School Management API

A production-ready Node.js backend application built using **Express.js** and **MySQL** to manage school data. This API allows users to add schools and retrieve a list of schools sorted by proximity based on geographical coordinates.

---

## 📌 Project Overview

This project provides RESTful APIs to:

* ➕ Add new schools with location details
* 📍 Fetch schools sorted by distance from a user’s location
* 🌍 Calculate real-world distance using the **Haversine formula**

---

## ⚙️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MySQL (Railway Cloud DB)
* **Deployment:** Render
* **Libraries:**

  * `mysql2` (connection pooling with async/await)
  * `dotenv` (environment variables)
  * `cors`

---

## 🌍 Live API

🔗 **Base URL:**
https://school-management-yadx.onrender.com

---

## 📡 API Endpoints

### ➕ Add School

* **Endpoint:** `POST /api/addSchool`

#### Request Body:

```json
{
  "name": "ABC School",
  "address": "Kolkata",
  "latitude": 22.5726,
  "longitude": 88.3639
}
```

#### Response:

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "ABC School",
    "address": "Kolkata",
    "latitude": 22.5726,
    "longitude": 88.3639
  }
}
```

---

### 📍 List Schools

* **Endpoint:**
  `GET /api/listSchools?latitude=22.57&longitude=88.36`

#### Response:

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "ABC School",
      "address": "Kolkata",
      "latitude": 22.5726,
      "longitude": 88.3639,
      "created_at": "2026-04-07T12:14:17.000Z",
      "distance": 0.49
    }
  ]
}
```

---

## 📐 Distance Calculation

Distance is calculated using the **Haversine formula**, which determines the shortest distance between two points on Earth using latitude and longitude.

---

## 📁 Project Structure

```
NodeJs-Assignment/
│── config/          # Database configuration
│── controllers/     # Business logic
│── routes/          # API routes
│── utils/           # Distance calculation
│── .env             # Environment variables (ignored in Git)
│── app.js           # Express app setup
│── server.js        # Entry point
│── init_db.sql      # Database schema
```

---

## 🚀 Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=school_management
DB_PORT=3306
```

---

### 4. Setup database

```sql
CREATE DATABASE school_management;

USE school_management;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### 5. Run server

```bash
npm start
```

---

## ☁️ Deployment

* **Backend:** Render
* **Database:** Railway MySQL

---

## 🧪 Testing

Postman collection included in repo:

```
School_Management_API.postman_collection.json
```

---

## ❌ Error Handling

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## 🚀 Future Improvements

* Authentication (JWT)
* Pagination for large datasets
* Caching for performance
* Docker support

---

## 👨‍💻 Author

**Diptanshu Vishwa**

🔗 LinkedIn: https://www.linkedin.com/in/diptanshu-vishwa-0548b0341/
🔗 GitHub: https://github.com/DiptanshuVishwa

---
