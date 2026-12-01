import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 py-24">
      <h1 className="text-xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-muted">This address does not match anything in the portal.</p>
      <Link href="/" className="btn btn-primary mt-4">Go to the portal</Link>
    </main>
  );
}
