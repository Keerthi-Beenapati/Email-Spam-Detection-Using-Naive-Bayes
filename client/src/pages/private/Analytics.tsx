import { PrivateLayout } from "@/components/layout/PrivateLayout";
import { useAnalytics } from "@/hooks/use-predictions";
import { motion } from "framer-motion";
import { Loader2, Activity, ShieldAlert, ShieldCheck } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

export function Analytics() {
  const { data: stats, isLoading } = useAnalytics();
  if (isLoading || !stats) return <PrivateLayout><div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div></PrivateLayout>;
  const data = [{ name: "Spam", value: stats.spamCount }, { name: "Appears safe", value: stats.hamCount }].filter((item) => item.value > 0);
  const colors = ["#e05252", "#0f9b72"];

  return <PrivateLayout><motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-7">
    <div><p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700 mb-2">Insights</p><h1 className="text-3xl font-extrabold text-slate-900">Detection analytics</h1><p className="text-muted-foreground mt-1">Statistics from your own saved email checks.</p></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Metric icon={Activity} label="Total checked" value={stats.totalChecked} />
      <Metric icon={ShieldAlert} label="Spam detected" value={stats.spamCount} />
      <Metric icon={ShieldCheck} label="Appears safe" value={stats.hamCount} />
    </div>
    <section className="glass-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div><h2 className="text-xl font-bold text-slate-900">Your classification breakdown</h2><p className="text-sm text-slate-600 mt-2 leading-6">This chart summarizes the results saved under your account. It updates as you analyze more email messages.</p><div className="mt-6 space-y-3"><div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-slate-600"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Spam</span><strong className="text-slate-900">{stats.spamCount}</strong></div><div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-slate-600"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Appears safe</span><strong className="text-slate-900">{stats.hamCount}</strong></div></div></div>
      <div className="h-[260px] min-w-0">{data.length ? <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={65} outerRadius={95} paddingAngle={4}>{data.map((entry, index) => <Cell key={entry.name} fill={colors[index]} />)}</Pie><RechartsTooltip /></PieChart></ResponsiveContainer> : <div className="h-full grid place-items-center text-sm text-slate-400">No analysis results yet</div>}</div>
    </section>
    <p className="text-xs text-slate-500">Model accuracy is not displayed because a reliable accuracy calculation requires ground-truth labels for each email.</p>
  </motion.div></PrivateLayout>;
}

function Metric({ icon: Icon, label, value }: any) { return <div className="glass-card rounded-2xl p-5 flex items-center gap-4"><div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 grid place-items-center"><Icon size={20} /></div><div><p className="text-sm text-slate-500 font-medium">{label}</p><p className="text-2xl font-extrabold text-slate-900">{value}</p></div></div>; }
