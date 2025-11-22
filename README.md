# User Management Application

A modern React application for managing users with full CRUD operations, built with TypeScript, React Query, Zustand, and React Hook Form.

## Features

- ✅ **List Users**: Fetch and display users from JSONPlaceholder API in a responsive table
- ✅ **Create User**: Add new users with form validation
- ✅ **Edit User**: Update existing user information
- ✅ **Delete User**: Remove users with confirmation dialog
- ✅ **Search & Filter**: Search users by name or email
- ✅ **Pagination**: Client-side pagination for better UX
- ✅ **Loading States**: Show loading indicators during API calls
- ✅ **Error Handling**: Display error messages when API calls fail
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Query (@tanstack/react-query)** - Server state management and API calls
- **Zustand** - Client state management
- **React Hook Form** - Form handling and validation
- **Zod** - Schema validation
- **CSS3** - Styling with modern gradients and animations

## Project Structure

```
user-management-app/
├── src/
│   ├── components/
│   │   ├── UserTable/
│   │   │   ├── UserTable.tsx
│   │   │   └── UserTable.css
│   │   ├── UserForm/
│   │   │   ├── UserForm.tsx
│   │   │   └── UserForm.css
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.tsx
│   │   │   └── SearchBar.css
│   │   ├── ConfirmDialog/
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── ConfirmDialog.css
│   │   └── Pagination/
│   │       ├── Pagination.tsx
│   │       └── Pagination.css
│   ├── services/
│   │   └── api.ts
│   ├── store/
│   │   └── userStore.ts
│   ├── types/
│   │   └── user.ts
│   ├── utils/
│   │   └── validation.ts
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Viewing Users

- Users are automatically fetched from the API on page load
- The table displays: Name, Email, Phone, Company Name, and Actions

### Creating a User

1. Click the "Add New User" button
2. Fill in the required fields (Name, Email, Phone, Company Name)
3. Click "Create" to add the user locally

### Editing a User

1. Click the "Edit" button on any user row
2. Modify the user information in the form
3. Click "Update" to save changes

### Deleting a User

1. Click the "Delete" button on any user row
2. Confirm the deletion in the popup dialog
3. The user will be removed from the list

### Searching Users

- Use the search bar at the top to filter users by name or email
- The search is case-insensitive and updates in real-time

### Pagination

- Navigate through pages using the pagination controls at the bottom
- Each page shows 5 users by default

## API Integration

The app fetches users from:
- **API Endpoint**: `https://jsonplaceholder.typicode.com/users`

Note: Since this is a fake API, create/update/delete operations are stored locally in the application state and won't persist after page refresh.

## Component Architecture

- **UserTable**: Displays users in a responsive table format
- **UserForm**: Modal form for creating/editing users with validation
- **SearchBar**: Input field for filtering users
- **ConfirmDialog**: Confirmation modal for delete operations
- **Pagination**: Client-side pagination component

## State Management

- **React Query**: Manages server state (API users)
- **Zustand**: Manages client state (locally created/edited users)

## Form Validation

- Uses Zod schema validation
- Validates required fields and email format
- Real-time error messages displayed below each field

## Styling

- Modern gradient design
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions
- Accessible color contrasts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

