import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-tn flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="text-6xl">🔍</span>
      <h1 className="mt-4 text-3xl">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">
        The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/templates" className="btn-ghost">Browse templates</Link>
        <Link href="/tools" className="btn-ghost">Explore tools</Link>
      </div>
    </section>
  );
}
