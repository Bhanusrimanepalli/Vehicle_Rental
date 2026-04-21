# 🚗 Vehicle Rental Application

## 📌 Project Description

The **Vehicle Rental Application** is a React.js-based web platform that allows users to browse, filter, and book vehicles easily. Users can view vehicle details, request callbacks, chat via WhatsApp, and book vehicles by selecting preferred dates.

The application uses a **mock backend (JSON Server)** to simulate API requests and manage dynamic data such as vehicles and bookings.

---

## ✨ Features

### 🏠 Home Page
- Display all available vehicles
- Filter vehicles by Type and Category
- Responsive and clean UI

### 🚘 Vehicle Details Page
- View full vehicle information
- Navigate from featured vehicles

### 📞 Callback Feature
- Users can request a callback by entering their phone number
- Request is sent to the vehicle owner

### 💬 WhatsApp Integration
- Directly chat with vehicle owner via WhatsApp button

### 📅 Booking Feature
- Select booking date using calendar
- Send booking request to owner
- Show confirmation popup after booking

### 📊 Booking Dashboard
- View all booking records
- Shows booking status (confirmed / pending)

---

## ⚙️ Tech Stack

- React.js
- Tailwind CSS
- Axios
- React Router DOM
- JSON Server (Mock API)

---

## 📂 Project Setup

1️⃣ Clone the Repository
```bash
git clone https://github.com/Bhanusrimanepalli/Vehicle_Rental.git

2️⃣ Install Dependencies
npm install

3️⃣ Run JSON Server (Mock API)
npx json-server --watch data.json --port 3001

4️⃣ Run the Application
npm run dev

5️⃣ Open the url in Browser
