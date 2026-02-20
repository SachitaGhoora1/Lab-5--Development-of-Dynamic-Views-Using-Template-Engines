# NorthStar Client Portal

A dynamic server-side rendering client management system built with **Express.js** and **EJS Template Engine** demonstrating full CRUD operations.

## 🎯 Features

### ✅ Complete CRUD Operations
- **CREATE** - Add new clients with detailed information
- **READ** - View all clients in a list or individual client profiles
- **UPDATE** - Edit existing client records
- **DELETE** - Remove clients with confirmation

### 🏗️ Architecture
- **Backend**: Node.js + Express.js
- **Templating**: EJS (Embedded JavaScript Templates)
- **Layout Engine**: express-ejs-layouts
- **Data Storage**: JSON file-based
- **Styling**: Bootstrap 5.3.3 with custom CSS
- **Icons**: Bootstrap Icons 1.11.3

### 🌐 Dual Interface
- **Server-Side Rendering (SSR)** - Full HTML pages with EJS templates
- **REST API** - JSON endpoints for programmatic access

## 📁 Project Structure

```
NorthStar Client Portal/
├── backend/
│   ├── app.js                          # Express server setup
│   ├── package.json                    # Dependencies
│   ├── controllers/
│   │   └── clientController.js         # CRUD business logic
│   ├── routes/
│   │   └── clientRoutes.js            # Route definitions
│   ├── data/
│   │   └── clients.json               # Client data storage
│   ├── views/
│   │   ├── layouts/
│   │   │   └── main.ejs               # Master template
│   │   ├── pages/
│   │   │   ├── home.ejs               # Home page
│   │   │   ├── clients.ejs            # Client list view
│   │   │   ├── clientForm.ejs         # Create/Edit form
│   │   │   ├── clientDetails.ejs      # Single client view
│   │   │   ├── clientDelete.ejs       # Delete confirmation
│   │   │   └── notFound.ejs           # 404 error page
│   │   └── partials/
│   │       ├── header.ejs
│   │       ├── footer.ejs
│   │       └── navigation.ejs
│   └── public/
│       └── css/
│           └── styles.css
└── frontend/                            # Frontend placeholder
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Install Dependencies
```bash
cd backend
npm install
```

### Run the Server
```bash
npm start          # Production mode
# or
npm run dev        # Development mode with auto-reload (requires nodemon)
```

The server will start at `http://localhost:3000`

## 📋 API Routes

### Server-Side Rendering (HTML)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home page |
| GET | `/clients` | List all clients |
| GET | `/clients/create/new` | Show create form |
| POST | `/clients/create` | Create new client |
| GET | `/clients/:id` | View client details |
| GET | `/clients/:id/edit` | Show edit form |
| POST | `/clients/:id/update` | Update client |
| GET | `/clients/:id/delete` | Show delete confirmation |
| POST | `/clients/:id/delete` | Delete client |

### REST API (JSON)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/clients` | Get all clients |
| GET | `/api/clients/:id` | Get specific client |
| POST | `/api/clients` | Create new client |
| PUT | `/api/clients/:id` | Update client |
| DELETE | `/api/clients/:id` | Delete client |

## 📊 Client Data Schema

```javascript
{
  "id": 101,
  "fullName": "Client Name",
  "email": "client@example.com",
  "phone": "(555) 123-4567",
  "address": "Street Address",
  "riskCategory": "Low|Medium|High",
  "portfolioType": "Conservative Growth|Balanced Growth|Aggressive Growth|Income Focus",
  "investmentAmount": 250000,
  "createdDate": "2025-10-02"
}
```

## 🎨 Key Features Implemented

### Form Validation
- Required field validation
- Email format validation
- Number validation for investment amounts
- Pre-filled forms for editing

### User Experience
- Responsive Bootstrap design
- Color-coded risk categories (badges)
- Breadcrumb navigation
- Confirmation dialogs before deletion
- Success feedback on operations
- Error handling with 404 pages

### Code Quality
- MVC architectural pattern
- Separation of concerns (routes → controllers → views)
- Error handling middleware
- Consistent code formatting
- Reusable EJS templates

## 🧪 Sample Test Data

The application comes with 5 pre-loaded clients:
- Ava Thompson (ID: 101) - Low Risk, $250,000
- Noah Patel (ID: 102) - Medium Risk, $500,000
- Sophia Chen (ID: 103) - High Risk, $750,000
- Liam O'Connor (ID: 104) - Medium Risk, $400,000
- Sachita Ghoora (ID: 105) - Medium Risk, $300,000

## 🔧 Technologies Used

- **Express.js** - Web framework
- **EJS** - Template engine
- **express-ejs-layouts** - Layout support
- **Bootstrap 5** - CSS framework
- **Node.js** - Runtime environment

## 📝 License

UNLICENSED

## 👤 Author

Sachita Ghoora

## 🎓 Lab Assignment

Lab 5: Development of Dynamic Views Using Template Engines

---

**Project Status**: ✅ Complete - All CRUD operations tested and working

For more information or issues, please visit the GitHub repository.
