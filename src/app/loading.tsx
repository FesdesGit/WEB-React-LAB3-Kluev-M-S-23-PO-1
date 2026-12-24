export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="skeleton mb-6 h-10 w-56" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-64 w-full" />
        ))}
      </div>
    </div>
  );
}