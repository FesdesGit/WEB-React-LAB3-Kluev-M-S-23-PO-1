'use server';

import { updateTag } from 'next/cache';
import { auth } from '@/auth';
import { userDraftSchema } from '@/schemas/user.schema';
import {
  createUserRemote,
  deleteUserRemote,
  updateUserRemote,
} from '@/lib/users-api';
import type { ActionResult } from '@/types/action';

export async function createUserAction(raw: unknown): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user) {
    return { ok: false, kind: 'auth', message: 'Требуется вход в систему' };
  }

  const parsed = userDraftSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      kind: 'validation',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await createUserRemote(parsed.data);
  updateTag('users');
  return { ok: true };
}

export async function updateUserAction(
  id: number,
  raw: unknown,
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user) {
    return { ok: false, kind: 'auth', message: 'Требуется вход в систему' };
  }

  const parsed = userDraftSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      kind: 'validation',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await updateUserRemote(id, parsed.data);
  updateTag('users');
  updateTag(`user-${id}`);
  return { ok: true };
}

export async function deleteUserAction(id: number): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user) {
    return { ok: false, kind: 'auth', message: 'Требуется вход в систему' };
  }
  if (session.user.role !== 'admin') {
    return {
      ok: false,
      kind: 'forbidden',
      message: 'Удаление доступно только администратору',
    };
  }

  await deleteUserRemote(id);
  updateTag('users');
  return { ok: true };
}