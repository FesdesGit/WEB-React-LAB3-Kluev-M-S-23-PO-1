'use client';

import { useState, type FormEvent } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setPending(true);
    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });
    setPending(false);

    if (res?.error) {
      setError('Неверный email или пароль');
      return;
    }
    router.push('/');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="card bg-base-100 shadow-md">
      <div className="card-body gap-3">
        <label className="form-control w-full">
          <span className="label-text mb-1">Email</span>
          <input
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>

        <label className="form-control w-full">
          <span className="label-text mb-1">Пароль</span>
          <input
            type="password"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>

        {error && <div className="alert alert-error text-sm">{error}</div>}

        <button
          type="submit"
          className="btn btn-primary mt-2"
          disabled={pending}
        >
          {pending && <span className="loading loading-spinner loading-sm" />}
          Войти
        </button>

        <p className="mt-2 text-xs opacity-70">
          Демо-аккаунты: <br />
          user@example.com / user123 <br />
          admin@example.com / admin123
        </p>
      </div>
    </form>
  );
}