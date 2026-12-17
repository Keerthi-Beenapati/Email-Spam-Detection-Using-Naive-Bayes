import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./hooks/use-auth";
import NotFound from "@/pages/not-found";

// Pages
import { Home } from "./pages/public/Home";
import { Login } from "./pages/public/Login";
import { Register } from "./pages/public/Register";
import { Dashboard } from "./pages/private/Dashboard";
import { Detect } from "./pages/private/Detect";
import { History } from "./pages/private/History";
import { Analytics } from "./pages/private/Analytics";
import { Profile } from "./pages/private/Profile";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home}/>
      <Route path="/login" component={Login}/>
      <Route path="/register" component={Register}/>

      {/* Private Routes */}
      <Route path="/dashboard" component={Dashboard}/>
      <Route path="/detect" component={Detect}/>
      <Route path="/history" component={History}/>
      <Route path="/analytics" component={Analytics}/>
      <Route path="/profile" component={Profile}/>

      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AuthProvider>
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
