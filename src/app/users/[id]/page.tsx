import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchUser } from '@/lib/users-api';

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await fetchUser(Number(id));

  if (!user) notFound();

  const avatar =
    user.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      `${user.firstName} ${user.lastName}`,
    )}&background=random`;

  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/" className="btn btn-ghost mb-4">
        ← Назад к списку
      </Link>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body items-center text-center">
          <div className="avatar">
            <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring ring-offset-2">
              <img src={avatar} alt={user.firstName} />
            </div>
          </div>
          <h1 className="card-title text-2xl">
            {user.firstName} {user.lastName}
          </h1>
          <span className="badge badge-outline">{user.role ?? 'user'}</span>

          <div className="mt-4 space-y-1 text-sm opacity-80">
            <p>Email: {user.email}</p>
            <p>Телефон: {user.phone}</p>
            <p>
              Возраст: {user.age} ·{' '}
              {user.gender === 'male' ? 'Мужской' : 'Женский'}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}