# 🚗 Car Rental Website

A full-stack **MERN** web app for renting and listing cars.  
Users can explore, book, and pay for cars, while owners can add and manage their vehicles.

---

## ⚙️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion  
- **Backend:** Node.js, Express.js, MongoDB  
- **Image Upload:** ImageKit  
- **Authentication:** JWT  

---

## ✨ Features
- 🔐 User & Owner authentication  
- 🚘 List, edit, and delete cars  
- 📅 Book cars and manage bookings  
- 💾 Image upload via ImageKit  
- 📊 Owner dashboard and car availability  
- 💰 Real-time pricing & booking status  

---

## 🗂️ Project Structure
```
car-rental/
├── backend/        # Node.js + Express + MongoDB
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── config/
│   └── server.js
└── frontend/       # React + Vite + Tailwind
    ├── src/
    ├── components/
    ├── pages/
    └── context/
```

---

## 🚀 Installation & Setup

### 1️⃣ Clone this repo
```bash
git clone https://github.com/amanpratapsingh161/Car-Rent
cd car-rental
```

### 2️⃣ Setup Backend
```bash
cd backend
npm install
```
Create `.env` file:
```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_url_endpoint
PORT=3000
```
Run the server:
```bash
npm start
```

### 3️⃣ Setup Frontend
```bash
cd ../frontend
npm install
```
Create `.env` file:
```
VITE_BACKEND_URL=http://localhost:3000
```
Run frontend:
```bash
npm run dev
```

---

## 📦 Dependencies
**Frontend:**  
`react`, `react-router-dom`, `tailwindcss`, `framer-motion`  

**Backend:**  
`express`, `mongoose`, `dotenv`, `jsonwebtoken`, `cors`, `imagekit`  

---

## 🧠 Author
Developed by **Aman** ✨  
If you like this project, give it a ⭐ on GitHub!

---


