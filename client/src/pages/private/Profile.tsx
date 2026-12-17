import { PrivateLayout } from "@/components/layout/PrivateLayout";
import { useAuth } from "@/hooks/use-auth";
import { motion } from "framer-motion";
import { User as UserIcon, Mail, Shield, Key } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Profile() {
  const { user } = useAuth();

  return (
    <PrivateLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto space-y-8"
      >
        <div>
          <h1 className="text-3xl font-display font-bold">Account Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your profile and security preferences.</p>
        </div>

        <div className="glass-card rounded-3xl p-8 border-t border-white/5">
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-white/5">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold border-4 border-background shadow-xl">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-muted-foreground flex items-center gap-2 mt-1">
                <Shield className="w-4 h-4 text-emerald-400" /> Account Active
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-black/20">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                  <p className="font-semibold mt-0.5">{user?.name}</p>
                </div>
              </div>
              <Button variant="outline" className="mt-4 sm:mt-0 border-white/10 hover:bg-white/5">Edit</Button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-black/20">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email Address</p>
                  <p className="font-semibold mt-0.5">{user?.email}</p>
                </div>
              </div>
              <Button variant="outline" className="mt-4 sm:mt-0 border-white/10 hover:bg-white/5">Edit</Button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-black/20">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Password</p>
                  <p className="font-semibold mt-0.5">••••••••</p>
                </div>
              </div>
              <Button variant="outline" className="mt-4 sm:mt-0 border-white/10 hover:bg-white/5">Change</Button>
            </div>
          </div>
        </div>
      </motion.div>
    </PrivateLayout>
  );
}
