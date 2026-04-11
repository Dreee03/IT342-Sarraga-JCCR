# Car Rental Marketplace API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All endpoints that require authentication use `userId` as a query parameter. This represents the authenticated user's ID.
In production, this would be extracted from JWT claims.

---

## 1. LISTINGS ENDPOINTS

### 1.1 Get All Listings
**GET** `/listings`
- **Description:** Retrieve all car listings
- **Authentication:** Not required
- **Response:** `200 OK` - Array of ListingResponse objects

Example:
```bash
curl http://localhost:8080/api/listings
```

### 1.2 Get Listing by ID
**GET** `/listings/{id}`
- **Description:** Get a specific listing by ID
- **Parameters:**
  - `id` (path) - Listing ID
- **Response:** `200 OK` - ListingResponse object
- **Error:** `404 Not Found` - Listing not found

Example:
```bash
curl http://localhost:8080/api/listings/1
```

### 1.3 Get Listings by Owner
**GET** `/listings/owner/{ownerId}`
- **Description:** Get all listings created by a specific car owner
- **Parameters:**
  - `ownerId` (path) - Car owner's user ID
- **Response:** `200 OK` - Array of ListingResponse objects
- **Error:** `404 Not Found` - Owner not found

Example:
```bash
curl http://localhost:8080/api/listings/owner/5
```

### 1.4 Create New Listing
**POST** `/listings`
- **Description:** Create a new car listing (CAR_OWNER and ADMIN only)
- **Parameters:**
  - `userId` (query) - ID of the authenticated user creating the listing (must be CAR_OWNER or ADMIN)
- **Request Body:** ListingRequest
  ```json
  {
    "brand": "Toyota",
    "model": "Fortuner",
    "type": "SUV",
    "transmission": "Automatic",
    "fuel": "Diesel",
    "seats": 7,
    "pricePerDay": 3000,
    "location": "Manila",
    "image": "https://example.com/image.jpg",
    "available": true,
    "rating": 5.0
  }
  ```
- **Response:** `201 Created` - ListingResponse object
- **Error:** `400 Bad Request` - Invalid data or insufficient permissions

Example:
```bash
curl -X POST http://localhost:8080/api/listings?userId=5 \
  -H "Content-Type: application/json" \
  -d '{
    "brand": "Toyota",
    "model": "Fortuner",
    "type": "SUV",
    "transmission": "Automatic",
    "fuel": "Diesel",
    "seats": 7,
    "pricePerDay": 3000,
    "location": "Manila",
    "image": "https://example.com/image.jpg"
  }'
```

### 1.5 Update Listing
**PUT** `/listings/{id}`
- **Description:** Update a listing (Car owners can update their own, admins can update any)
- **Parameters:**
  - `id` (path) - Listing ID
  - `userId` (query) - ID of the authenticated user (must own the listing or be admin)
- **Request Body:** ListingRequest
- **Response:** `200 OK` - Updated ListingResponse object
- **Error:** 
  - `403 Forbidden` - User doesn't own the listing and is not admin
  - `404 Not Found` - Listing not found
  - `400 Bad Request` - Invalid data

Example:
```bash
curl -X PUT http://localhost:8080/api/listings/1?userId=5 \
  -H "Content-Type: application/json" \
  -d '{
    "brand": "Toyota",
    "model": "Fortuner",
    "type": "SUV",
    "transmission": "Automatic",
    "fuel": "Diesel",
    "seats": 7,
    "pricePerDay": 3500,
    "location": "Manila",
    "image": "https://example.com/image.jpg"
  }'
```

### 1.6 Delete Listing
**DELETE** `/listings/{id}`
- **Description:** Delete a listing (Car owners can delete their own, admins can delete any)
- **Parameters:**
  - `id` (path) - Listing ID
  - `userId` (query) - ID of the authenticated user (must own the listing or be admin)
- **Response:** `204 No Content`
- **Error:**
  - `403 Forbidden` - User doesn't own the listing and is not admin
  - `404 Not Found` - Listing not found

Example:
```bash
curl -X DELETE http://localhost:8080/api/listings/1?userId=5
```

### 1.7 Search Listings
**GET** `/listings/search`
- **Description:** Search listings by brand or model
- **Parameters:**
  - `q` (query) - Search query (brand or model name)
- **Response:** `200 OK` - Array of matching ListingResponse objects

Example:
```bash
curl http://localhost:8080/api/listings/search?q=Toyota
```

