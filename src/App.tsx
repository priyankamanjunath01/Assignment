import { useState, useMemo, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from './services/api';
import { useUserStore } from './store/userStore';
import { User, UserFormData } from './types/user';
import { UserTable } from './components/UserTable/UserTable';
import { UserForm } from './components/UserForm/UserForm';
import { SearchBar } from './components/SearchBar/SearchBar';
import { ConfirmDialog } from './components/ConfirmDialog/ConfirmDialog';
import { Pagination } from './components/Pagination/Pagination';
import './App.css';

const ITEMS_PER_PAGE = 5;

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { localUsers, addUser, updateUser, deleteUser, isUserDeleted, getEditedUser } = useUserStore();

  const { data: apiUsers = [], isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  // Combine API users and local users, applying edits and filtering deletions
  const allUsers = useMemo(() => {
    // Filter out deleted API users and apply edits
    const processedApiUsers = apiUsers
      .filter((user) => !isUserDeleted(user.id))
      .map((user) => {
        const editedUser = getEditedUser(user.id);
        return editedUser || user;
      });
    
    // Filter out deleted local users
    const processedLocalUsers = localUsers.filter(
      (user) => !isUserDeleted(user.id)
    );
    
    return [...processedApiUsers, ...processedLocalUsers];
  }, [apiUsers, localUsers, isUserDeleted, getEditedUser]);

  // Filter users based on search query
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) {
      return allUsers;
    }

    const query = searchQuery.toLowerCase();
    return allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
  }, [allUsers, searchQuery]);

  // Paginate filtered users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);

  // Reset to first page when search changes
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const handleCreateUser = (userData: UserFormData) => {
    addUser(userData);
    setShowCreateForm(false);
    setCurrentPage(Math.ceil((filteredUsers.length + 1) / ITEMS_PER_PAGE));
  };

  const handleUpdateUser = (userData: UserFormData) => {
    if (editingUser) {
      updateUser(editingUser.id, userData);
      setEditingUser(null);
    }
  };

  const handleDeleteUser = () => {
    if (deletingUserId !== null) {
      deleteUser(deletingUserId);
      setDeletingUserId(null);
      // Adjust page if current page becomes empty
      if (paginatedUsers.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>User Management</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateForm(true)}
          >
            + Add New User
          </button>
        </header>

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        )}

        {isError && (
          <div className="error-state">
            <p>Error loading users: {error instanceof Error ? error.message : 'Unknown error'}</p>
            <button
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <UserTable
              users={paginatedUsers}
              onEdit={setEditingUser}
              onDelete={setDeletingUserId}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}

        {showCreateForm && (
          <UserForm
            onSubmit={handleCreateUser}
            onCancel={() => setShowCreateForm(false)}
          />
        )}

        {editingUser && (
          <UserForm
            user={editingUser}
            onSubmit={handleUpdateUser}
            onCancel={() => setEditingUser(null)}
          />
        )}

        {deletingUserId !== null && (
          <ConfirmDialog
            title="Delete User"
            message="Are you sure you want to delete this user? This action cannot be undone."
            onConfirm={handleDeleteUser}
            onCancel={() => setDeletingUserId(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;

