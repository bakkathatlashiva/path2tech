import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { Bell, Sun, Moon, Menu } from "lucide-react";

export default function TopNavbar({ onMenuClick }) {
    const [user, setUser] = useState(null);
    const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

    useEffect(() => {
        api.auth.me().then(setUser).catch(() => { });
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    const initials = user?.full_name
        ? user.full_name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
        : "U";

    return (
        <header className="h-14 border-b border-border/60 bg-card/60 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 shrink-0 sticky top-0 z-30 shadow-sm shadow-black/5">
            {/* Left: mobile menu */}
            <button
                onClick={onMenuClick}
                className="lg:hidden p-2 rounded-xl hover:bg-secondary transition-all duration-200 active:scale-95 -ml-1"
            >
                <Menu className="h-5 w-5" />
            </button>

            {/* Center: brand on mobile */}
            <span className="lg:hidden font-heading font-bold text-base bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Path2Tech
            </span>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 ml-auto">
                {/* Notifications */}
                <button className="relative p-2 rounded-xl hover:bg-secondary transition-all duration-200 hover:scale-105 text-muted-foreground hover:text-foreground">
                    <Bell className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_hsl(var(--primary))] animate-pulse" />
                </button>

                {/* Dark mode */}
                <button
                    onClick={() => setDark(!dark)}
                    className="p-2 rounded-xl hover:bg-secondary transition-all duration-200 hover:scale-110 hover:rotate-12 text-muted-foreground hover:text-foreground"
                >
                    {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                </button>

                {/* Divider */}
                <div className="w-px h-6 bg-border mx-1" />

                {/* User avatar */}
                <div className="flex items-center gap-2.5 pl-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold shadow-md shadow-primary/30 ring-2 ring-primary/20 hover:ring-primary/40 transition-all duration-200 cursor-pointer">
                        {initials}
                    </div>
                    <div className="hidden md:block">
                        <p className="text-sm font-semibold leading-tight truncate max-w-[120px]">
                            {user?.full_name?.split(" ")[0] || "Student"}
                        </p>
                        <p className="text-[10px] text-muted-foreground leading-tight truncate max-w-[120px]">
                            {user?.career_goal || "BTech Student"}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}