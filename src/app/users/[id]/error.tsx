'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function UserDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-xl p-6">
      <div className="card bg-base-100 shadow-md">
        <div className="card-body items-center text-center">
          <h2 className="card-title text-error">
            Не удалось загрузить пользователя
          </h2>
          <p className="mt-2 opacity-70">
            {error.message || 'Произошла непредвиденная ошибка.'}
          </p>

          <div className="card-actions mt-4">
            <button className="btn btn-primary" onClick={() => reset()}>
              Попробовать снова
            </button>
            <Link href="/" className="btn btn-ghost">
              К списку пользователей
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}