### 1.8 Get Listings by Type
**GET** `/listings/type/{type}`
- **Description:** Get listings by car type
- **Parameters:**
  - `type` (path) - Car type (e.g., SUV, Sedan, Van)
- **Response:** `200 OK` - Array of ListingResponse objects

Example:
```bash
curl http://localhost:8080/api/listings/type/SUV
```

### 1.9 Get Available Listings
**GET** `/listings/available`
- **Description:** Get only available listings for booking
- **Response:** `200 OK` - Array of available ListingResponse objects

Example:
```bash
curl http://localhost:8080/api/listings/available
```

---

## 2. BOOKING REQUESTS ENDPOINTS

### 2.1 Create Booking Request
**POST** `/bookings`
- **Description:** Create a booking request for a car (CUSTOMER only)
- **Parameters:**
  - `listingId` (query) - ID of the car listing to book
  - `userId` (query) - ID of the authenticated customer
- **Response:** `201 Created` - BookingRequestResponse object
- **Error:** 
  - `400 Bad Request` - Invalid user role or listing not available
  - `404 Not Found` - Listing or user not found

Example:
```bash
curl -X POST http://localhost:8080/api/bookings?listingId=1&userId=3
```

### 2.2 Get Booking Request by ID
**GET** `/bookings/{id}`
- **Description:** Get details of a specific booking request
- **Parameters:**
  - `id` (path) - Booking request ID
- **Response:** `200 OK` - BookingRequestResponse object
- **Error:** `404 Not Found` - Booking request not found

Example:
```bash
curl http://localhost:8080/api/bookings/10
```

### 2.3 Get Customer's Booking Requests
**GET** `/bookings/customer/{customerId}`
- **Description:** Get all booking requests made by a customer
- **Parameters:**
  - `customerId` (path) - Customer's user ID
- **Response:** `200 OK` - Array of BookingRequestResponse objects
- **Error:** `404 Not Found` - Customer not found

Example:
```bash
curl http://localhost:8080/api/bookings/customer/3
```

### 2.4 Get Car Owner's Booking Requests
**GET** `/bookings/owner/{ownerId}`
- **Description:** Get all booking requests for a car owner's listings (CAR_OWNER and ADMIN only)
- **Parameters:**
  - `ownerId` (path) - Car owner's user ID
- **Response:** `200 OK` - Array of BookingRequestResponse objects
- **Error:** `403 Forbidden` - User is not a car owner or admin

Example:
```bash
curl http://localhost:8080/api/bookings/owner/5
```

### 2.5 Get Pending Booking Requests for Owner
**GET** `/bookings/owner/{ownerId}/pending`
- **Description:** Get pending (not yet approved/disapproved) booking requests for a car owner
- **Parameters:**
  - `ownerId` (path) - Car owner's user ID
- **Response:** `200 OK` - Array of pending BookingRequestResponse objects
- **Error:** `403 Forbidden` - User is not a car owner or admin

Example:
```bash
curl http://localhost:8080/api/bookings/owner/5/pending
```

### 2.6 Approve Booking Request
**PUT** `/bookings/{id}/approve`
- **Description:** Approve a booking request (must be the car owner or admin)
- **Parameters:**
  - `id` (path) - Booking request ID
  - `userId` (query) - ID of the authenticated car owner/admin
- **Response:** `200 OK` - Updated BookingRequestResponse with status APPROVED
- **Error:**
  - `403 Forbidden` - User doesn't own the listing or is not admin
  - `400 Bad Request` - Invalid booking request
  - `404 Not Found` - Booking request not found

Example:
```bash
curl -X PUT http://localhost:8080/api/bookings/10/approve?userId=5
```

### 2.7 Disapprove Booking Request
**PUT** `/bookings/{id}/disapprove`
- **Description:** Disapprove a booking request (must be the car owner or admin)
- **Parameters:**
  - `id` (path) - Booking request ID
  - `userId` (query) - ID of the authenticated car owner/admin
- **Response:** `200 OK` - Updated BookingRequestResponse with status DISAPPROVED
- **Error:**
  - `403 Forbidden` - User doesn't own the listing or is not admin
  - `400 Bad Request` - Invalid booking request
  - `404 Not Found` - Booking request not found

Example:
```bash
curl -X PUT http://localhost:8080/api/bookings/10/disapprove?userId=5
```

