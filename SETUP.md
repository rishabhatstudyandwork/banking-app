# Banking App - Setup Instructions

## Quick Start Guide

Follow these steps to get the Banking App up and running on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## Installation Steps

### Step 1: Clone or Download the Project

If you haven't already, navigate to your project directory:
```bash
cd banking-app_project
```

### Step 2: Install Backend Dependencies

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following content:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/banking-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Note**: If you're using MongoDB Atlas instead of local MongoDB, replace the MONGODB_URI with your Atlas connection string.

4. Go back to the root directory:
```bash
cd ..
```

### Step 3: Install Frontend Dependencies

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Go back to the root directory:
```bash
cd ..
```

### Step 4: Start MongoDB

Make sure MongoDB is running on your system:

**On Windows:**
```bash
# MongoDB should start automatically as a service
# Or start manually:
"C:\Program Files\MongoDB\Server\<version>\bin\mongod.exe" --dbpath="<your-data-path>"
```

**On macOS:**
```bash
brew services start mongodb-community
# Or
mongod --config /usr/local/etc/mongod.conf
```

**On Linux:**
```bash
sudo systemctl start mongod
# Or
mongod --config /etc/mongod.conf
```

### Step 5: Start the Application

#### Option A: Run Both Frontend and Backend Together (Recommended)

From the root directory:
```bash
npm install  # Install root dependencies (concurrently)
npm run dev
```

This command will start both the backend (port 5000) and frontend (port 3000) simultaneously.

#### Option B: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Or for development with auto-reload:
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Step 6: Access the Application

Once both servers are running:
- **Frontend**: Open [http://localhost:3000](http://localhost:3000)
- **Backend API**: Available at [http://localhost:5000](http://localhost:5000)

## Troubleshooting

### Port Already in Use

If you get an error that port 3000 or 5000 is already in use:

**For port 3000 (Frontend):**
- The React app will ask if you want to use a different port
- Or kill the process: `npx kill-port 3000`

**For port 5000 (Backend):**
- Change the PORT in backend/.env
- Or kill the process: `npx kill-port 5000`

### MongoDB Connection Issues

**Check if MongoDB is running:**
```bash
# Windows
sc query MongoDB

# macOS/Linux
brew services list
# or
sudo systemctl status mongod
```

**Test MongoDB connection:**
```bash
mongosh
# or
mongo
```

### Missing Dependencies

If you encounter module not found errors:
```bash
# In backend directory
rm -rf node_modules package-lock.json
npm install

# In frontend directory
rm -rf node_modules package-lock.json
npm install
```

### Windows PowerShell Execution Policy

If you see "cannot be loaded because running scripts is disabled":
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Development Scripts

### Backend
- `npm start` - Start the server
- `npm run dev` - Start with nodemon (auto-reload)

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Root
- `npm run dev` - Start both frontend and backend
- `npm run install-client` - Install frontend dependencies
- `npm run install-server` - Install backend dependencies

## First Time Setup

After installation, you can:

1. **Register a new account** at http://localhost:3000/register
2. **Login** and explore the dashboard
3. **Browse loan types** and compare options
4. **Apply for a loan** to test the full flow

## Database

The application uses MongoDB to store:
- User accounts and authentication data
- Loan applications and status
- User profiles

Data is automatically created in the `banking-app` database when you start using the application.

## Environment Variables

### Backend (.env)
```
PORT=5000                              # Server port
MONGODB_URI=mongodb://localhost:27017/banking-app  # MongoDB connection string
JWT_SECRET=your-super-secret-key      # Secret for JWT token generation
```

**Important**: Change `JWT_SECRET` to a strong random string in production!

## Next Steps

- Read the [README.md](README.md) for more information about features
- Customize loan types and interest rates in `backend/routes/loans.js`
- Add your own styling and branding
- Deploy to production (see deployment guide)

## Support

If you encounter any issues:
1. Check that all prerequisites are installed correctly
2. Verify MongoDB is running
3. Ensure all dependencies are installed
4. Check the console for specific error messages
5. Review the README.md for detailed feature documentation

Happy coding! 🚀

