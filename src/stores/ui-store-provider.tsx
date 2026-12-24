'use client';

import { createContext, useContext, useRef } from 'react';
import { useStore } from 'zustand';
import { createUIStore, type UIState, type UIStoreApi } from './ui-store';

const UIStoreContext = createContext<UIStoreApi | null>(null);

export function UIStoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<UIStoreApi>(null);
  if (!storeRef.current) {
    storeRef.current = createUIStore();
  }
  return (
    <UIStoreContext.Provider value={storeRef.current}>
      {children}
    </UIStoreContext.Provider>
  );
}

export function useUIStore<T>(selector: (state: UIState) => T): T {
  const store = useContext(UIStoreContext);
  if (!store) {
    throw new Error('useUIStore must be used within UIStoreProvider');
  }
  return useStore(store, selector);
}