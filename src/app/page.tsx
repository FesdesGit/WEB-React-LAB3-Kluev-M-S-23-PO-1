import { fetchUsers } from '@/lib/users-api';
import { UsersView } from '@/components/UsersView';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? '';
  const initialData = await fetchUsers({ limit: 9, skip: 0, q: query || undefined });

  return (
    <main className="mx-auto max-w-6xl p-6">
      <UsersView
        key={query}
        initialUsers={initialData.users}
        total={initialData.total}
      />
    </main>
  );
}