# 🎯 Banking App - Step-by-Step Startup Guide

This guide will walk you through **every single detail** to start your Banking App project.

---

## 📋 Pre-Flight Checklist

Before we begin, make sure you have:

- ✅ **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** - [Download Community Edition](https://www.mongodb.com/try/download/community)
- ✅ **Code Editor** (VS Code recommended)
- ✅ **Terminal/Command Prompt** or **PowerShell**
- ✅ **Internet Connection** (for npm downloads)

### Check Your Installations

Open your terminal and run:

```bash
# Check Node.js version (should be 16 or higher)
node --version

# Check npm version
npm --version

# Check if MongoDB is installed
mongod --version

# On Windows, MongoDB might not be in PATH, try:
mongo --version
```

---

## 🚀 STEP-BY-STEP STARTUP

### **STEP 1: Navigate to Your Project** 

Open your terminal and go to the project folder:

```bash
# Windows
cd C:\Users\91737\projects\banking-app_project

# macOS/Linux
cd ~/projects/banking-app_project

# Or wherever your project is located
```

**Check you're in the right place:**
```bash
# List files to verify
ls
# Windows: dir

# You should see: backend, frontend, package.json, README.md
```

---

### **STEP 2: Install Backend Dependencies**

Navigate to the backend folder:

```bash
cd backend
```

**Check backend folder contents:**
```bash
ls
# Should see: models, routes, server.js, package.json
```

**Install backend packages:**
```bash
npm install
```

**What this does:**
- Downloads Express.js, MongoDB driver, JWT, bcrypt, etc.
- Creates `node_modules` folder
- Creates `package-lock.json`

**Expected output:**
```
added 150 packages, and audited 151 packages in 15s
```

**Time taken:** 1-2 minutes

Go back to root:
```bash
cd ..
```

---

### **STEP 3: Create Backend Environment File**

You need to create a `.env` file for backend configuration.

**Option A: Using PowerShell (Windows)**
```powershell
cd backend
New-Item -ItemType File -Name .env
# Now edit the file with a text editor
```

**Option B: Using Command Prompt**
```cmd
cd backend
type nul > .env
# Now edit the file with a text editor
```

**Option C: Using Terminal (macOS/Linux)**
```bash
cd backend
touch .env
# Now edit the file with a text editor
```

**Option D: Create manually**
1. Open File Explorer / Finder
2. Navigate to `banking-app_project/backend/`
3. Create a new file named `.env` (note the dot at the beginning!)

**Edit the `.env` file and add these lines:**

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/banking-app
JWT_SECRET=super-secret-key-change-this-in-production-123456
```

**Save the file!**

Go back to root:
```bash
cd ..
```

---

### **STEP 4: Install Frontend Dependencies**

Navigate to frontend folder:

```bash
cd frontend
```

**Check frontend folder:**
```bash
ls
# Should see: package.json, public, src
```

**Install frontend packages:**
```bash
npm install
```

**What this does:**
- Downloads React, React Router, Framer Motion, Axios, etc.
- Creates `node_modules` folder
- This might take 3-5 minutes!

**Expected output:**
```
added 1800+ packages, and audited 1801 packages in 2m
```

⚠️ **Important:** This installs `react-scripts` which is a large package. Be patient!

Go back to root:
```bash
cd ..
```

---

### **STEP 5: Install Root Dependencies**

Stay in the root directory:

```bash
# Make sure you're in banking-app_project root
pwd
# Windows: cd

# Should show: ...\banking-app_project
```

**Install concurrently (to run both servers):**
```bash
npm install
```

**Expected output:**
```
+ concurrently@8.2.2
added 1 package, and audited 2 packages
```

---

### **STEP 6: Start MongoDB**

Before starting the app, MongoDB must be running.

**Check if MongoDB is running:**

**Windows:**
```bash
# Check service status
sc query MongoDB

# If not running, start it:
net start MongoDB
```

**macOS:**
```bash
# Check if running
brew services list

# If not running, start it:
brew services start mongodb-community
```

**Linux:**
```bash
# Check status
sudo systemctl status mongod

# If not running, start it:
sudo systemctl start mongod
```

**Alternative: Start MongoDB manually**

**Windows:**
```bash
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath="C:\data\db"
```
*(Replace version and path with your actual installation)*

**macOS/Linux:**
```bash
mongod --dbpath /usr/local/var/mongodb
# Or wherever your data directory is
```

**Verify MongoDB is running:**
```bash
# Try connecting
mongosh
# Or: mongo

# You should see MongoDB shell prompt
> 
# Type: exit
```

---

### **STEP 7: Start the Application! 🎉**

Now for the exciting part! Stay in the root directory:

```bash
# Make sure you're here
cd C:\Users\91737\projects\banking-app_project

# Start both servers
npm run dev
```

**What happens:**
1. Backend starts on port 5000
2. Frontend starts on port 3000
3. You'll see two terminals worth of output

**Expected output:**
```
[0] > banking-app-backend@1.0.0 dev
[0] > nodemon server.js
[0] 
[0] [nodemon] 3.0.2
[0] [nodemon] to restart at any time, enter `rs`
[0] [nodemon] watching path(s): *.*
[0] [nodemon] watching extensions: js
[0] [nodemon] starting `node server.js`
[0] MongoDB connected successfully
[0] Server running on port 5000
[1] 
[1] > banking-app-frontend@1.0.0 start
[1] > react-scripts start
[1] 
[1] Compiled successfully!
[1] 
[1] You can now view banking-app in the browser.
[1] 
[1]   Local:            http://localhost:3000
[1]   On Your Network:  http://192.168.x.x:3000
```

✅ **Success! Both servers are running!**

---

### **STEP 8: Access the Application**

**Open your web browser** and go to:
```
http://localhost:3000
```

You should see:
- 🎨 Beautiful gradient homepage
- Navigation bar at the top
- "Get Started" button
- Features section

**Congratulations! The app is running! 🎊**

---

### **STEP 9: Create Your First Account**

Let's test the app:

1. **Click "Sign Up"** (top right)
2. **Fill in the registration form:**
   - First Name
   - Last Name
   - Email (use a test email)
   - Phone
   - Date of Birth
   - Password (min 6 characters)
   - Confirm Password
3. **Click "Sign Up"**
4. **You'll be automatically logged in and redirected to Dashboard!**

---

### **STEP 10: Explore the Features**

Try these features in order:

#### **A. View Dashboard**
- You should see "Welcome back, [Your Name]!"
- Statistics cards showing 0 loans
- Quick action buttons

#### **B. Browse Loan Types**
- Click "Loan Types" in navigation
- See 5 different loan types with details
- Each with interest rates and features

#### **C. Compare Loans**
- Click "Compare" in navigation
- Enter loan amount: `50000`
- Enter tenure: `5` years
- Click "Compare Loans"
- See side-by-side comparison of all loan types!

#### **D. Apply for a Loan**
- Click "Apply" in navigation (or "Apply for Loan" on dashboard)
- Fill out the form:
  - Select loan type: Personal
  - Amount: 25000
  - Tenure: 3 years
  - Employment Status: Employed
  - Annual Income: 75000
  - Purpose: "For vacation planning"
- Click "Submit Application"
- See success message!

#### **E. View Your Loans**
- Click "My Loans" in navigation
- See your submitted application
- Check status (should be "Pending")

#### **F. Update Profile**
- Click your name (top right)
- Click "Profile" from dropdown
- Update your information
- Save changes

---

## 🛠️ TROUBLESHOOTING GUIDE

### Problem 1: "npm: command not found"

**Solution:**
```bash
# Install Node.js from https://nodejs.org/
# Then restart terminal and try again
```

---

### Problem 2: "Error: Port 3000 is already in use"

**Solution A:** Kill the process
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

**Solution B:** React will offer to use another port, type `Y`

---

### Problem 3: "Error: Port 5000 is already in use"

**Solution A:** Kill the process
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

**Solution B:** Change port in `backend/.env`
```
PORT=5001  # or any other port
```

---

### Problem 4: "MongoDB connection error"

**Check MongoDB is running:**
```bash
# Windows
sc query MongoDB

# macOS
brew services list

# Linux
sudo systemctl status mongod
```

**Start MongoDB if not running** (see Step 6)

**Check MongoDB URI in `backend/.env`**
- Should be: `mongodb://localhost:27017/banking-app`
- No trailing slash!

---

### Problem 5: "Module not found" errors

**Solution:** Reinstall dependencies
```bash
# Delete node_modules
cd backend
rm -rf node_modules package-lock.json
npm install
cd ..

cd frontend
rm -rf node_modules package-lock.json
npm install
cd ..
```

---

### Problem 6: "PowerShell execution policy error" (Windows)

**Solution:**
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
# Type Y when prompted
```

---

### Problem 7: Frontend won't compile

**Check for errors in terminal:**
- Look for red error messages
- Common: missing packages

**Solution:**
```bash
cd frontend
npm install
cd ..
npm run dev
```

---

### Problem 8: "Cannot GET /api/..."

**Check backend is running:**
- Look at terminal for "Server running on port 5000"
- If not, backend didn't start

**Check MongoDB connection:**
- Backend needs MongoDB to start
- Look for "MongoDB connected successfully"

---

### Problem 9: Browser shows blank page

**Check browser console:**
- Press F12
- Look for errors in Console tab

**Common causes:**
- Frontend not fully compiled (wait for "Compiled successfully!")
- JavaScript errors (check console)

---

## 📊 UNDERSTANDING THE OUTPUT

When you run `npm run dev`, you'll see two sections:

**Section [0] - Backend (Express)**
```
[0] MongoDB connected successfully  ✅ Good!
[0] Server running on port 5000      ✅ Good!
```

**Section [1] - Frontend (React)**
```
[1] Compiled successfully!            ✅ Good!
[1] You can now view...               ✅ Good!
```

**If you see errors:**
- Read the error message carefully
- It usually tells you what's wrong
- Common: file not found, port in use, MongoDB error

---

## 🎯 QUICK REFERENCE

### Start Everything
```bash
npm run dev
```

### Start Only Backend
```bash
cd backend
npm start
# Or: npm run dev (with auto-reload)
```

### Start Only Frontend
```bash
cd frontend
npm start
```

### Stop Servers
- Press `Ctrl + C` in terminal
- Both servers will stop

### Restart After Changes
- Frontend auto-reloads (thanks to Create React App)
- Backend auto-reloads (thanks to nodemon)
- MongoDB stays running

---

## 📁 FILE STRUCTURE EXPLAINED

```
banking-app_project/
├── backend/               # Server-side code
│   ├── models/           # Database schemas
│   │   ├── User.js      # User data structure
│   │   └── Loan.js      # Loan data structure
│   ├── routes/          # API endpoints
│   │   ├── auth.js      # /api/auth/*
│   │   ├── loans.js     # /api/loans/*
│   │   └── users.js     # /api/users/*
│   ├── server.js        # Main server file
│   ├── package.json     # Backend dependencies
│   └── .env             # ⚠️ Configuration (create this!)
│
├── frontend/             # Client-side code
│   ├── public/          # Static files
│   └── src/             # React source code
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── styles/      # CSS files
│       ├── App.js       # Main App component
│       └── index.js     # Entry point
│
├── package.json         # Root dependencies
├── README.md           # Project documentation
└── STEP_BY_STEP_START.md # This file!
```

---

## 🎓 WHAT'S HAPPENING BEHIND THE SCENES

1. **Backend starts:**
   - Express server creates HTTP server
   - Connects to MongoDB database
   - Loads API routes
   - Starts listening on port 5000

2. **Frontend starts:**
   - React dev server bundles your code
   - Compiles JSX to JavaScript
   - Starts Webpack dev server
   - Opens browser automatically (sometimes)

3. **When you use the app:**
   - Frontend (browser) sends requests to Backend
   - Backend processes request, queries MongoDB
   - Backend sends response back
   - Frontend updates UI

---

## 🚀 NEXT STEPS AFTER STARTING

1. ✅ Create an account
2. ✅ Browse loan types
3. ✅ Compare different loans
4. ✅ Apply for a loan
5. ✅ View your applications
6. ✅ Update your profile
7. 📚 Read the README.md for all features
8. 🎨 Customize the design
9. 🔧 Modify loan rates in `backend/routes/loans.js`
10. 🚀 Deploy to production!

---

## 💡 PRO TIPS

- **Keep terminal open** while using the app
- **Check terminal for errors** if something breaks
- **MongoDB must be running** before starting backend
- **Use separate terminals** if you want to run frontend/backend separately
- **Press Ctrl+C** to stop servers gracefully
- **Wait for "Compiled successfully"** before testing frontend
- **Check browser console (F12)** for client-side errors

---

## 📞 STILL HAVING ISSUES?

1. Read error messages carefully
2. Check this guide again
3. Check SETUP.md for more details
4. Check README.md for features
5. Google the specific error message
6. Make sure all prerequisites are installed

---

## 🎉 SUCCESS INDICATORS

You'll know everything is working when:

✅ Terminal shows both servers running  
✅ Browser opens to localhost:3000  
✅ You see the beautiful homepage  
✅ You can register and login  
✅ Dashboard shows your info  
✅ You can apply for loans  
✅ MongoDB has data in it  

---

**Congratulations! You're now running a full MERN stack application! 🎊**

Enjoy building with your Banking App! 🚀💰

