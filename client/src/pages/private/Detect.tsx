import { useState } from "react";
import { PrivateLayout } from "@/components/layout/PrivateLayout";
import { usePredict } from "@/hooks/use-predictions";
import { motion, AnimatePresence } from "framer-motion";
import { ScanSearch, ShieldCheck, ShieldAlert, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function Detect() {
  const [text, setText] = useState("");
  const { mutate: predict, data: result, isPending } = usePredict();

  const handleScan = () => {
    if (text.trim().length > 10) {
      predict(text);
    }
  };

  return (
    <PrivateLayout>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold flex items-center gap-3">
            <ScanSearch className="w-8 h-8 text-primary" />
            Threat Detection
          </h1>
          <p className="text-muted-foreground mt-2">
            Paste suspicious email content below for Naive Bayes classification.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-2 relative overflow-hidden"
        >
          {isPending && (
            <div className="absolute inset-0 z-10 bg-background/50 backdrop-blur-sm flex flex-col items-center justify-center">
              <div className="relative w-full max-w-md h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                <motion.div 
                  className="absolute top-0 bottom-0 left-0 bg-primary"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  style={{ width: "50%" }}
                />
              </div>
              <p className="text-primary font-medium animate-pulse">Running Naive Bayes classification...</p>
            </div>
          )}

          <Textarea 
            placeholder="Paste email headers and body content here..."
            className="min-h-[300px] w-full bg-slate-50 border border-slate-200 resize-none rounded-2xl p-6 text-base text-slate-800 focus-visible:ring-emerald-600 placeholder:text-slate-400"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          <div className="p-4 flex items-center justify-between border-t border-slate-100 mt-2 bg-slate-50 rounded-2xl">
            <p className="text-sm text-muted-foreground ml-2">
              {text.length} characters
            </p>
            <Button
              onClick={handleScan}
              disabled={text.length < 10 || isPending}
              className="px-8 h-12 rounded-xl font-bold bg-primary text-primary-foreground shadow-sm hover:shadow-md transition-all"
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Content"}
            </Button>
          </div>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`mt-8 p-8 rounded-3xl border-t border-l ${
                result.isSpam 
                  ? "bg-destructive/10 border-destructive/30 shadow-[0_0_40px_rgba(255,50,50,0.1)]" 
                  : "bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_40px_rgba(16,185,129,0.1)]"
              }`}
            >
              <div className="flex items-start gap-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                  result.isSpam ? "bg-destructive/20 text-destructive" : "bg-emerald-500/20 text-emerald-700"
                }`}>
                  {result.isSpam ? <ShieldAlert className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
                </div>
                
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold font-display mb-2 ${
                    result.isSpam ? "text-destructive" : "text-emerald-700"
                  }`}>
                    {result.isSpam ? "Spam / Malicious Content Detected" : "Content Appears Safe"}
                  </h3>
                  
                  <div className="space-y-4 mt-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Confidence Score</span>
                        <span className="text-sm font-bold">{(Number(result.probability) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(0, Math.min(100, Number(result.probability) * 100))}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full rounded-full ${result.isSpam ? "bg-destructive" : "bg-emerald-500"}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PrivateLayout>
  );
}
