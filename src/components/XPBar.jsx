import { Flame, Trophy } from "lucide-react";
import { motion } from "framer-motion";

const LEVELS = [
    { name: "Beginner", minXP: 0, color: "from-slate-400 to-slate-500" },
    { name: "Explorer", minXP: 100, color: "from-emerald-400 to-emerald-600" },
    { name: "Builder", minXP: 300, color: "from-blue-400 to-blue-600" },
    { name: "Achiever", minXP: 700, color: "from-violet-400 to-violet-600" },
    { name: "Expert", minXP: 1500, color: "from-amber-400 to-orange-500" },
    { name: "Legend", minXP: 3000, color: "from-rose-400 to-pink-600" },
];

export function getLevel(xp) {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (xp >= LEVELS[i].minXP) return LEVELS[i];
    }
    return LEVELS[0];
}

export function getNextLevel(xp) {
    for (let i = 0; i < LEVELS.length; i++) {
        if (xp < LEVELS[i].minXP) return LEVELS[i];
    }
    return null;
}

export default function XPBar({ xpData }) {
    if (!xpData) return null;
    const xp = xpData.total_xp || 0;
    const level = getLevel(xp);
    const next = getNextLevel(xp);
    const pct = next ? Math.round(((xp - level.minXP) / (next.minXP - level.minXP)) * 100) : 100;

    return (
        <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${level.color} flex items-center justify-center shrink-0 shadow-md`}>
                <Trophy className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold">{level.name}</span>
                    <span className="text-xs text-muted-foreground">{xp} XP{next ? ` / ${next.minXP} XP` : " · MAX"}</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${level.color} rounded-full`}
                    />
                </div>
            </div>
            <div className="flex items-center gap-1 text-amber-500">
                <Flame className="h-4 w-4" />
                <span className="text-sm font-bold">{xpData.streak_days || 0}</span>
            </div>
        </div>
    );
}