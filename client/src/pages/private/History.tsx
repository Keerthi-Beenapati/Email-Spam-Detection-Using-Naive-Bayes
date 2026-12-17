import { PrivateLayout } from "@/components/layout/PrivateLayout";
import { useHistory } from "@/hooks/use-predictions";
import { motion } from "framer-motion";
import { Loader2, Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

export function History() {
  const { data: history, isLoading } = useHistory();
  const [search, setSearch] = useState("");

  const filteredHistory = history?.filter(item => 
    item.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PrivateLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Scan History</h1>
            <p className="text-muted-foreground mt-1">Review past predictions and classifications.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search text..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-black/20 border-white/10 rounded-xl focus-visible:ring-primary focus-visible:border-primary"
            />
          </div>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
          {isLoading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredHistory?.length === 0 ? (
            <div className="text-center p-12 text-muted-foreground">
              No scans found matching your criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5 text-sm uppercase tracking-wider text-muted-foreground">
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold">Content Preview</th>
                    <th className="p-4 font-semibold">Confidence</th>
                    <th className="p-4 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredHistory?.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-4">
                        {item.isSpam ? (
                          <Badge variant="destructive" className="bg-destructive/20 text-destructive border-0 hover:bg-destructive/30 gap-1.5">
                            <ShieldAlert className="w-3 h-3" /> Spam
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-0 gap-1.5">
                            <ShieldCheck className="w-3 h-3" /> Safe
                          </Badge>
                        )}
                      </td>
                      <td className="p-4">
                        <p className="max-w-[400px] truncate text-sm">
                          {item.text}
                        </p>
                      </td>
                      <td className="p-4">
                        <span className="text-sm font-medium">
                          {(Number(item.probability) * 100).toFixed(1)}%
                        </span>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {item.createdAt ? format(new Date(item.createdAt), "MMM d, h:mm a") : "Unknown"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </motion.div>
    </PrivateLayout>
  );
}
