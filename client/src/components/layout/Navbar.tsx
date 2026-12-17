import { Link } from "wouter";
import { ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-900/10 group-hover:-translate-y-0.5 transition-transform">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">Sentinel<span className="text-emerald-700">.ai</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#features" className="text-sm font-semibold text-slate-500 hover:text-emerald-700 transition-colors">Features</Link>
          <Link href="/#accuracy" className="text-sm font-semibold text-slate-500 hover:text-emerald-700 transition-colors">How it works</Link>
        </nav>
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-emerald-700 transition-colors">Sign in</Link>
          <Link href="/register" className="inline-flex items-center justify-center rounded-xl px-4 sm:px-5 h-10 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 shadow-md shadow-emerald-900/10 transition-all">Get started</Link>
        </div>
      </div>
    </header>
  );
}
