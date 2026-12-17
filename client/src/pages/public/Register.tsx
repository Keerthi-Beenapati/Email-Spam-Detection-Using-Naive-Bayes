import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/use-auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2, Mail, ShieldCheck, LockKeyhole, UserRound, ArrowRight } from "lucide-react";
import { z } from "zod";
import { api } from "@shared/routes";

export function Register() {
  const { register, isRegistering } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<z.infer<typeof api.auth.register.input>>({
    resolver: zodResolver(api.auth.register.input),
    defaultValues: { name: "", email: "", password: "" },
  });

  return (
    <PublicLayout>
      <div className="auth-shell auth-shell-register">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="auth-card">
          <div className="auth-brand-mark"><ShieldCheck size={25} /></div>
          <div className="mb-7">
            <p className="auth-eyebrow">GET STARTED</p>
            <h1 className="auth-heading">Create your account.</h1>
            <p className="auth-subtitle">Set up your secure email analysis workspace.</p>
          </div>
          <form onSubmit={form.handleSubmit((data) => register({ ...data, name: data.name.trim(), email: data.email.trim() }))} className="space-y-4">
            <div className="space-y-2"><Label htmlFor="name" className="auth-label">Full name</Label><div className="auth-input-wrap"><UserRound size={18} /><Input id="name" autoComplete="name" placeholder="Your name" className="auth-input" {...form.register("name")} /></div>{form.formState.errors.name && <p className="auth-field-error">{form.formState.errors.name.message}</p>}</div>
            <div className="space-y-2"><Label htmlFor="email" className="auth-label">Email address</Label><div className="auth-input-wrap"><Mail size={18} /><Input id="email" type="email" autoComplete="email" placeholder="name@example.com" className="auth-input" {...form.register("email")} /></div>{form.formState.errors.email && <p className="auth-field-error">{form.formState.errors.email.message}</p>}</div>
            <div className="space-y-2"><Label htmlFor="password" className="auth-label">Create password</Label><div className="auth-input-wrap"><LockKeyhole size={18} /><Input id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Minimum 6 characters" className="auth-input pr-10" {...form.register("password")} /><button type="button" className="auth-password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{form.formState.errors.password && <p className="auth-field-error">{form.formState.errors.password.message}</p>}</div>
            <Button type="submit" disabled={isRegistering} className="auth-submit mt-2">{isRegistering ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating account...</> : <>Create account <ArrowRight size={18} className="ml-2" /></>}</Button>
          </form>
          <p className="auth-switch">Already registered? <Link href="/login">Sign in instead</Link></p>
          <div className="auth-security-note"><LockKeyhole size={14} /> Your password is securely hashed before storage.</div>
        </motion.section>
        <motion.aside initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="auth-aside">
          <div className="auth-aside-orb" />
          <div className="relative z-10"><span className="auth-aside-kicker">A CLEARER VIEW OF YOUR INBOX</span><h2>Make every email decision with more confidence.</h2><p>Create an account to classify suspicious messages, track your checks, and view personal detection analytics.</p><div className="auth-aside-points"><span><ShieldCheck size={17} /> Personal detection dashboard</span><span><LockKeyhole size={17} /> Password-protected access</span></div></div>
          <div className="auth-aside-footer">SENTINEL <span>•</span> EMAIL THREAT DETECTION</div>
        </motion.aside>
      </div>
    </PublicLayout>
  );
}
