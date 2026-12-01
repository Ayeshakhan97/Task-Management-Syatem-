"use client";

export default function PortalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="panel panel-body max-w-xl" role="alert">
      <h1 className="text-lg font-extrabold">This page could not be loaded</h1>
      <p className="mt-2 text-muted">
        Try again. If it keeps happening, tell your system administrator{error.digest ? ` and quote reference ${error.digest}` : ""}.
      </p>
      <button className="btn btn-primary mt-4" onClick={reset}>Try again</button>
    </div>
  );
}
