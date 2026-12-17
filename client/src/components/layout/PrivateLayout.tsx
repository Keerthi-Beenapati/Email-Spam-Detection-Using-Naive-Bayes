import { ReactNode, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../app-sidebar";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Loader2, ShieldCheck } from "lucide-react";

export function PrivateLayout({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) setLocation("/login");
  }, [user, isLoading, setLocation]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-background"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  if (!user) return null;

  return (
    <SidebarProvider style={{ "--sidebar-width": "17rem" } as React.CSSProperties}>
      <div className="flex min-h-screen w-full bg-background relative">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0 relative z-10">
          <header className="h-[72px] flex items-center justify-between px-5 sm:px-8 border-b border-slate-200 bg-white/85 backdrop-blur-xl sticky top-0 z-20">
            <div className="flex items-center gap-4"><SidebarTrigger className="hover:bg-emerald-50 text-slate-500 hover:text-emerald-700" /><div className="hidden sm:block"><p className="text-sm font-bold text-slate-800">Email security workspace</p><p className="text-xs text-slate-500">Review and classify messages</p></div></div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-2"><ShieldCheck size={14} /> Secure session</div>
          </header>
          <main className="flex-1 p-4 sm:p-8 overflow-y-auto"><div className="max-w-6xl mx-auto">{children}</div></main>
        </div>
      </div>
    </SidebarProvider>
  );
}
