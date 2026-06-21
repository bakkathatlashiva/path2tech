import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Circle, Plus, Trash2, Zap, Loader2, Sparkles, Star } from "lucide-react";
import { toast } from "sonner";
import XPBar from "@/components/XPBar";

const CATEGORIES = ["DSA", "Project", "Learning", "Revision", "Application", "Other"];
const CAT_COLORS = {
    DSA: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    Project: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Learning: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Revision: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Application: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
    Other: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

const today = new Date().toISOString().split("T")[0];

export default function DailyTasks() {
    const [tasks, setTasks] = useState([]);
    const [xpData, setXpData] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [newTitle, setNewTitle] = useState("");
    const [newCat, setNewCat] = useState("Learning");
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const [todayTasks, xp] = await Promise.all([
                api.entities.DailyTask.filter({ created_by: me.email, date: today }),
                api.entities.UserXP.filter({ created_by: me.email }),
            ]);
            setTasks(todayTasks);
            setXpData(xp[0] || null);
            setLoading(false);
        }
        load();
    }, []);

    const addTask = async () => {
        if (!newTitle.trim()) return;
        const task = await api.entities.DailyTask.create({
            title: newTitle.trim(),
            category: newCat,
            completed: false,
            xp_reward: 10,
            date: today,
        });
        setTasks((p) => [...p, task]);
        setNewTitle("");
        setShowForm(false);
    };

    const toggleTask = async (task) => {
        const completed = !task.completed;
        await api.entities.DailyTask.update(task.id, { completed });
        setTasks((p) => p.map((t) => (t.id === task.id ? { ...t, completed } : t)));

        if (completed) {
            // Award XP
            const earned = task.xp_reward || 10;
            if (xpData) {
                const newXP = (xpData.total_xp || 0) + earned;
                const newTasks = (xpData.tasks_completed || 0) + 1;
                const updated = await api.entities.UserXP.update(xpData.id, {
                    total_xp: newXP,
                    tasks_completed: newTasks,
                    last_activity_date: today,
                });
                setXpData(updated);
            } else {
                const created = await api.entities.UserXP.create({
                    total_xp: earned,
                    streak_days: 1,
                    last_activity_date: today,
                    tasks_completed: 1,
                    badges: [],
                    level: "Beginner",
                });
                setXpData(created);
            }
            toast.success(`+${earned} XP earned! 🎉`, { description: task.title });
        }
    };

    const deleteTask = async (id) => {
        await api.entities.DailyTask.delete(id);
        setTasks((p) => p.filter((t) => t.id !== id));
    };

    const generateAITasks = async () => {
        setGenerating(true);
        const result = await api.integrations.Core.InvokeLLM({
            prompt: `Generate 5 specific daily learning tasks for a BTech student.
Career Goal: ${user?.career_goal || "Web Development"}
Year: ${user?.current_year || "2nd Year"}
Date: ${new Date().toLocaleDateString("en-IN", { weekday: "long" })}

Return JSON with tasks array. Each task: { title: string (max 60 chars), category: one of [DSA, Project, Learning, Revision, Application] }
Make tasks specific, actionable, and realistic for one day.`,
            response_json_schema: {
                type: "object",
                properties: {
                    tasks: {
                        type: "array",
                        items: {
                            type: "object",
                            properties: {
                                title: { type: "string" },
                                category: { type: "string" },
                            },
                        },
                    },
                },
            },
        });

        const aiTasks = result?.tasks || [];
        for (const t of aiTasks) {
            const created = await api.entities.DailyTask.create({
                title: t.title,
                category: CATEGORIES.includes(t.category) ? t.category : "Learning",
                completed: false,
                xp_reward: 15,
                date: today,
            });
            setTasks((p) => [...p, created]);
        }
        setGenerating(false);
        toast.success("AI tasks generated!", { description: `${aiTasks.length} tasks added` });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    const completed = tasks.filter((t) => t.completed).length;
    const pct = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

    return (
        <div className="max-w-2xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Daily Tasks</h1>
                <p className="text-muted-foreground mt-1 text-sm">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
            </motion.div>

            {/* XP Bar */}
            {xpData && <XPBar xpData={xpData} />}

            {/* Day progress */}
            {tasks.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-semibold">Today's Progress</span>
                        <span className="text-sm font-heading font-bold text-primary">{completed}/{tasks.length}</span>
                    </div>
                    <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.6 }}
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                    </div>
                    {pct === 100 && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-emerald-600 font-semibold mt-2 flex items-center gap-1">
                            <Star className="h-3 w-3" /> All tasks completed! Amazing day! 🎉
                        </motion.p>
                    )}
                </motion.div>
            )}

            {/* Tasks list */}
            <div className="space-y-2">
                <AnimatePresence>
                    {tasks.map((task) => (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className={`bg-card border rounded-2xl px-4 py-3.5 flex items-center gap-3 group transition-all ${task.completed ? "border-primary/20 bg-primary/5" : "border-border hover:border-primary/30"}`}
                        >
                            <button onClick={() => toggleTask(task)} className="shrink-0 transition-transform hover:scale-110">
                                {task.completed
                                    ? <CheckCircle2 className="h-5 w-5 text-primary" />
                                    : <Circle className="h-5 w-5 text-muted-foreground" />}
                            </button>
                            <div className="flex-1 min-w-0">
                                <p className={`text-sm font-medium leading-snug ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                                    {task.title}
                                </p>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${CAT_COLORS[task.category] || CAT_COLORS.Other}`}>
                                {task.category}
                            </span>
                            <div className="flex items-center gap-1 text-amber-500 shrink-0">
                                <Zap className="h-3 w-3" />
                                <span className="text-xs font-bold">{task.xp_reward || 10}</span>
                            </div>
                            <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-1">
                                <Trash2 className="h-3.5 w-3.5" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Add form */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-card border border-primary/30 rounded-2xl p-4 space-y-3"
                    >
                        <Input
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && addTask()}
                            placeholder="Task description..."
                            className="h-10 rounded-xl"
                            autoFocus
                        />
                        <div className="flex gap-2 flex-wrap">
                            {CATEGORIES.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setNewCat(c)}
                                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${newCat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={addTask} size="sm" className="rounded-xl h-8 text-xs">Add Task</Button>
                            <Button onClick={() => setShowForm(false)} variant="ghost" size="sm" className="rounded-xl h-8 text-xs">Cancel</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex gap-2 flex-wrap">
                <Button onClick={() => setShowForm(true)} variant="outline" className="rounded-xl h-9 text-xs">
                    <Plus className="h-3.5 w-3.5 mr-1.5" /> Add Task
                </Button>
                <Button onClick={generateAITasks} disabled={generating} className="rounded-xl h-9 text-xs">
                    {generating ? <><Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />Generating...</> : <><Sparkles className="h-3.5 w-3.5 mr-1.5" />AI Generate Tasks</>}
                </Button>
            </div>

            {tasks.length === 0 && !showForm && (
                <div className="text-center py-14 text-muted-foreground">
                    <CheckCircle2 className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="font-medium text-sm">No tasks for today</p>
                    <p className="text-xs mt-1">Add tasks manually or let AI generate them for you</p>
                </div>
            )}
        </div>
    );
}