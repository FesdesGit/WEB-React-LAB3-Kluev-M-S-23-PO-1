import type { Metadata } from 'next';
import './globals.css';
import { UIStoreProvider } from '@/stores/ui-store-provider';

export const metadata: Metadata = {
  title: 'Users CRUD — Lab 2',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-theme="dark">
      <body className="bg-base-200 text-base-content min-h-screen">
        <UIStoreProvider>{children}</UIStoreProvider>
      </body>
    </html>
  );
}