import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginData } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2, Mail, ShieldCheck, LockKeyhole, ArrowRight } from "lucide-react";

export function Login() {
  const { login, isLoggingIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <PublicLayout>
      <div className="auth-shell">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="auth-card">
          <div className="auth-brand-mark"><ShieldCheck size={25} /></div>
          <div className="mb-8">
            <p className="auth-eyebrow">SECURE WORKSPACE</p>
            <h1 className="auth-heading">Welcome back.</h1>
            <p className="auth-subtitle">Sign in to continue protecting your inbox.</p>
          </div>

          <form onSubmit={form.handleSubmit((data) => login({ email: data.email.trim(), password: data.password }))} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="auth-label">Email address</Label>
              <div className="auth-input-wrap"><Mail size={18} /><Input id="email" type="email" autoComplete="email" placeholder="name@example.com" className="auth-input" {...form.register("email")} /></div>
              {form.formState.errors.email && <p className="auth-field-error">{form.formState.errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between"><Label htmlFor="password" className="auth-label">Password</Label><span className="text-xs text-muted-foreground">At least 6 characters</span></div>
              <div className="auth-input-wrap"><LockKeyhole size={18} /><Input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" className="auth-input pr-10" {...form.register("password")} /><button type="button" className="auth-password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
              {form.formState.errors.password && <p className="auth-field-error">{form.formState.errors.password.message}</p>}
            </div>
            <Button type="submit" disabled={isLoggingIn} className="auth-submit">{isLoggingIn ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Signing in...</> : <>Sign in <ArrowRight size={18} className="ml-2" /></>}</Button>
          </form>
          <p className="auth-switch">New to Sentinel? <Link href="/register">Create an account</Link></p>
          <div className="auth-security-note"><LockKeyhole size={14} /> Your session is protected with secure authentication.</div>
        </motion.section>
        <motion.aside initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="auth-aside">
          <div className="auth-aside-orb" />
          <div className="relative z-10">
            <span className="auth-aside-kicker">EMAIL SECURITY, SIMPLIFIED</span>
            <h2>Spot suspicious messages before they become a problem.</h2>
            <p>Analyze email content with a Naive Bayes classifier, review previous checks, and keep your inbox decisions in one place.</p>
            <div className="auth-aside-points"><span><ShieldCheck size={17} /> Spam and ham classification</span><span><LockKeyhole size={17} /> Private account history</span></div>
          </div>
          <div className="auth-aside-footer">SENTINEL <span>•</span> EMAIL THREAT DETECTION</div>
        </motion.aside>
      </div>
    </PublicLayout>
  );
}
