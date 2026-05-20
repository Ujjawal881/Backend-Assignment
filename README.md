# 📦 Source Asia Backend Assignment

## 🚀 Overview
This project implements a backend HTTP service as part of the Source Asia Backend Engineer assignment.

The system is divided into two main components:

- Part 1: Rate-limited API to control request flow per user
- Part 2: Product catalog API supporting media management

The application is built using Node.js and Express, with in-memory storage for simplicity.

---

## 🛠️ Tech Stack
- Node.js
- Express.js
- In-memory data structures (JavaScript objects and arrays)

---

## ▶️ Getting Started

### Installation
npm install

### Run the Server
npm run dev

The server will start at:
http://localhost:3000

---

## 📌 Part 1: Rate-Limited API

POST /request
- Accepts user requests with user_id and payload
- Enforces a limit of 5 requests per user per minute
- Returns HTTP 429 when the rate limit is exceeded

GET /stats
- Returns per-user statistics:
  - Number of accepted requests (current window)
  - Number of rejected requests

---

## 📌 Part 2: Product Catalog API

POST /products
- Creates a new product
- Requires:
  - name (non-empty)
  - sku (unique)
- Returns the created product

GET /products
- Returns a paginated list of products
- Supports query parameters:
  - limit
  - offset
- Optimized for performance:
  - Does not return full image_urls or video_urls
  - Returns:
    - id, name, sku
    - image_count, video_count

GET /products/:id
- Returns complete product details
- Includes full:
  - image_urls
  - video_urls

POST /products/:id/media
- Appends new media URLs to an existing product
- Does not overwrite existing media
- Requires at least one of:
  - image_urls
  - video_urls

---

## ⚙️ Design Decisions
- Sliding Window Rate Limiting
  - Provides more accurate request control compared to fixed windows
- In-Memory Storage
  - Chosen for simplicity and assignment constraints
- Separation of List and Detail APIs
  - Improves performance by avoiding unnecessary data transfer
- SKU Indexing
  - Enables fast O(1) lookup for uniqueness validation

---

## ⚠️ Limitations
- Data is not persistent (lost on server restart)
- Application runs as a single instance only
- No database or distributed rate limiting implemented

---

## 🚀 Potential Improvements
- Integrate PostgreSQL for persistent storage
- Use Redis for scalable rate limiting
- Store media via CDN
- Add caching for frequently accessed data

---

## 🤖 AI Usage
AI tools were used to assist in understanding requirements, structuring the implementation, and improving code clarity.

---

## ✅ Status
- Part 1: Completed
- Part 2: Completed
- All required endpoints implemented
- Ready for submission