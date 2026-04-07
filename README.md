# School Management API

A complete production-ready Node.js backend project for a School Management API system using Express.js and MySQL.

## Project Overview
This project provides a set of RESTful APIs to manage school data. It allows users to add schools with their geographical coordinates and fetch a list of all schools sorted by proximity to a given user location. It utilizes the Haversine formula to calculate the real-world distance between points on the earth.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Dependencies:** `mysql2` (with async/await & connection pooling), `cors`, `dotenv`

## API Endpoints

### 1. Add a School
- **URL:** `/api/addSchool`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "name": "ABC School",
    "address": "Kolkata",
    "latitude": 22.5726,
    "longitude": 88.3639
  }
  ```
- **Success Response:**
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

### 2. List Schools
- **URL:** `/api/listSchools?latitude=22.5&longitude=88.3`
- **Method:** `GET`
- **Success Response:** (Sorted by distance in km)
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
        "created_at": "2024-04-07T12:00:00.000Z",
        "distance": 10.45
      }
    ]
  }
  ```

## Sample Requests
A Postman collection is included in this repository (`School_Management_API.postman_collection.json`) for quick testing.

## Deployment Link
*Replace with actual deployment URL once deployed:* [https://your-app-name.onrender.com](https://your-app-name.onrender.com)
