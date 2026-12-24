'use client';

import Link from 'next/link';
import type { User } from '@/types/user';
import { useUIStore } from '@/stores/ui-store-provider';

export function UserCard({ user }: { user: User }) {
  const openEditForm = useUIStore((s) => s.openEditForm);
  const setPendingDelete = useUIStore((s) => s.setPendingDelete);

  const fullName = `${user.firstName} ${user.lastName}`;
  const avatar =
    user.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      fullName,
    )}&background=random`;

  return (
    <div className="card bg-base-100 shadow-md transition-shadow hover:shadow-lg">
      <div className="card-body items-center text-center">
        <div className="avatar">
          <div className="ring-primary ring-offset-base-100 w-20 rounded-full ring ring-offset-2">
            <img src={avatar} alt={fullName} />
          </div>
        </div>

        <Link
          href={`/users/${user.id}`}
          className="card-title link-hover hover:text-primary"
        >
          {fullName}
        </Link>
        <span className="badge badge-outline">{user.role ?? 'user'}</span>

        <div className="mt-2 space-y-0.5 text-sm opacity-80">
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <p className="opacity-70">
            {user.age} лет · {user.gender === 'male' ? 'Мужской' : 'Женский'}
          </p>
        </div>

        <div className="card-actions mt-3">
          <button
            className="btn btn-info btn-outline btn-sm"
            onClick={() =>
              openEditForm({
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
              })
            }
          >
            Изменить
          </button>
          <button
            className="btn btn-error btn-outline btn-sm"
            onClick={() =>
              setPendingDelete({
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
              })
            }
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
}