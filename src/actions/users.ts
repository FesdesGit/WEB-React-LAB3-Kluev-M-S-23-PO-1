'use server';

import { updateTag } from 'next/cache';
import {
  createUserRemote,
  deleteUserRemote,
  updateUserRemote,
} from '@/lib/users-api';
import type { UserDraft } from '@/types/user';

export async function createUserAction(draft: UserDraft) {
  await createUserRemote(draft);
  updateTag('users');
  return { ok: true };
}

export async function updateUserAction(id: number, draft: UserDraft) {
  await updateUserRemote(id, draft);
  updateTag('users');
  updateTag(`user-${id}`);
  return { ok: true };
}

export async function deleteUserAction(id: number) {
  await deleteUserRemote(id);
  updateTag('users');
  return { ok: true };
}