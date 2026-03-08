# 🌉 IssueBridge — Civic Issue Reporting Platform

<div align="center">

**A community-driven platform where citizens can report, track, and engage with civic issues in their locality.**

Built with **React.js** • **PHP** • **MySQL**

</div>

---

## 📋 About

IssueBridge is a web-based platform that empowers citizens to report civic problems such as potholes, broken streetlights, pipeline leakages, sewage issues, and more. Reported issues appear in a community feed where other users can upvote, comment, and track the status of each complaint. An admin dashboard allows authorities to manage and update the status of reported issues.

### Key Features

- 🔐 **User Authentication** — Sign up, login, and session management
- 📝 **Report Issues** — Submit complaints with images, location (map picker), department, and description
- 📰 **Community Feed** — View all reported issues with upvote and comment functionality
- 🗺️ **Map Integration** — Select exact issue location using Leaflet + OpenStreetMap (free, no API key)
- 🖼️ **Image Carousel** — Upload multiple images with lightbox viewer
- 📊 **Admin Dashboard** — Manage complaints, update status, and delete invalid posts
- 🎨 **Premium Dark UI** — Modern design with glassmorphism, animations, and responsive layout

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js (Vite), React Router, Leaflet |
| **Backend** | PHP 8.x (REST API) |
| **Database** | MySQL |
| **Styling** | Vanilla CSS (custom design system) |
| **Maps** | Leaflet + OpenStreetMap + Nominatim (free) |

---

## 📁 Project Structure

```
IssueBridge/
├── issuebridge-frontend/           # React + Vite
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   │   ├── Navbar.jsx          # Navigation bar with user avatar
│   │   │   ├── ComplaintCard.jsx   # Issue card with status, upvote, comment
│   │   │   ├── ImageCarousel.jsx   # Image slider with lightbox
│   │   │   ├── CommentSection.jsx  # Expandable comment section
│   │   │   └── LocationPicker.jsx  # Map-based location selector
│   │   ├── pages/                  # Application pages
│   │   │   ├── Login.jsx           # Login page
│   │   │   ├── Signup.jsx          # Registration page
│   │   │   ├── Feed.jsx            # Main feed with all complaints
│   │   │   ├── Report.jsx          # Report new issue form
│   │   │   └── AdminDashboard.jsx  # Admin management panel
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Authentication state management
│   │   ├── services/
│   │   │   └── api.js              # Backend API service layer
│   │   ├── App.jsx                 # Router and app layout
│   │   └── index.css               # Global design system
│   └── package.json
│
└── issuebridge-backend/            # PHP REST API
    ├── config/
    │   └── database.php            # Database connection + auth helpers
    ├── api/
    │   ├── auth/
    │   │   ├── register.php        # User registration
    │   │   └── login.php           # User login
    │   ├── complaints/
    │   │   ├── create.php          # Submit new complaint
    │   │   ├── list.php            # Get all complaints (with filters)
    │   │   ├── delete.php          # Admin: delete complaint
    │   │   └── update_status.php   # Admin: update status
    │   ├── upvotes/
    │   │   └── toggle.php          # Toggle upvote on complaint
    │   └── comments/
    │       ├── create.php          # Add comment
    │       └── list.php            # Get comments
    ├── uploads/                    # Uploaded images (gitignored)
    ├── setup.sql                   # Database schema
    ├── setup_admin.php             # Admin account setup script
    └── router.php                  # PHP built-in server router
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [XAMPP](https://www.apachefriends.org/) (for PHP + MySQL) or PHP 8.x and MySQL installed separately

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/IssueBridge.git
cd IssueBridge
```

**2. Install frontend dependencies**
```bash
cd issuebridge-frontend
npm install
```

**3. Set up the database**

Start MySQL (via XAMPP or your MySQL service), then run:
```bash
mysql -u root < issuebridge-backend/setup.sql
```

**4. Create admin account**
```bash
php issuebridge-backend/setup_admin.php
```

**5. Configure database credentials** (if needed)

Edit `issuebridge-backend/config/database.php` and update the `$password` variable if your MySQL root has a password.

### Running the App

**Terminal 1 — PHP Backend:**
```bash
cd issuebridge-backend
php -S localhost:8000 router.php
```

**Terminal 2 — React Frontend:**
```bash
cd issuebridge-frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔑 Default Credentials

| Role | Email / Username | Password |
|------|-----------------|----------|
| **Admin** | `Admin123` | `12345678` |
| **User** | Register via Sign Up page | Your chosen password |

---

## 📸 Features Overview

### 🔒 Authentication
- Sign up with full name, email, age, address, and password
- Login redirects admins to dashboard and users to feed

### 📰 Community Feed
- View all reported civic issues
- Sort by **time** (newest first) or **department**
- Filter by specific department
- Upvote issues and add comments

### 📝 Report Page
- Auto-filled reporter name
- Department selection (Road, Sewage, Water, Electricity, etc.)
- Interactive map for precise location picking
- Multiple image upload with preview
- Toast notification on successful submission

### 🛡️ Admin Dashboard
- Overview stats (Total, Reported, Active, In Progress, Resolved)
- Filter by department
- Change complaint status
- Delete invalid complaints

---

## 🎨 Design Highlights

- **Dark Theme** — Deep navy backgrounds with teal and amber accents
- **Glassmorphism** — Frosted glass auth pages with animated shapes
- **Typography** — Inter font from Google Fonts
- **Animations** — Fade-in, slide-down, hover effects, and skeleton loading
- **Responsive** — Fully mobile-friendly design

---

## 🗄️ Database Schema

| Table | Description |
|-------|-------------|
| `users` | User accounts (name, email, password, admin flag) |
| `complaints` | Reported issues (department, location, description, status) |
| `complaint_images` | Images attached to complaints |
| `upvotes` | User upvotes on complaints (unique per user+complaint) |
| `comments` | User comments on complaints |

---

## 📄 License

This project is for educational purposes.

---

<div align="center">
  <b>Made with ❤️ for better civic engagement</b>
</div>
