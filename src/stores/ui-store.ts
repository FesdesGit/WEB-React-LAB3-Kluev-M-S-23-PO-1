import { createStore } from 'zustand/vanilla';

export interface UIState {
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  isFormOpen: boolean;
  editingUser: { id: number; firstName: string; lastName: string } | null;
  openCreateForm: () => void;
  openEditForm: (user: { id: number; firstName: string; lastName: string }) => void;
  closeForm: () => void;

  pendingDelete: { id: number; firstName: string; lastName: string } | null;
  setPendingDelete: (
    user: { id: number; firstName: string; lastName: string } | null,
  ) => void;
}

export type UIStoreApi = ReturnType<typeof createUIStore>;

export function createUIStore() {
  return createStore<UIState>((set) => ({
    searchQuery: '',
    setSearchQuery: (q) => set({ searchQuery: q }),

    isFormOpen: false,
    editingUser: null,
    openCreateForm: () => set({ isFormOpen: true, editingUser: null }),
    openEditForm: (user) => set({ isFormOpen: true, editingUser: user }),
    closeForm: () => set({ isFormOpen: false, editingUser: null }),

    pendingDelete: null,
    setPendingDelete: (user) => set({ pendingDelete: user }),
  }));
}