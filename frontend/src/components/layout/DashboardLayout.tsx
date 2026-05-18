import { LogOut, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useAuth } from "../../hooks/useAuth";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              GigFlow Smart Leads
            </p>
            <h1 className="text-xl font-black text-slate-950 sm:text-2xl">
              Lead Management Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm sm:block">
              <div className="font-semibold text-slate-900">{user?.name}</div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <ShieldCheck size={12} />
                {user?.role}
              </div>
            </div>

            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </section>
    </main>
  );
};