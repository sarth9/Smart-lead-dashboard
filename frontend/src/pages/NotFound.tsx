import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          404
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-950">
          Page not found
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Go to dashboard
        </Link>
      </section>
    </main>
  );
};