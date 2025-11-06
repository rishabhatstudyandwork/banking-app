# Banking App - Loan Management Platform

A modern, interactive banking application built with the MERN stack (MongoDB, Express, React, Node.js) featuring loan application, comparison, and management capabilities.

## Features

### 🔐 Authentication
- User registration and login
- Secure JWT-based authentication
- Protected routes for authenticated users

### 💰 Loan Management
- **Loan Types**: Personal, Home, Auto, Business, and Education loans
- **Apply for Loans**: Easy-to-use loan application form
- **Compare Loans**: Interactive comparison tool with personalized rates
- **Track Applications**: View and manage all loan applications
- **Real-time Status**: Track loan approval status

### 📊 Dashboard
- Overview of all loan applications
- Statistics and metrics
- Quick access to features
- Recent applications

### 🎨 Modern UI/UX
- Beautiful, responsive design
- Smooth animations using Framer Motion
- Glass morphism effects
- Interactive hover states
- Mobile-first approach

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Framer Motion
- Axios
- React Icons
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcryptjs for password hashing
- Express Validator

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/banking-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Running Both Together

From the root directory:

```bash
npm install
npm run install-client
npm run install-server
npm run dev
```

This will start both the frontend and backend concurrently.

## Project Structure

```
banking-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Loan.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── loans.js
│   │   └── users.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── LoanTypes.js
│   │   │   ├── LoanComparison.js
│   │   │   ├── ApplyLoan.js
│   │   │   ├── MyLoans.js
│   │   │   └── Profile.js
│   │   ├── styles/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Loans
- `GET /api/loans/types` - Get all loan types
- `POST /api/loans/compare` - Compare loan options
- `POST /api/loans` - Apply for a loan
- `GET /api/loans/my-loans` - Get user's loans
- `GET /api/loans/:id` - Get specific loan details

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Usage

1. **Registration**: Create a new account with your personal details
2. **Login**: Access your dashboard
3. **Explore**: Browse different loan types and features
4. **Compare**: Use the comparison tool to find the best rates
5. **Apply**: Submit loan applications with required information
6. **Track**: Monitor your applications and their statuses
7. **Profile**: Update your personal information

## Features in Detail

### Loan Types
- **Personal Loan**: Unsecured loans for various purposes (8.5% APR)
- **Home Loan**: Mortgages for buying or renovating (6.5% APR)
- **Auto Loan**: Vehicle financing (7.5% APR)
- **Business Loan**: Loans for business growth (10.5% APR)
- **Education Loan**: Student and course financing (7.0% APR)

### Smart Features
- Credit score-based interest rate adjustment
- Real-time loan calculation
- Personalized recommendations
- Instant application submission
- Status tracking

## Future Enhancements

- [ ] Email notifications
- [ ] Document upload
- [ ] Credit score calculator
- [ ] Loan EMI calculator
- [ ] Admin dashboard
- [ ] Payment gateway integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the ISC License.

## Support

For support, email support@bankingapp.com or create an issue in the repository.

---

Built with ❤️ using the MERN Stack

