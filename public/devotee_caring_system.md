# 🕉️ Devotee Caring System

A comprehensive spiritual progress tracking and management system designed for ISKCON devotees to monitor their daily, weekly, and monthly spiritual activities. This full-stack web application enables devotees to track their chanting rounds, attendance, reading habits, and other spiritual practices while providing administrators with powerful analytics and management tools.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![Django](https://img.shields.io/badge/django-4.1+-green.svg)
![React](https://img.shields.io/badge/react-19.2-blue.svg)
![TypeScript](https://img.shields.io/badge/typescript-ready-blue.svg)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Features in Detail](#features-in-detail)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

The **Devotee Caring System** is a spiritual progress tracking platform that helps ISKCON devotees maintain consistent spiritual practices. The system allows devotees to:

- Track daily spiritual activities (hearing, reading, chanting)
- Monitor weekly progress and attendance
- Maintain monthly spiritual reports
- Access Bhagavad-gītā shlokas
- Generate QR codes for quick daily entry
- View comprehensive spiritual growth statistics

Administrators can manage all devotees, view detailed analytics, filter activities, and generate comprehensive reports.

---

## ✨ Key Features

### For Devotees (Regular Users)

1. **Daily Activity Tracking**
   - Record daily hearing, reading, and chanting rounds
   - Track sport session attendance
   - Day-specific fields (Thursday chanting, Sunday programs, etc.)
   - Quick entry via QR code scanning

2. **Weekly Progress View**
   - Visual week calendar with all activities
   - Edit activities for any day in the current week
   - Week-wise chanting round summary
   - Color-coded activity indicators

3. **Monthly Activities**
   - Track monthly spiritual milestones
   - Counselor meeting records
   - Morning program attendance
   - Book completion tracking
   - Book discussion attendance

4. **Activity Filtering**
   - Filter by date range
   - Filter by week, month, or year
   - Month-wise and week-wise navigation
   - Comprehensive activity history

5. **Spiritual Growth Dashboard**
   - Total chanting rounds (Hare Krishna Mahamantra Count)
   - Highest chanting round in a single day
   - Total sport session attendance
   - Books completed (completed and partially completed)
   - Morning program attendance count
   - Weekly seva count
   - Thursday and Sunday program attendance

6. **Bhagavad-gītā Shloka Search**
   - Search by chapter and verse number
   - View Sanskrit text (Devanagari)
   - Transliteration
   - Synonyms, translation, and purport
   - Navigate between verses

7. **Profile Management**
   - Update personal information
   - Upload profile image
   - Change password
   - Set date of birth and initiation date
   - Generate QR code for quick entry

8. **QR Code Quick Entry**
   - Generate unique QR code
   - Scan to open quick entry form
   - Only shows today's relevant fields
   - No login required for quick entry
   - Edit today's activities anytime

### For Administrators

1. **Devotee Management**
   - View all registered devotees
   - Search by name or mobile number
   - View detailed devotee information
   - Filter devotee activities by date, week, month, or year

2. **Analytics Dashboard**
   - Total devotees count
   - Active devotees statistics
   - Total chanting rounds across all devotees
   - Activity trends and charts
   - Date range filtering
   - Visual data representation using Recharts

3. **Comprehensive Filtering**
   - Filter activities by date range
   - Filter by specific week, month, or year
   - View filtered results in organized tables
   - Export-ready data format

---

## 🛠️ Technology Stack

### Backend

- **Framework**: Django 4.1+
- **REST API**: Django REST Framework (DRF)
- **Authentication**: JWT (JSON Web Tokens) using `djangorestframework-simplejwt`
- **Database**: SQLite (development) / PostgreSQL (production-ready)
- **CORS**: django-cors-headers
- **File Storage**: Django Media Files (for profile images)

### Frontend

- **Framework**: React 19.2
- **Build Tool**: Vite
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Charts**: Recharts
- **QR Code**: qrcode.react
- **Date Handling**: date-fns
- **Styling**: CSS3 with modern features (Flexbox, Grid, Animations)

### Development Tools

- **Version Control**: Git
- **Package Management**: npm (frontend), pip (backend)
- **Code Quality**: ESLint (frontend)

---

## 🏗️ Project Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (React)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Home   │  │ Dashboard│  │  Profile │  │  Admin   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │  Shloka  │  │   QR     │  │ Analytics│                 │
│  │  Search  │  │  Entry   │  │          │                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │ (JWT Authentication)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Django REST)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ Authentication│  │   Devotee    │  │    Admin     │    │
│  │   ViewSet     │  │   ViewSet    │  │   ViewSet    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                             │
│  ┌────────────────────────────────────────────────────┐   │
│  │              Django ORM Models                      │   │
│  │  User | DailyActivity | MonthlyActivity | Week     │   │
│  └────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │   Database    │
                    │  (SQLite/    │
                    │  PostgreSQL)  │
                    └───────────────┘
```

### Authentication Flow

```
User Login → JWT Token Generated → Token Stored in LocalStorage
    ↓
API Requests → Token in Authorization Header
    ↓
Token Validation → Access Granted/Denied
    ↓
Session Expires (1 week) → Auto Logout
```

---

## 📦 Installation & Setup

### Prerequisites

- Python 3.8 or higher
- Node.js 18+ and npm
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Devotee_caring_system
   ```

2. **Navigate to backend directory**
   ```bash
   cd devotees_caring_system
   ```

3. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run development server**
   ```bash
   python manage.py runserver
   ```
   Backend will run on `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API URL** (if needed)
   - Edit `frontend/src/config/api.js`
   - Update `API_BASE_URL` if backend runs on different port

4. **Run development server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173` (or port shown in terminal)

### Environment Variables

Create a `.env` file in the backend root (optional for development):

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
FRONTEND_URL=http://localhost:5173
```

---

## 📁 Project Structure

```
Devotee_caring_system/
│
├── devotees_caring_system/          # Django Backend
│   ├── authentication/              # User authentication app
│   │   ├── models.py                # User model
│   │   ├── views.py                 # Auth & Admin views
│   │   ├── serializers.py          # User serializers
│   │   ├── admin_serializer.py     # Admin-specific serializers
│   │   └── urls.py                 # Auth URLs
│   │
│   ├── devotee/                     # Devotee activities app
│   │   ├── models.py                # DailyActivity, MonthlyActivity, Week
│   │   ├── views.py                 # Activity ViewSets
│   │   ├── serializers.py          # Activity serializers
│   │   └── urls.py                 # Activity URLs
│   │
│   ├── devotees_caring_system/      # Django project settings
│   │   ├── settings.py              # Main settings
│   │   ├── urls.py                  # Root URLs
│   │   └── wsgi.py                  # WSGI config
│   │
│   ├── media/                        # User uploaded files
│   ├── manage.py                    # Django management
│   └── requirements.txt             # Python dependencies
│
├── frontend/                         # React Frontend
│   ├── public/                      # Static files
│   │   └── images/                  # Images (ISKCON logo, etc.)
│   │
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── Dashboard.jsx        # Main dashboard
│   │   │   ├── DailyActivityForm.jsx
│   │   │   ├── WeekView.jsx
│   │   │   ├── FilterActivities.jsx
│   │   │   ├── MonthlyActivities.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── SpiritualGrowth.jsx
│   │   │   ├── QRCodeGenerator.jsx
│   │   │   ├── QuickEntry.jsx
│   │   │   ├── ShlokaSearch.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── ...
│   │   │
│   │   ├── services/                # API services
│   │   │   ├── api.js               # Axios configuration
│   │   │   ├── authService.js        # Auth API calls
│   │   │   ├── activityService.js   # Activity API calls
│   │   │   ├── adminService.js      # Admin API calls
│   │   │   └── qrService.js          # QR code API calls
│   │   │
│   │   ├── context/                 # React Context
│   │   │   └── AuthContext.jsx      # Authentication context
│   │   │
│   │   ├── config/                   # Configuration
│   │   │   └── api.js                # API base URL
│   │   │
│   │   ├── App.jsx                   # Main app component
│   │   └── main.jsx                  # Entry point
│   │
│   ├── package.json                  # Node dependencies
│   └── vite.config.js                # Vite configuration
│
└── README.md                         # This file
```

---

## 🔌 API Documentation

### Authentication Endpoints

#### Register User
```
POST /auth/register-user/
Body: {
  "username": "mobile_number",
  "first_name": "First",
  "last_name": "Last",
  "email": "email@example.com",
  "password": "password"
}
```

#### Login
```
POST /auth/login/
Body: {
  "username": "mobile_number",
  "password": "password"
}
Response: {
  "access": "jwt_token",
  "refresh": "refresh_token",
  "user": {...}
}
```

#### Generate QR Token
```
POST /auth/generate-qr-token/
Headers: Authorization: Bearer {token}
Response: {
  "qr_token": "token_string",
  "qr_url": "http://frontend/quick-entry/{token}"
}
```

### Activity Endpoints

#### Get Current Week Activities
```
GET /api/daily-activity/current-week/
Headers: Authorization: Bearer {token}
```

#### Add/Edit Daily Activity
```
POST /api/daily-activity/add-or-edit/
Headers: Authorization: Bearer {token}
Body: {
  "date": "2024-01-15",
  "daily_hearing": "Completed",
  "daily_reading": "Completed",
  "daily_chanting": 16,
  ...
}
```

#### Filter Activities
```
GET /api/daily-activity/filter/?start_date=2024-01-01&end_date=2024-01-31
Headers: Authorization: Bearer {token}
```

#### Quick Entry (Public - No Auth)
```
GET /api/quick-entry/validate/{token}/
POST /api/quick-entry/submit/{token}/
Body: {
  "date": "2024-01-15",
  "daily_chanting": 16,
  ...
}
```

### Admin Endpoints

#### Get All Devotees
```
GET /auth/admin/devotees/?search=name_or_mobile
Headers: Authorization: Bearer {admin_token}
```

#### Get Devotee Details
```
GET /auth/admin/devotees/{id}/
Headers: Authorization: Bearer {admin_token}
```

#### Filter Devotee Activities
```
GET /auth/admin/devotees/{id}/filter-activities/?start_date=...&end_date=...
Headers: Authorization: Bearer {admin_token}
```

#### Get Analytics
```
GET /auth/admin/analytics/?start_date=...&end_date=...
Headers: Authorization: Bearer {admin_token}
```

---

## 🎨 Features in Detail

### 1. Daily Activity Tracking

- **Base Fields** (Available Every Day):
  - Daily Hearing (Completed/Not Completed)
  - Daily Reading (Completed/Not Completed)
  - Daily Chanting (Number of rounds)
  - Sport Session Attendance (Attended/Not Attended/No Session Today)

- **Day-Specific Fields**:
  - **Thursday**: Morning Chanting Session Attendance
  - **Friday**: Morning Chanting Session Attendance
  - **Sunday**: 
    - Offline Program Attendance
    - Temple Chanting Session Attendance
    - Weekly Discussion Session (Online/Offline/Not Attended)
    - Weekly Sloka Audio Posted (Yes/No)
    - Weekly Seva (Yes/No)

### 2. Weekly Progress View

- Visual calendar showing the entire week
- Color-coded activity indicators
- Edit any day's activities within the current week
- Total chanting rounds for the week
- Day-specific fields automatically shown/hidden

### 3. Monthly Activities

- **Monthly Fields**:
  - One-to-One Meeting with Counselor (Yes/No)
  - Monthly Morning Program (Attended/Not Attended)
  - Monthly Book Completed (Completed/Partially Completed/Not Completed)
  - Book Name (if completed or partially completed)
  - Book Discussion Attended (Attended/Not Attended)

- **Current Month Section**: Highlights current month's activities with color-coded status badges

### 4. QR Code Quick Entry

- Generate unique QR code from profile
- Scan QR code to open quick entry form
- No login required for quick entry
- Only shows today's relevant fields
- Pre-fills existing data if available
- Secure token-based authentication (1-year expiration)

### 5. Spiritual Growth Dashboard

Comprehensive statistics including:
- Total chanting rounds (Hare Krishna Mahamantra Count)
- Highest chanting round in a single day
- Total sport session attendance count
- Books completed (with names)
- Books partially completed (with names)
- Morning program attendance count
- Thursday morning chanting session attendance
- Sunday offline program attendance
- Sunday temple chanting session attendance
- Weekly seva count

### 6. Admin Dashboard

- **Devotee Management**:
  - View all devotees in a searchable table
  - Search by name or mobile number
  - View detailed devotee information in large modal
  - Filter devotee activities by date range, week, month, or year

- **Analytics**:
  - Total devotees count
  - Active devotees statistics
  - Total chanting rounds across all devotees
  - Activity trends with interactive charts
  - Date range filtering
  - Visual data representation

---

## 🖼️ Screenshots

### Home Page
- Interactive landing page with feature cards
- Animated background elements
- Navigation to login, register, and admin login

### Dashboard
- Current week view with all activities
- Filter activities by various criteria
- Monthly activities section
- Total chanting rounds counter
- Profile icon and logout button

### Profile Section
- Update profile information
- Upload profile image
- Change password
- View spiritual growth statistics
- Generate QR code for quick entry

### Admin Dashboard
- Devotee management table
- Search functionality
- Large detail modal with filtering options
- Analytics with charts and graphs

### Quick Entry
- Simple, focused form for daily entry
- Only shows today's relevant fields
- Mobile-friendly design
- Success/error messages

---

## 🚀 Key Highlights for Resume

### Technical Skills Demonstrated

1. **Full-Stack Development**
   - Built complete web application from scratch
   - Separated frontend and backend with RESTful API
   - Implemented JWT authentication system

2. **Backend Development**
   - Django REST Framework for API development
   - Custom user model and authentication
   - Complex database queries and filtering
   - File upload handling (profile images)
   - Token-based authentication for QR code entry

3. **Frontend Development**
   - React with modern hooks (useState, useEffect, useContext)
   - Responsive design for all devices
   - Complex state management
   - Interactive UI with animations
   - Chart integration (Recharts)

4. **Database Design**
   - Designed normalized database schema
   - Relationships between User, DailyActivity, MonthlyActivity, Week
   - Efficient querying with Django ORM

5. **Security**
   - JWT token-based authentication
   - Secure password hashing
   - Token expiration handling
   - CORS configuration
   - Input validation and sanitization

6. **Features Implemented**
   - QR code generation and scanning
   - Real-time data filtering
   - Date-based activity tracking
   - Analytics and reporting
   - File upload functionality
   - Search functionality

7. **Code Quality**
   - Modular component structure
   - Reusable services
   - Error handling
   - Loading states
   - Responsive design

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- ISKCON for spiritual inspiration
- All open-source contributors whose libraries made this project possible
- Bhagavad-gītā API providers for shloka data

---

## 📊 Project Statistics

- **Total Components**: 20+
- **API Endpoints**: 30+
- **Database Models**: 4 main models
- **Lines of Code**: 10,000+
- **Development Time**: [Your estimate]

---

## 🔮 Future Enhancements

- [ ] Email notifications for missed activities
- [ ] Mobile app (React Native)
- [ ] Export reports to PDF
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Advanced analytics with machine learning
- [ ] Integration with calendar apps
- [ ] Social features (devotee groups, challenges)

---

**Made with ❤️ for the ISKCON community**

*Hare Krishna!*
