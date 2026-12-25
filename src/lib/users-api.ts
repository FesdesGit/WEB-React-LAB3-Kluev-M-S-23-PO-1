import { cacheLife, cacheTag } from 'next/cache';
import type { User, UserDraft, UsersResponse } from '@/types/user';
import { usersResponseSchema, userSchema } from '@/schemas/api.schema';

const BASE_URL = 'https://dummyjson.com/users';

export async function fetchUsers({
  limit = 9,
  skip = 0,
  q,
}: {
  limit?: number;
  skip?: number;
  q?: string;
} = {}): Promise<UsersResponse> {
  'use cache';
  cacheTag('users');
  cacheLife('minutes');

  const url = q
    ? `${BASE_URL}/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
    : `${BASE_URL}?limit=${limit}&skip=${skip}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Не удалось загрузить пользователей (${res.status})`);
  }

  const json: unknown = await res.json();
  return usersResponseSchema.parse(json);
}

export async function fetchUser(id: number): Promise<User | null> {
  'use cache';
  cacheTag('users', `user-${id}`);
  cacheLife('minutes');

  const res = await fetch(`${BASE_URL}/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Не удалось загрузить пользователя (${res.status})`);
  }

  const json: unknown = await res.json();
  return userSchema.parse(json);
}

export async function createUserRemote(draft: UserDraft): Promise<User> {
  const res = await fetch(`${BASE_URL}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(draft),
  });
  if (!res.ok) {
    throw new Error(`Не удалось создать пользователя (${res.status})`);
  }

  const json: unknown = await res.json();
  return userSchema.parse(json);
}

export async function updateUserRemote(
  id: number,
  draft: UserDraft,
): Promise<User> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(draft),
  });
  if (!res.ok) {
    throw new Error(`Не удалось обновить пользователя (${res.status})`);
  }

  const json: unknown = await res.json();
  return userSchema.parse(json);
}

export async function deleteUserRemote(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    throw new Error(`Не удалось удалить пользователя (${res.status})`);
  }
}