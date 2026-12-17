import { ReactNode } from "react";
import { Navbar } from "./Navbar";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[30rem] h-[30rem] rounded-full bg-emerald-200/30 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] rounded-full bg-orange-100/60 blur-[110px] pointer-events-none" />
      <Navbar />
      <main className="flex-1 pt-[72px] flex flex-col relative z-10">{children}</main>
    </div>
  );
}
