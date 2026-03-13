# 🏥 Health Care Management System – Frontend

A **React.js frontend application** for a Health Care Management System that allows **patients, doctors, and administrators** to manage appointments, medical records, and user authentication through a modern web interface.

This application communicates with the **Spring Boot Backend API** to provide a complete **full-stack healthcare solution**.

---

# 🚀 Tech Stack

* **React.js**
* **JavaScript (ES6+)**
* **HTML5**
* **CSS3**
* **Axios (API Communication)**
* **React Router**
* **JWT Authentication**
* **REST API Integration**

---

# 📌 Features

✔ User Registration
✔ User Login Authentication
✔ JWT Token Based Authorization
✔ Admin Dashboard
✔ Doctor Dashboard
✔ Patient Dashboard
✔ Book Doctor Appointment
✔ View Medical History
✔ Protected Routes
✔ Error Handling with ErrorBoundary

---

# 📁 Project Structure

```
src
│
├── api
│   └── api.js
│
├── components
│   ├── Navbar.js
│   ├── Sidebar.js
│   ├── ProtectedRoute.js
│   └── ErrorBoundary.js
│
├── pages
│   ├── admin
│   │   └── AdminDashboard.js
│   │
│   ├── auth
│   │   ├── Login.js
│   │   └── Register.js
│   │
│   ├── doctor
│   │   └── DoctorDashboard.js
│   │
│   └── patient
│       ├── PatientDashboard.js
│       ├── BookAppointment.js
│       └── MedicalHistory.js
│
├── App.js
├── index.js
└── index.css
```

---

# 🔗 Backend API

This frontend connects to the **Spring Boot backend**:

Backend Repository
https://github.com/Dhirendra140302/health_care_backend

---

# ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Dhirendra140302/health_care_frontend.git
```

---

### 2️⃣ Navigate to the project

```bash
cd health_care_frontend
```

---

### 3️⃣ Install dependencies

```bash
npm install
```

---

### 4️⃣ Run the application

```bash
npm start
```

Application will start on:

```
http://localhost:3000
```

---

# 🔐 Authentication Flow

1. User logs in via **Login page**
2. Backend returns **JWT Token**
3. Token stored in **localStorage**
4. Token attached to API requests using **Axios**
5. Protected routes restrict unauthorized access

---

# 🖥 Dashboards

### Admin Dashboard

* Manage system users
* Monitor system activity

### Doctor Dashboard

* View appointments
* Manage consultations

### Patient Dashboard

* Book appointments
* View medical history

---

# 🧪 Testing

The application can be tested using:

* Backend REST APIs
* Postman
* Browser Interface

---

# 👨‍💻 Author

**Dhirendra Yadav**

GitHub
https://github.com/Dhirendra140302


