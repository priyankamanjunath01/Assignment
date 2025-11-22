import { create } from 'zustand';
import { User, UserFormData } from '../types/user';

interface UserStore {
  localUsers: User[];
  editedUsers: Record<number, User>; // Store edited API users
  deletedUserIds: number[]; // Store deleted user IDs (both API and local)
  addUser: (userData: UserFormData) => void;
  updateUser: (id: number, userData: UserFormData) => void;
  deleteUser: (id: number) => void;
  getNextId: () => number;
  isUserDeleted: (id: number) => boolean;
  getEditedUser: (id: number) => User | undefined;
}

export const useUserStore = create<UserStore>((set, get) => ({
  localUsers: [],
  editedUsers: {},
  deletedUserIds: [],
  addUser: (userData) => {
    const newUser: User = {
      id: get().getNextId(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      company: {
        name: userData.companyName,
      },
    };
    set((state) => ({
      localUsers: [...state.localUsers, newUser],
    }));
  },
  updateUser: (id, userData) => {
    const updatedUser: User = {
      id,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      company: {
        name: userData.companyName,
      },
    };

    set((state) => {
      // Check if it's a local user
      const isLocalUser = state.localUsers.some((u) => u.id === id);
      
      if (isLocalUser) {
        // Update local user
        return {
          localUsers: state.localUsers.map((user) =>
            user.id === id ? updatedUser : user
          ),
        };
      } else {
        // Store edited API user
        return {
          editedUsers: {
            ...state.editedUsers,
            [id]: updatedUser,
          },
        };
      }
    });
  },
  deleteUser: (id) => {
    set((state) => {
      const isLocalUser = state.localUsers.some((u) => u.id === id);
      
      if (isLocalUser) {
        // Remove from local users
        return {
          localUsers: state.localUsers.filter((user) => user.id !== id),
        };
      } else {
        // Mark API user as deleted
        const newDeletedIds = state.deletedUserIds.includes(id)
          ? state.deletedUserIds
          : [...state.deletedUserIds, id];
        // Also remove from edited users if it was edited
        const { [id]: _, ...restEditedUsers } = state.editedUsers;
        return {
          deletedUserIds: newDeletedIds,
          editedUsers: restEditedUsers,
        };
      }
    });
  },
  getNextId: () => {
    const { localUsers } = get();
    const maxId = Math.max(
      ...localUsers.map((u) => u.id),
      0 // fallback if array is empty
    );
    return maxId + 1;
  },
  isUserDeleted: (id) => {
    return get().deletedUserIds.includes(id);
  },
  getEditedUser: (id) => {
    return get().editedUsers[id];
  },
}));

