'use client';

import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

export function UserBadge() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <span className="loading loading-spinner loading-sm" />;
  }

  if (!session?.user) {
    return (
      <Link href="/login" className="btn btn-ghost btn-sm">
        Войти
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="badge badge-outline">{session.user.role}</span>
      <span className="hidden text-sm sm:inline">{session.user.email}</span>
      <button
        className="btn btn-ghost btn-sm"
        onClick={() => void signOut({ callbackUrl: '/' })}
      >
        Выйти
      </button>
    </div>
  );
}