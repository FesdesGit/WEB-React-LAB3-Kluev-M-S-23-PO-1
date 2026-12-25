'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import type { User } from '@/types/user';
import { userDraftSchema, type UserDraftInput } from '@/schemas/user.schema';
import type { ActionResult } from '@/types/action';

interface UserFormProps {
  open: boolean;
  initial: User | null;
  onSubmit: (draft: UserDraftInput) => Promise<ActionResult>;
  onClose: () => void;
}

const EMPTY: UserDraftInput = {
  firstName: '',
  lastName: '',
  age: 18,
  gender: 'male',
  email: '',
  phone: '',
  image: '',
  role: 'user',
};

export function UserForm({ open, initial, onSubmit, onClose }: UserFormProps) {
  const [draft, setDraft] = useState<UserDraftInput>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      if (initial) {
        setDraft({
          firstName: initial.firstName,
          lastName: initial.lastName,
          age: initial.age,
          gender: initial.gender,
          email: initial.email,
          phone: initial.phone,
          image: initial.image ?? '',
          role: initial.role ?? 'user',
        });
      } else {
        setDraft(EMPTY);
      }
      setErrors({});
      setFormError(null);
    }
  }, [open, initial]);

  const set = <K extends keyof UserDraftInput>(
    key: K,
    value: UserDraftInput[K],
  ) => setDraft((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setFormError(null);

    const parsed = userDraftSchema.safeParse(draft);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const next: Record<string, string> = {};
      for (const [key, messages] of Object.entries(fieldErrors)) {
        if (messages && messages.length > 0) next[key] = messages[0];
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const result = await onSubmit(parsed.data);
      if (result.ok) {
        onClose();
        return;
      }

      if (result.kind === 'validation') {
        const next: Record<string, string> = {};
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          if (messages && messages.length > 0) next[key] = messages[0];
        }
        setErrors(next);
      } else {
        setFormError(result.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-xl">
        <h3 className="mb-4 text-lg font-bold">
          {initial ? 'Редактирование пользователя' : 'Новый пользователь'}
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Имя" error={errors.firstName}>
              <input
                className="input input-bordered w-full"
                value={draft.firstName}
                onChange={(e) => set('firstName', e.target.value)}
              />
            </Field>
            <Field label="Фамилия" error={errors.lastName}>
              <input
                className="input input-bordered w-full"
                value={draft.lastName}
                onChange={(e) => set('lastName', e.target.value)}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Возраст" error={errors.age}>
              <input
                type="number"
                className="input input-bordered w-full"
                value={draft.age}
                onChange={(e) => set('age', Number(e.target.value))}
              />
            </Field>
            <Field label="Пол" error={errors.gender}>
              <select
                className="select select-bordered w-full"
                value={draft.gender}
                onChange={(e) =>
                  set('gender', e.target.value as UserDraftInput['gender'])
                }
              >
                <option value="male">Мужской</option>
                <option value="female">Женский</option>
              </select>
            </Field>
          </div>

          <Field label="Email" error={errors.email}>
            <input
              className="input input-bordered w-full"
              value={draft.email}
              onChange={(e) => set('email', e.target.value)}
            />
          </Field>

          <Field label="Телефон" error={errors.phone}>
            <input
              className="input input-bordered w-full"
              value={draft.phone}
              onChange={(e) => set('phone', e.target.value)}
            />
          </Field>

          <Field label="Роль" error={errors.role}>
            <input
              className="input input-bordered w-full"
              value={draft.role}
              onChange={(e) => set('role', e.target.value)}
            />
          </Field>

          <Field label="Аватар (URL)" error={errors.image}>
            <input
              className="input input-bordered w-full"
              value={draft.image}
              onChange={(e) => set('image', e.target.value)}
            />
          </Field>

          {formError && (
            <div className="alert alert-error text-sm">{formError}</div>
          )}

          <div className="modal-action">
            <button
              type="button"
              className="btn"
              onClick={onClose}
              disabled={submitting}
            >
              Отмена
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting && (
                <span className="loading loading-spinner loading-sm" />
              )}
              Сохранить
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop bg-black/40" onClick={onClose} />
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="form-control w-full">
      <span className="label-text mb-1">{label}</span>
      {children}
      {error && <span className="text-error mt-1 text-xs">{error}</span>}
    </label>
  );
}