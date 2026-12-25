'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import type { User } from '@/types/user';
import type { UserDraftInput } from '@/schemas/user.schema';
import type { ActionResult } from '@/types/action';
import { useUIStore } from '@/stores/ui-store-provider';
import {
  createUserAction,
  deleteUserAction,
  updateUserAction,
} from '@/actions/users';
import { UserCard } from './UserCard';
import { UserForm } from './UserForm';
import { ConfirmDialog } from './ConfirmDialog';
import { UserBadge } from './UserBadge';

interface UsersViewProps {
  initialUsers: User[];
  total: number;
}

export function UsersView({ initialUsers, total }: UsersViewProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const authRole = session?.user?.role ?? null;

  const [users, setUsers] = useState<User[]>(initialUsers);
  const [hasMore, setHasMore] = useState(initialUsers.length < total);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const searchQuery = useUIStore((s) => s.searchQuery);
  const setSearchQuery = useUIStore((s) => s.setSearchQuery);

  const isFormOpen = useUIStore((s) => s.isFormOpen);
  const editingUser = useUIStore((s) => s.editingUser);
  const openCreateForm = useUIStore((s) => s.openCreateForm);
  const openEditForm = useUIStore((s) => s.openEditForm);
  const closeForm = useUIStore((s) => s.closeForm);

  const pendingDelete = useUIStore((s) => s.pendingDelete);
  const setPendingDelete = useUIStore((s) => s.setPendingDelete);

  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const t = setTimeout(() => {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set('q', searchQuery.trim());
      startTransition(() => {
        router.push(params.toString() ? `/?${params.toString()}` : '/');
      });
    }, 400);

    return () => clearTimeout(t);
  }, [searchQuery, router]);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    setError(null);

    try {
      const sp = new URLSearchParams({
        limit: '9',
        skip: String(users.length),
      });
      if (searchQuery.trim()) sp.set('q', searchQuery.trim());

      const res = await fetch(`/api/users?${sp.toString()}`);
      if (!res.ok) throw new Error('Не удалось загрузить следующую порцию');

      const data = await res.json();

      const existingIds = new Set(users.map((u) => u.id));
      const fresh = (data.users as User[]).filter(
        (u) => !existingIds.has(u.id),
      );
      const merged = [...users, ...fresh];

      setUsers(merged);
      setHasMore(merged.length < data.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка');
    } finally {
      setLoadingMore(false);
    }
  };

  const handleRefresh = async () => {
    setError(null);

    startTransition(async () => {
      try {
        const sp = new URLSearchParams({ limit: '9', skip: '0' });
        if (searchQuery.trim()) sp.set('q', searchQuery.trim());

        const res = await fetch(`/api/users?${sp.toString()}`);
        if (!res.ok) throw new Error('Не удалось обновить список');

        const data = await res.json();
        setUsers(data.users);
        setHasMore(data.users.length < data.total);
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка обновления');
      }
    });
  };

  const handleSubmit = async (
    draft: UserDraftInput,
  ): Promise<ActionResult> => {
    setError(null);

    let result: ActionResult;

    if (editingUser) {
      result = await updateUserAction(editingUser.id, draft);
      if (result.ok) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingUser.id ? { ...u, ...draft } : u,
          ),
        );
      }
    } else {
      result = await createUserAction(draft);
      if (result.ok) {
        const created: User = { ...draft, id: Date.now() };
        setUsers((prev) => [created, ...prev]);
      }
    }

    if (!result.ok && result.kind !== 'validation') {
      setError(result.message);
    }

    return result;
  };

  const handleDelete = async () => {
    const target = pendingDelete;
    if (!target) return;

    setError(null);

    const result = await deleteUserAction(target.id);
    if (result.ok) {
      setUsers((prev) => prev.filter((u) => u.id !== target.id));
      setPendingDelete(null);
    } else {
      setError(result.kind === 'forbidden' ? result.message : 'Не удалось удалить пользователя');
      setPendingDelete(null);
    }
  };

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Пользователи</h1>
          <p className="text-sm opacity-70">
            Лабораторная №3 · Auth, Zod, тесты
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <UserBadge />

          <button
            className="btn btn-ghost"
            onClick={() => void handleRefresh()}
            disabled={isPending}
          >
            {isPending ? 'Обновление…' : 'Обновить'}
          </button>

          {session?.user && (
            <button className="btn btn-primary" onClick={openCreateForm}>
              + Добавить
            </button>
          )}
        </div>
      </header>

      <div className="mb-4">
        <input
          className="input input-bordered w-full max-w-sm"
          placeholder="Поиск по имени или email…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {error && <div className="alert alert-error mb-4">{error}</div>}

      {users.length === 0 ? (
        <div className="py-20 text-center opacity-60">
          Пользователи не найдены
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((u) => (
            <UserCard
              key={u.id}
              user={u}
              role={authRole}
              onEdit={(user) =>
                openEditForm({
                  id: user.id,
                  firstName: user.firstName,
                  lastName: user.lastName,
                })
              }
              onDelete={(user) =>
                setPendingDelete({
                  id: user.id,
                  firstName: user.firstName,
                  lastName: user.lastName,
                })
              }
            />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            className="btn btn-outline"
            onClick={() => void loadMore()}
            disabled={loadingMore}
          >
            {loadingMore && (
              <span className="loading loading-spinner loading-sm" />
            )}
            Загрузить ещё
          </button>
        </div>
      )}

      <UserForm
        open={isFormOpen}
        initial={
          editingUser
            ? users.find((u) => u.id === editingUser.id) ?? null
            : null
        }
        onSubmit={handleSubmit}
        onClose={closeForm}
      />

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Удалить пользователя?"
        description={
          pendingDelete
            ? `${pendingDelete.firstName} ${pendingDelete.lastName} будет удалён.`
            : ''
        }
        onConfirm={() => void handleDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}