"use client";

import { useTheme } from "next-themes";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Wallet, History, Settings, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <div className="p-4 pb-24 space-y-6">
      <header className="pt-4 pb-2 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
        {mounted && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
        )}
      </header>

      <Card className="border-none shadow-md bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="p-6 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-primary/20 mb-4 flex items-center justify-center text-2xl font-bold text-primary">
            0x
          </div>
          <h2 className="text-xl font-bold mb-1">0x1234...5678</h2>
          <p className="text-sm text-muted-foreground mb-4">Joined April 2026</p>
          
          <div className="flex gap-2 w-full">
            <Button className="flex-1 gap-2">
              <Wallet size={16} />
              Connect Wallet
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold mb-1">$450.20</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Portfolio Value</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold mb-1">12</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Active Positions</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">Settings</h3>
        
        <div className="space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-3 h-12">
            <History size={18} className="text-muted-foreground" />
            Transaction History
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12">
            <Settings size={18} className="text-muted-foreground" />
            Account Settings
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30">
            <LogOut size={18} />
            Disconnect
          </Button>
        </div>
      </div>
    </div>
  );
}
