# TravelNest – Bus Location & Distance Tracker

TravelNest is a React application that allows users to:

- Sign up / Log in (with Firebase Authentication).  
- Manage driver and teacher authentication.  
- Search and calculate distance between cities using the **Haversine formula**.  
- View the **current location of a bus** (mock or live GPS) and calculate its distance from the user’s boarding point.  
- Responsive, modern UI built with **Tailwind CSS**.  
- SEO-friendly pages with **React Helmet**.  

---

##  Features

-  **Authentication**
  - User & Driver login/signup with Firebase.  
  - Role-based access (Drivers, Teachers, Students).  

-  **Bus Distance Calculation**
  - Choose a **source (boarding city)** and **destination**.  
  - App calculates distance between them using latitude/longitude.  
  - Live/Mock bus location support: check how far the bus is from your boarding city.  

-  **UI/UX**
  - Tailwind CSS styling for modern design.  
  - Background images with dark overlay for readability.  
  - Reusable React components for forms and dashboards.  

-  **Other modules**
  - Manage Appointments  
  - Search Bus Location  
  - Teacher Signup/Login  
  - Driver Authentication with localStorage  
  

---

##  Tech Stack

- **Frontend:** React + Vite  
- **Styling:** Tailwind CSS  
- **Icons:** Lucide React  
- **Routing:** React Router  
- **SEO:** React Helmet  
- **Backend / Auth:** Firebase Authentication  
- **Database:** Firebase Firestore  

---

##  Project Structure

src/
├── components/ # Reusable UI components (Header, Forms, etc.)
├── pages/ # Screens (Login, Signup, SearchBusLocation, etc.)
│ ├── DriverLogin.jsx
│ ├── TeacherSignup.jsx
│ ├── ManageAppointments.jsx
│ ├── SearchBusLocation.jsx
├── firebase.js # Firebase config
├── AuthContext.js # Authentication context provider
└── App.jsx # Main app entry