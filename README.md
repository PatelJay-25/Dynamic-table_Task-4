# Dynamic Table Application

A full-stack MERN application that allows users to create and manage dynamic tables with custom columns and data types. Built with React, Express.js, MongoDB, and Node.js.

## Features

- 🚀 **Dynamic Table Creation**: Create tables with custom column names and data types
- 📊 **Multiple Data Types**: Support for text, number, boolean, date, and email columns
- ✏️ **CRUD Operations**: Add, edit, and delete table rows
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- 🎨 **Modern Interface**: Clean and intuitive user experience
- 🔄 **Real-time Updates**: Instant updates across the application

## Tech Stack

### Frontend
- React 18
- Axios for API calls
- React Hot Toast for notifications
- Lucide React for icons
- CSS3 with modern styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS for cross-origin requests
- Body-parser for request parsing

## Project Structure

```
Task-4/
├── backend/
│   ├── config.env
│   ├── package.json
│   ├── server.js
│   ├── models/
│   │   └── Table.js
│   └── routes/
│       └── tableRoutes.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── TableList.js
│   │   │   ├── TableCreator.js
│   │   │   └── DynamicTable.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Task-4
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file (optional, config.env is already provided)
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/dynamic-table
# NODE_ENV=development

# Start MongoDB (make sure MongoDB is running on your system)
# On Windows: net start MongoDB
# On macOS: brew services start mongodb-community
# On Linux: sudo systemctl start mongod

# Start the backend server
npm run dev
# or
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend application will start on `http://localhost:3000`

## Usage

### Creating a Table

1. Click on "Create Table" button
2. Enter a table name and optional description
3. Add columns with:
   - Column name
   - Data type (Text, Number, Boolean, Date, Email)
   - Required field checkbox
4. Click "Create Table" to save

### Managing Data

1. Select a table from the list
2. Use "Add Row" to insert new data
3. Click the edit icon to modify existing rows
4. Click the delete icon to remove rows
5. Use "Delete Table" to remove the entire table

### Supported Data Types

- **Text**: String values
- **Number**: Numeric values
- **Boolean**: True/False values
- **Date**: Date values
- **Email**: Email addresses with validation

## API Endpoints

### Tables
- `GET /api/tables` - Get all tables
- `GET /api/tables/:id` - Get single table
- `POST /api/tables` - Create new table
- `PUT /api/tables/:id` - Update table
- `DELETE /api/tables/:id` - Delete table

### Rows
- `POST /api/tables/:id/rows` - Add new row
- `PUT /api/tables/:id/rows/:rowIndex` - Update row
- `DELETE /api/tables/:id/rows/:rowIndex` - Delete row

## Environment Variables

### Backend (.env or config.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dynamic-table
NODE_ENV=development
```

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start  # Starts development server with hot reload
```

## Production Build

### Frontend Build
```bash
cd frontend
npm run build
```

### Backend Production
```bash
cd backend
npm start
```

## Features in Detail

### Dynamic Table Creation
- Create tables with any number of columns
- Choose from 5 different data types
- Mark columns as required or optional
- Add descriptions for better organization

### Data Management
- Add new rows with form validation
- Edit existing rows inline
- Delete individual rows or entire tables
- Real-time data updates

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

### User Experience
- Intuitive navigation
- Loading states and error handling
- Toast notifications for user feedback
- Confirmation dialogs for destructive actions

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in config.env
   - Verify MongoDB is accessible on the default port (27017)

2. **Port Already in Use**
   - Change the PORT in config.env
   - Kill processes using the ports (3000 or 5000)

3. **CORS Issues**
   - Ensure the frontend is running on localhost:3000
   - Check the proxy setting in frontend/package.json

4. **Dependencies Issues**
   - Delete node_modules and package-lock.json
   - Run `npm install` again

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
