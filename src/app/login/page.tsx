import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { LoginForm } from '@/components/LoginForm';

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect('/');

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">Вход</h1>
      <LoginForm />
    </main>
  );
}