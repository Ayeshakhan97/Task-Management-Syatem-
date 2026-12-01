import Link from "next/link";

export default function NotFound() {
  return (
    <div className="panel panel-body max-w-xl">
      <h1 className="text-lg font-extrabold">This page is not available</h1>
      <p className="mt-2 text-muted">The record does not exist, or it is outside what your account is allowed to see.</p>
      <Link href="/" className="btn btn-primary mt-4">Go to the dashboard</Link>
    </div>
  );
}
