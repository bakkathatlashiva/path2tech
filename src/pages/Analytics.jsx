import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { getRoadmap } from "@/lib/roadmapData";
import { motion } from "framer-motion";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { TrendingUp, Target, BookOpen, Zap } from "lucide-react";

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

export default function Analytics() {
    const [user, setUser] = useState(null);
    const [completedSkills, setCompletedSkills] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const progress = await api.entities.SkillProgress.filter({ created_by: me.email, completed: true });
            setCompletedSkills(progress);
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
    const year1Skills = roadmap.year1 || [];
    const year2Skills = roadmap.year2 || [];
    const completedIds = completedSkills.map((s) => s.skill_id);
    const y1c = year1Skills.filter((s) => completedIds.includes(s.id)).length;
    const y2c = year2Skills.filter((s) => completedIds.includes(s.id)).length;
    const total = year1Skills.length + year2Skills.length;
    const done = completedIds.length;

    // Category breakdown
    const allSkills = [...year1Skills, ...year2Skills];
    const catMap = {};
    allSkills.forEach((s) => {
        const cat = s.category || "Other";
        if (!catMap[cat]) catMap[cat] = { total: 0, done: 0 };
        catMap[cat].total++;
        if (completedIds.includes(s.id)) catMap[cat].done++;
    });
    const categoryData = Object.entries(catMap).map(([name, v]) => ({ name, completed: v.done, remaining: v.total - v.done }));

    const pieData = [
        { name: "Completed", value: done },
        { name: "Remaining", value: Math.max(total - done, 0) },
    ];

    const weeklyData = [
        { week: "W1", hours: 8 },
        { week: "W2", hours: 12 },
        { week: "W3", hours: 7 },
        { week: "W4", hours: 15 },
        { week: "W5", hours: done * 2 || 10 },
        { week: "W6", hours: 18 },
    ];

    const stats = [
        { icon: Target, label: "Skills Done", value: done, color: "bg-primary/10 text-primary" },
        { icon: BookOpen, label: "Year 1 Skills", value: `${y1c}/${year1Skills.length}`, color: "bg-accent/10 text-accent" },
        { icon: Zap, label: "Year 2 Skills", value: `${y2c}/${year2Skills.length}`, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
        { icon: TrendingUp, label: "Readiness", value: `${total > 0 ? Math.round((done / total) * 100) : 0}%`, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
    ];

    const tooltipStyle = { background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: 12 };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Analytics</h1>
                <p className="text-muted-foreground mt-1 text-sm">Track your learning performance and progress</p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                        className="bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-all group">
                        <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                            <s.icon className="h-5 w-5" />
                        </div>
                        <p className="text-2xl font-heading font-bold">{s.value}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 font-medium">{s.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts row 1 */}
            <div className="grid md:grid-cols-2 gap-5">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="bg-card border border-border rounded-2xl p-6">
                    <h3 className="font-heading font-semibold text-sm mb-5">Skills by Category</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={categoryData} barSize={18} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                            <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} width={80} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Bar dataKey="completed" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} name="Completed" stackId="a" />
                            <Bar dataKey="remaining" fill="hsl(var(--border))" radius={[0, 4, 4, 0]} name="Remaining" stackId="a" />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                    className="bg-card border border-border rounded-2xl p-6">
                    <h3 className="font-heading font-semibold text-sm mb-5">Completion Overview</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                            </Pie>
                            <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12 }}>{v}</span>} />
                            <Tooltip contentStyle={tooltipStyle} />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* Learning Hours */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-sm mb-5">Learning Hours (Last 6 Weeks)</h3>
                <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                        <XAxis dataKey="week" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line type="monotone" dataKey="hours" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    );
}