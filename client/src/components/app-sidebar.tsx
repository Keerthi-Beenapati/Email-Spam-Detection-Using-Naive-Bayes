import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  ScanSearch, 
  History, 
  LineChart, 
  Settings,
  ShieldAlert
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Detect Spam", url: "/detect", icon: ScanSearch },
  { title: "History", url: "/history", icon: History },
  { title: "Analytics", url: "/analytics", icon: LineChart },
  { title: "Profile", url: "/profile", icon: Settings },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  return (
    <Sidebar className="border-r border-slate-200 bg-white">
      <SidebarHeader className="h-[72px] flex items-center px-5 border-b border-slate-200">
        <Link href="/dashboard" className="flex items-center gap-3 group w-full">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-700 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-900/10 transition-all">
            <ShieldAlert className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-slate-900">
            Sentinel<span className="text-emerald-700">.ai</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-4 py-6">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-4">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {items.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <Link 
                        href={item.url}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                          isActive 
                            ? "bg-emerald-50 text-emerald-800 shadow-sm" 
                            : "text-slate-600 hover:bg-slate-50 hover:text-emerald-800"
                        }`}
                      >
                        <item.icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                        <span className="font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-700 to-teal-600 flex items-center justify-center text-sm font-bold border border-white/30">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-slate-500 hover:text-destructive hover:bg-red-50 transition-colors"
          onClick={() => logout()}
        >
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
