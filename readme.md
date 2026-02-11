# 📍 Locify - Hyperlocal Search Platform

<div align="center">

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Django](https://img.shields.io/badge/Django-4.x-092E20?style=for-the-badge&logo=django&logoColor=white)
![GeoDjango](https://img.shields.io/badge/GeoDjango-Spatial-092E20?style=for-the-badge&logo=django&logoColor=white)
![PostGIS](https://img.shields.io/badge/PostGIS-Spatial_DB-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-Maps-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Bridging the digital divide between local businesses and consumers through real-time, location-aware discovery.**

[Project Overview](#-project-overview) • [Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [API Documentation](#-api-documentation) • [Future Scope](#-future-scope)

</div>

---

## 📖 Project Overview

**Locify** is a full-stack, location-aware web application designed to empower small and medium-sized businesses (SMBs) in Tier 2 and Tier 3 cities. It enables local retailers to list their products and services online, making them discoverable to nearby consumers in real-time.

By leveraging **Geolocation** and **Spatial Database** technologies, Locify allows users to search for *what* they need, *where* they need it—instantly connecting them with the nearest available vendors.

### 🎯 Core Objectives
*   **Empower SMBs**: Provide a lightweight digital storefront for offline retailers.
*   **Hyperlocal Discovery**: Enable consumers to find products/services in their immediate vicinity.
*   **Digital Transformation**: reducing the complexity and cost of traditional e-commerce for local vendors.

---

## ✨ Features

### 🛍️ For Shopkeepers (Vendors)
*   **Shop Conversion**: Seamlessly convert a user account into a comprehensive shop profile.
*   **Profile Management**: Manage shop details, address, and pinpoint accurate geolocation on the map.
*   **Inventory Management**:
    *   Add, update, and delete products.
    *   Upload multiple product images.
    *   Manage pricing, descriptions, and stock levels.
*   **Dashboard**: Monitor shop visibility and manage product listings effectively.

### 🔍 For Consumers (End Users)
*   **Geolocation-Based Search**: Auto-detects user location to return the *nearest* relevant results.
*   **Advanced Filtering**: Search by keywords, categories, and proximity.
*   **Interactive Maps**: View shop locations and product availability on an interactive map interface (powered by Leaflet & OpenStreetMap).
*   **Shop Details**: View detailed shop profiles, product galleries, and reviews.
*   **Responsive Design**: A seamless browsing experience across mobile, tablet, and desktop devices.

---

## 🛠️ Tech Stack

### Frontend
*   **Framework**: React.js
*   **Styling**: Tailwind CSS
*   **Routing**: React Router
*   **Maps**: Leaflet.js + OpenStreetMap API

### Backend
*   **Framework**: Django (Python)
*   **API**: Django REST Framework (DRF)
*   **Spatial Logic**: GeoDjango
*   **Database**: PostgreSQL with **PostGIS** extension (for geospatial querying)

### Tools & Infrastructure
*   **Version Control**: Git
*   **API Testing**: Postman
*   **IDE**: VS Code

---

## 🚀 Installation & Setup

### Prerequisites
*   Node.js & npm/yarn
*   Python 3.8+
*   PostgreSQL with PostGIS extension installed and enabled.
*   GDAL/GEOS libraries (required for GeoDjango).

### Backend Setup (Django)

1.  **Clone the repository**
    ```bash
    git clone https://github.com/maulik-0207/Locify.git
    cd Locify/backend
    ```

2.  **Create Virtual Environment**
    ```bash
    python -m venv venv
    # Windows:
    venv\Scripts\activate
    # Mac/Linux:
    source venv/bin/activate
    ```

3.  **Install Dependencies**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Configure Environment Variables**
    Create a `.env` file in the `backend/` directory:
    ```env
    SECRET_KEY=your_django_secret_key
    DEBUG=True
    DB_NAME=locify_db
    DB_USER=your_db_user
    DB_PASSWORD=your_db_password
    DB_HOST=localhost
    DB_PORT=5432
    ```

5.  **Run Migrations**
    ```bash
    python manage.py makemigrations
    python manage.py migrate
    ```

6.  **Start Backend Server**
    ```bash
    python manage.py runserver
    ```

### Frontend Setup (React)

1.  **Navigate to Frontend Directory**
    ```bash
    cd ../frontend
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start Frontend Server**
    ```bash
    npm start
    # or
    yarn start
    ```
    Access the application at `http://localhost:3000`.

---

## 📡 API Architecture

Locify uses a RESTful API architecture built with **Django REST Framework (DRF)**.

*   **Auth**: Token-based authentication (JWT/Session).
*   **Shops**: Endpoints for creating, updating, and retrieving shop text and spatial data.
*   **Products**: CRUD operations for inventory management.
*   **Search**: Spatial query endpoints accepting `lat`, `long`, and `radius` parameters.

---

## 🔮 Future Scope

*   **In-App Payments**: Integration with payment gateways for direct orders.
*   **Delivery Integration**: Connecting with local logistics providers.
*   **AI Recommendations**: Personalized product suggestions based on search history.
*   **Vendor Analytics**: Insights into views, clicks, and popular products.

---