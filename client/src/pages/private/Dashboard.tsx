import { PrivateLayout } from "@/components/layout/PrivateLayout";
import { useAnalytics } from "@/hooks/use-predictions";
import { motion } from "framer-motion";
import { Shield, ShieldAlert, Activity, Target, Loader2, ScanSearch, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function Dashboard() {
  const { data: stats, isLoading } = useAnalytics();
  if (isLoading || !stats) return <PrivateLayout><div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div></PrivateLayout>;

  return (
    <PrivateLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700 mb-2">Overview</p><h1 className="text-3xl font-display font-extrabold text-slate-900">Your dashboard</h1><p className="text-muted-foreground mt-1">A personal overview of the email messages you have checked.</p></div>
          <Link href="/detect" className="inline-flex items-center justify-center gap-2 rounded-xl px-5 h-11 bg-emerald-700 text-white text-sm font-bold hover:bg-emerald-800 transition-colors">Analyze an email <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Emails analyzed" value={stats.totalChecked.toLocaleString()} icon={Activity} tone="emerald" />
          <StatCard title="Spam detected" value={stats.spamCount.toLocaleString()} icon={ShieldAlert} tone="rose" />
          <StatCard title="Appears safe" value={stats.hamCount.toLocaleString()} icon={Shield} tone="teal" />
          <StatCard title="Measured accuracy" value={stats.accuracy == null ? "Not measured" : `${stats.accuracy}%`} icon={Target} tone="orange" />
        </div>
        <section className="glass-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 grid place-items-center shrink-0"><ScanSearch size={23} /></div><div><h2 className="text-lg font-bold text-slate-900">Start a new email check</h2><p className="text-sm text-slate-600 mt-1 max-w-2xl leading-6">Paste the subject and body of a suspicious email. The Naive Bayes classifier will estimate whether the message resembles spam or legitimate email, and save the result to your history.</p><Link href="/detect" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 mt-4 hover:text-emerald-900">Open spam detector <ArrowRight size={15} /></Link></div></div>
        </section>
        <p className="text-xs text-slate-500">Note: accuracy requires verified labels for messages. This dashboard does not invent an accuracy percentage from predictions alone.</p>
      </motion.div>
    </PrivateLayout>
  );
}

function StatCard({ title, value, icon: Icon, tone }: any) {
  const tones: Record<string, string> = { emerald: "bg-emerald-50 text-emerald-700", rose: "bg-rose-50 text-rose-600", teal: "bg-teal-50 text-teal-700", orange: "bg-orange-50 text-orange-600" };
  return <div className="glass-card rounded-2xl p-5"><div className="flex items-center justify-between mb-5"><p className="text-sm font-semibold text-slate-500">{title}</p><div className={`w-10 h-10 rounded-xl grid place-items-center ${tones[tone]}`}><Icon size={19} /></div></div><p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">{value}</p></div>;
}
