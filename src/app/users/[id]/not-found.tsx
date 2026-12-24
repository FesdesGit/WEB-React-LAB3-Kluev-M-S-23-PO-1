import Link from 'next/link';

export default function UserNotFound() {
  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <h2 className="text-2xl font-bold">Пользователь не найден</h2>
      <p className="mt-2 opacity-70">
        Возможно, запись была удалена или указан неверный идентификатор.
      </p>
      <Link href="/" className="btn btn-primary mt-4">
        Вернуться к списку
      </Link>
    </main>
  );
}