import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { UserForm } from './UserForm';
import type { ActionResult } from '@/types/action';

describe('UserForm', () => {
  it('показывает сообщение Zod при неверном email', async () => {
    render(
      <UserForm
        open
        initial={null}
        onSubmit={vi.fn()}
        onClose={vi.fn()}
      />,
    );

    await userEvent.type(screen.getByLabelText(/email/i), 'not-an-email');
    await userEvent.click(screen.getByRole('button', { name: /сохранить/i }));

    expect(await screen.findByText('Некорректный email')).toBeInTheDocument();
  });

  it('вызывает onSubmit при корректном вводе', async () => {
    const onSubmit = vi.fn(
      async (): Promise<ActionResult> => ({ ok: true }),
    );

    render(
      <UserForm
        open
        initial={null}
        onSubmit={onSubmit}
        onClose={vi.fn()}
      />,
    );

    await userEvent.type(screen.getByLabelText(/имя/i), 'Иван');
    await userEvent.type(screen.getByLabelText(/фамилия/i), 'Петров');
    await userEvent.type(screen.getByLabelText(/email/i), 'ivan@example.com');

    const ageInput = screen.getByLabelText(/возраст/i);
    await userEvent.clear(ageInput);
    await userEvent.type(ageInput, '25');

    await userEvent.click(screen.getByRole('button', { name: /сохранить/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          firstName: 'Иван',
          lastName: 'Петров',
          email: 'ivan@example.com',
          age: 25,
        }),
      );
    });
  });
});