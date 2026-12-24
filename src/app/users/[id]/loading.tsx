export default function UserDetailLoading() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <div className="skeleton mb-4 h-10 w-36 rounded-btn" />

      <div className="card bg-base-100 shadow-md">
        <div className="card-body items-center text-center">
          <div className="skeleton h-24 w-24 rounded-full" />
          <div className="skeleton mt-2 h-7 w-48" />
          <div className="skeleton h-5 w-20 rounded-full" />

          <div className="mt-4 w-full max-w-xs space-y-2">
            <div className="skeleton mx-auto h-4 w-56" />
            <div className="skeleton mx-auto h-4 w-40" />
            <div className="skeleton mx-auto h-4 w-48" />
          </div>
        </div>
      </div>
    </main>
  );
}