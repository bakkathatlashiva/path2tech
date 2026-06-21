import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "@/api/apiClient";
import { getRoadmap } from "@/lib/roadmapData";
import ProgressRing from "../components/ProgressRing";
import { CheckCircle2, Target, Flame, ArrowRight, BookOpen, Zap, TrendingUp, Award } from "lucide-react";
import XPBar from "@/components/XPBar";
import WeeklySummary from "@/components/WeeklySummary";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const weeklyData = [
    { day: "Mon", tasks: 2 },
    { day: "Tue", tasks: 4 },
    { day: "Wed", tasks: 1 },
    { day: "Thu", tasks: 5 },
    { day: "Fri", tasks: 3 },
    { day: "Sat", tasks: 6 },
    { day: "Sun", tasks: 2 },
];

function StatCard({ icon: Icon, label, value, color, borderColor = "border-border", glowColor = "", index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.09, type: "spring", stiffness: 260, damping: 22 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className={`relative overflow-hidden bg-card border ${borderColor} rounded-2xl p-5 transition-all duration-300 group cursor-default hover:shadow-lg ${glowColor}`}
        >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle at 80% 20%, hsl(var(--primary)/0.06), transparent 60%)" }} />
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm`}>
                <Icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-heading font-bold">{value}</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">{label}</p>
        </motion.div>
    );
}

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [completedSkills, setCompletedSkills] = useState([]);
    const [xpData, setXpData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const [progress, xp] = await Promise.all([
                api.entities.SkillProgress.filter({ created_by: me.email, completed: true }),
                api.entities.UserXP.filter({ created_by: me.email }),
            ]);
            setCompletedSkills(progress.map((p) => p.skill_id));
            setXpData(xp[0] || null);
            setLoading(false);
        }
        load();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    const goal = user?.career_goal || "Web Development";
    const roadmap = getRoadmap(goal);
    const allSkills = [...(roadmap.year1 || []), ...(roadmap.year2 || [])];
    const totalSkills = allSkills.length;
    const completedCount = completedSkills.length;
    const percentage = totalSkills > 0 ? Math.round((completedCount / totalSkills) * 100) : 0;
    const year1Skills = roadmap.year1 || [];
    const year2Skills = roadmap.year2 || [];
    const year1Completed = year1Skills.filter((s) => completedSkills.includes(s.id)).length;
    const year2Completed = year2Skills.filter((s) => completedSkills.includes(s.id)).length;
    const nextTask = allSkills.find((s) => !completedSkills.includes(s.id));
    const streakDays = Math.min(completedCount, 7);

    const greeting = () => {
        const h = new Date().getHours();
        if (h < 12) return "Good morning";
        if (h < 17) return "Good afternoon";
        return "Good evening";
    };

    const weeklyChart = weeklyData.map((d, i) => ({
        ...d,
        tasks: i === 5 ? Math.max(completedCount, 1) : d.tasks,
    }));

    return (
        <div className="max-w-6xl mx-auto space-y-6 relative">
            {/* Floating ambient blobs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />
                <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-accent/8 blur-[100px] animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />
                <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[90px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
            </div>
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">
                    {greeting()}, {user?.full_name?.split(" ")[0] || "Student"} 👋
                </h1>
                <p className="text-muted-foreground mt-1 text-sm">
                    {user?.branch || "Engineering"} · {goal}
                </p>
            </motion.div>

            {/* XP Bar */}
            {xpData && <XPBar xpData={xpData} />}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={CheckCircle2} label="Skills Completed" value={`${completedCount}/${totalSkills}`} color="bg-primary/15 text-primary" borderColor="border-primary/20" glowColor="hover:shadow-primary/15" index={0} />
                <StatCard icon={Target} label="Overall Progress" value={`${percentage}%`} color="bg-accent/15 text-accent" borderColor="border-accent/20" glowColor="hover:shadow-accent/15" index={1} />
                <StatCard icon={BookOpen} label="Year 1 Done" value={`${year1Completed}/${year1Skills.length}`} color="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" borderColor="border-amber-200/60 dark:border-amber-800/30" glowColor="hover:shadow-amber-500/10" index={2} />
                <StatCard icon={Flame} label="Day Streak" value={streakDays} color="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400" borderColor="border-rose-200/60 dark:border-rose-800/30" glowColor="hover:shadow-rose-500/10" index={3} />
            </div>

            {/* Main row */}
            <div className="grid md:grid-cols-3 gap-5">
                {/* Progress Ring */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -3 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="gradient-border rounded-2xl p-6 flex flex-col items-center justify-center hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-300"
                >
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Placement Readiness</p>
                    <ProgressRing percentage={percentage} size={130} strokeWidth={10} />
                    <div className="flex gap-6 mt-5 w-full justify-center">
                        <div className="text-center">
                            <p className="text-lg font-bold font-heading">{year1Completed}/{year1Skills.length}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Year 1</p>
                        </div>
                        <div className="w-px bg-border" />
                        <div className="text-center">
                            <p className="text-lg font-bold font-heading">{year2Completed}/{year2Skills.length}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Year 2</p>
                        </div>
                    </div>
                </motion.div>

                {/* Next Task */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    whileHover={{ y: -3 }}
                    className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-card to-accent/5 border border-primary/20 rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                >
                    <div className="absolute -top-8 -right-8 w-28 h-28 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-2xl pointer-events-none" />
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center">
                                <Zap className="h-3.5 w-3.5 text-primary" />
                            </div>
                            <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider">Next Task</h3>
                        </div>
                        {nextTask ? (
                            <>
                                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full mb-2">
                                    {nextTask.category}
                                </span>
                                <h2 className="font-heading font-bold text-lg mb-2 leading-snug">{nextTask.title}</h2>
                                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{nextTask.description}</p>
                            </>
                        ) : (
                            <>
                                <h2 className="font-heading font-bold text-xl mb-2">All Done! 🎉</h2>
                                <p className="text-sm text-muted-foreground">You've completed all skills. Amazing work!</p>
                            </>
                        )}
                    </div>
                    <Link to="/roadmap">
                        <Button className="mt-5 rounded-xl font-semibold w-full" size="sm">
                            View Roadmap <ArrowRight className="ml-2 h-3.5 w-3.5" />
                        </Button>
                    </Link>
                </motion.div>

                {/* Achievements */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ y: -3 }}
                    className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:border-amber-200/50 dark:hover:border-amber-700/40 transition-all duration-300"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <motion.div
                            className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center"
                            animate={{ rotate: [0, -8, 8, -4, 0] }}
                            transition={{ delay: 2, duration: 0.7, repeat: Infinity, repeatDelay: 5 }}
                        >
                            <Award className="h-3.5 w-3.5 text-amber-500" />
                        </motion.div>
                        <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider">Achievements</h3>
                    </div>
                    <div className="space-y-3">
                        {[
                            { label: "First Skill", done: completedCount >= 1, icon: "🌱" },
                            { label: "5 Skills Mastered", done: completedCount >= 5, icon: "⚡" },
                            { label: "10 Skills Unlocked", done: completedCount >= 10, icon: "🏆" },
                            { label: "Year 1 Complete", done: year1Completed === year1Skills.length && year1Skills.length > 0, icon: "🎓" },
                        ].map((a, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 12 }}
                                animate={{ opacity: a.done ? 1 : 0.4, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.07, type: "spring", stiffness: 300 }}
                                whileHover={a.done ? { x: 3 } : {}}
                                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 ${a.done ? "bg-primary/5 border border-primary/15" : ""}`}>
                                <span className="text-lg">{a.icon}</span>
                                <span className={`text-sm font-medium ${a.done ? "text-foreground" : "text-muted-foreground"}`}>{a.label}</span>
                                {a.done && <CheckCircle2 className="h-3.5 w-3.5 text-primary ml-auto" />}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Weekly Summary */}
            <WeeklySummary user={user} completedCount={completedCount} xpData={xpData} />

            {/* Charts Row */}
            <div className="grid md:grid-cols-2 gap-5">
                {/* Weekly Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    whileHover={{ y: -2 }}
                    className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-all duration-300"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                            <TrendingUp className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <h3 className="font-heading font-semibold text-sm">Weekly Activity</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={160}>
                        <BarChart data={weeklyChart} barSize={28}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                            <YAxis hide />
                            <Tooltip
                                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: 12 }}
                                cursor={{ fill: "hsl(var(--primary)/0.05)" }}
                            />
                            <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Weekly Goals */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ y: -2 }}
                    className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-all duration-300"
                >
                    <h3 className="font-heading font-semibold text-sm mb-5">📅 Weekly Goals</h3>
                    <div className="space-y-3">
                        {[
                            { label: "Complete 2 skills", done: completedCount >= 2, target: 2, current: Math.min(completedCount, 2) },
                            { label: "Solve 5 coding problems", done: completedCount >= 5, target: 5, current: Math.min(completedCount, 5) },
                            { label: "Work on a project", done: completedCount >= 8, target: 8, current: Math.min(completedCount, 8) },
                        ].map((g, i) => (
                            <div key={i} className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${g.done ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                                            {g.done && <CheckCircle2 className="h-3 w-3" />}
                                        </div>
                                        <span className={`text-sm ${g.done ? "font-medium" : "text-muted-foreground"}`}>{g.label}</span>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{g.current}/{g.target}</span>
                                </div>
                                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full transition-all duration-700"
                                        style={{ width: `${(g.current / g.target) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}