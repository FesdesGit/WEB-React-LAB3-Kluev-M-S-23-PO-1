import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import type { ReactNode } from 'react';
import { UserCard } from './UserCard';

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

const user = {
  id: 1,
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily@example.com',
  phone: '+123',
  age: 29,
  gender: 'female' as const,
  role: 'admin',
};

describe('UserCard', () => {
  it('отображает переданные данные пользователя', () => {
    render(
      <UserCard
        user={user}
        role="user"
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(screen.getByText('Emily Johnson')).toBeInTheDocument();
    expect(screen.getByText('emily@example.com')).toBeInTheDocument();
  });

  it('обычный пользователь не видит кнопку удаления', () => {
    render(
      <UserCard
        user={user}
        role="user"
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(
      screen.queryByRole('button', { name: /удалить/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /изменить/i }),
    ).toBeInTheDocument();
  });

  it('администратор видит кнопку удаления и может её вызвать', async () => {
    const onDelete = vi.fn();

    render(
      <UserCard
        user={user}
        role="admin"
        onEdit={vi.fn()}
        onDelete={onDelete}
      />,
    );

    const btn = screen.getByRole('button', { name: /удалить/i });
    expect(btn).toBeInTheDocument();

    await userEvent.click(btn);
    expect(onDelete).toHaveBeenCalledWith(user);
  });
});