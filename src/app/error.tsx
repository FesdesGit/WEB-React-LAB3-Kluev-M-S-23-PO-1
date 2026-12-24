'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl p-6 text-center">
      <h2 className="text-xl font-bold">Ошибка загрузки</h2>
      <p className="mt-2 opacity-70">{error.message}</p>
      <button className="btn btn-primary mt-4" onClick={reset}>
        Повторить
      </button>
    </div>
  );
}