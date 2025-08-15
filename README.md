# 🍽️ Restaurant Reservation System

A full-stack web application for restaurant table reservations with a modern, responsive UI and robust backend API.

## ✨ Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Table Reservations**: Easy-to-use reservation booking system
- **Real-time Validation**: Form validation and error handling
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Toast Notifications**: User-friendly feedback for actions
- **MongoDB Integration**: Persistent data storage for reservations
- **RESTful API**: Clean and scalable backend architecture

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library
- **React Scroll** - Smooth scrolling functionality

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management
- **Validator** - Data validation

## 📁 Project Structure

```
Full Stack Project/
├── Backend/
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Server entry point
│   ├── config/
│   │   └── config.env         # Environment variables
│   ├── controller/
│   │   └── reservation.js     # Reservation controller
│   ├── database/
│   │   └── dbConnection.js    # MongoDB connection
│   ├── error/
│   │   └── error.js           # Error handling middleware
│   ├── models/
│   │   └── reservationSchema.js # Mongoose schema
│   ├── routes/
│   │   └── reservationRoutes.js # API routes
│   └── package.json
└── Frontend/
    ├── src/
    │   ├── components/        # Reusable React components
    │   ├── pages/            # Page components
    │   ├── App.jsx           # Main app component
    │   └── main.jsx          # App entry point
    ├── public/               # Static assets
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create or update `config/config.env`:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start the server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 API Endpoints

### Reservations
- `POST /api/v1/reservations` - Create a new reservation

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "date": "2024-01-15",
  "time": "19:00",
  "guests": 4,
  "message": "Special occasion"
}
```

## 🎯 Usage

1. **Open the application** in your browser at `http://localhost:5173`
2. **Navigate to the reservation section** using the navigation menu
3. **Fill out the reservation form** with your details:
   - Name
   - Email
   - Phone number
   - Date and time
   - Number of guests
   - Optional message
4. **Submit the form** to book your table
5. **Receive confirmation** via toast notification

## 🔧 Development

### Running in Development Mode
```bash
# Terminal 1 - Backend
cd Backend
npm run dev

# Terminal 2 - Frontend
cd Frontend
npm run dev
```

### Code Quality
```bash
# Frontend linting
cd Frontend
npm run lint

# Preview production build
npm run preview
```

## 📱 Features Overview

### Home Page
- Hero section with call-to-action
- About section
- Menu showcase
- Team member profiles
- Quality highlights
- Footer with contact information

### Reservation System
- User-friendly booking form
- Real-time validation
- Success/error notifications
- Responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Aashish Chaudhary**

## 🆘 Support

If you encounter any issues or have questions, please:
1. Check the existing issues
2. Create a new issue with detailed description
3. Include steps to reproduce the problem

---

**Happy Coding! 🎉**
