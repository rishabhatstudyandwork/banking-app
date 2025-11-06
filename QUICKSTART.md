# 🚀 Quick Start Guide

Get your Banking App running in **5 minutes**!

## ⚡ Fast Setup

```bash
# 1. Navigate to project root
cd banking-app_project

# 2. Install backend dependencies
cd backend
npm install
cd ..

# 3. Install frontend dependencies  
cd frontend
npm install
cd ..

# 4. Install root dependencies (concurrently)
npm install

# 5. Create backend/.env file
echo PORT=5000 > backend/.env
echo MONGODB_URI=mongodb://localhost:27017/banking-app >> backend/.env
echo JWT_SECRET=my-secret-key-change-in-production >> backend/.env

# 6. Make sure MongoDB is running
# Windows: Should start automatically
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# 7. Start everything!
npm run dev
```

## 🎯 That's It!

Open your browser:
- **App**: http://localhost:3000
- **API**: http://localhost:5000

## 🎉 Try It Out

1. Click **"Sign Up"** to create an account
2. Fill in your details and register
3. You'll be logged in automatically
4. Click **"Apply for Loan"** to test the application flow
5. Browse loan types and compare options

## 📁 What You Get

✅ **Backend**:
- Express.js server
- MongoDB database
- Authentication APIs
- Loan management APIs
- User profile APIs

✅ **Frontend**:
- Beautiful landing page
- User dashboard
- Loan comparison tool
- Application forms
- Status tracking
- Profile management

✅ **Features**:
- 5 loan types (Personal, Home, Auto, Business, Education)
- Credit score-based rates
- Real-time calculations
- Beautiful animations
- Responsive design
- Modern UI/UX

## 🐛 Troubleshooting

**Problem**: Can't install dependencies  
**Solution**: Make sure you have Node.js v16+ installed

**Problem**: MongoDB connection error  
**Solution**: Start MongoDB service on your system

**Problem**: Port 3000 or 5000 in use  
**Solution**: Kill the process or use different ports

## 📚 Need More Help?

- Full setup: See [SETUP.md](SETUP.md)
- Features: See [README.md](README.md)  
- Summary: See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

**Happy Coding!** 💰🚀

