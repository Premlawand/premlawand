import { ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-screen items-center justify-center px-4">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
      <div className="panel relative max-w-md p-8 text-center">
        <ShieldAlert size={32} className="mx-auto text-amber" aria-hidden="true" />
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-amber">Error 404 · Resource not found</p>
        <h1 className="mt-3 text-2xl font-semibold text-fg">This page is not on the network.</h1>
        <p className="mt-2 text-sm text-muted">The resource you requested doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn btn-primary mt-6">
          Return to base
        </Link>
      </div>
    </main>
  );
}