### 2.8 Get Booking Requests by Status
**GET** `/bookings/status/{status}`
- **Description:** Get booking requests by status
- **Parameters:**
  - `status` (path) - Booking status: PENDING, APPROVED, or DISAPPROVED
- **Response:** `200 OK` - Array of BookingRequestResponse objects matching the status
- **Error:** `400 Bad Request` - Invalid status

Example:
```bash
curl http://localhost:8080/api/bookings/status/PENDING
```

### 2.9 Get All Booking Requests (ADMIN only)
**GET** `/bookings`
- **Description:** Get all booking requests in the system (ADMIN only)
- **Parameters:**
  - `userId` (query) - ID of the authenticated admin user
- **Response:** `200 OK` - Array of all BookingRequestResponse objects
- **Error:** `403 Forbidden` - User is not an admin

Example:
```bash
curl http://localhost:8080/api/bookings?userId=2
```

---

## Response Objects

### ListingResponse
```json
{
  "id": 1,
  "brand": "Toyota",
  "model": "Fortuner",
  "type": "SUV",
  "transmission": "Automatic",
  "fuel": "Diesel",
  "seats": 7,
  "pricePerDay": 3000,
  "location": "Manila",
  "image": "https://example.com/image.jpg",
  "available": true,
  "rating": 5.0,
  "ownerName": "John Doe",
  "ownerId": 5,
  "createdAt": "2026-04-11T12:45:00",
  "updatedAt": "2026-04-11T12:45:00"
}
```

### BookingRequestResponse
```json
{
  "id": 10,
  "listing": {
    "id": 1,
    "brand": "Toyota",
    "model": "Fortuner",
    "type": "SUV",
    "transmission": "Automatic",
    "fuel": "Diesel",
    "seats": 7,
    "pricePerDay": 3000,
    "location": "Manila",
    "image": "https://example.com/image.jpg",
    "available": true,
    "rating": 5.0,
    "ownerName": "John Doe",
    "ownerId": 5,
    "createdAt": "2026-04-11T12:45:00",
    "updatedAt": "2026-04-11T12:45:00"
  },
  "customerId": 3,
  "customerName": "Jane Smith",
  "status": "PENDING",
  "createdAt": "2026-04-11T12:50:00",
  "updatedAt": "2026-04-11T12:50:00"
}
```

---

## HTTP Status Codes

- **200 OK** - Successful GET or PUT request
- **201 Created** - Successful POST request
- **204 No Content** - Successful DELETE request
- **400 Bad Request** - Invalid request data or insufficient permissions
- **403 Forbidden** - User lacks authorization for the operation
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server error

---

## Role-Based Access Control Summary

### CUSTOMER Role
- ✅ Browse all listings
- ✅ Search and filter listings
- ✅ Create booking requests
- ✅ View own booking requests
- ❌ Cannot create, edit, or delete listings
- ❌ Cannot approve/disapprove booking requests

### CAR_OWNER Role
- ✅ Browse all listings
- ✅ Create new listings
- ✅ Edit own listings
- ✅ Delete own listings
- ✅ View booking requests for own listings
- ✅ Approve/disapprove booking requests
- ❌ Cannot edit or delete other owners' listings
- ❌ Cannot create booking requests

### ADMIN Role
- ✅ Browse all listings
- ✅ Create new listings
- ✅ Edit any listings
- ✅ Delete any listings
- ✅ View all booking requests
- ✅ Approve/disapprove any booking requests
- ✅ View all system data

---

## Integration with Frontend

The frontend should call these API endpoints from `MarketplaceDashboard.js`:

```javascript
// Get all listings
const response = await fetch('http://localhost:8080/api/listings');
const listings = await response.json();

// Create listing (car owner)
const response = await fetch(`http://localhost:8080/api/listings?userId=${userId}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(listingData)
});

// Create booking (customer)
const response = await fetch(`http://localhost:8080/api/bookings?listingId=${carId}&userId=${userId}`, {
  method: 'POST'
});

// Get owner's booking requests
const response = await fetch(`http://localhost:8080/api/bookings/owner/${userId}`);

// Approve booking
const response = await fetch(`http://localhost:8080/api/bookings/${bookingId}/approve?userId=${userId}`, {
  method: 'PUT'
});

// Disapprove booking
const response = await fetch(`http://localhost:8080/api/bookings/${bookingId}/disapprove?userId=${userId}`, {
  method: 'PUT'
});
```
