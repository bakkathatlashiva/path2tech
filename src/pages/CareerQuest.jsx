import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Zap, Lock, CheckCircle2, ChevronRight, Sparkles, Loader2 } from "lucide-react";
import XPBar, { getLevel } from "@/components/XPBar";
import { toast } from "sonner";

const QUESTS = [
    {
        id: "q1", title: "The Beginning", xp: 50, icon: "🌱",
        tasks: ["Complete your profile (branch + goal)", "Complete 3 skills on your roadmap", "Add your first Daily Task"],
        unlock: null,
    },
    {
        id: "q2", title: "Code Warrior", xp: 100, icon: "⚔️",
        tasks: ["Solve a DSA quiz in Practice Zone", "Add 2 notes in Smart Notes", "Complete 5 daily tasks total"],
        unlock: "q1",
    },
    {
        id: "q3", title: "Builder Mode", xp: 150, icon: "🏗️",
        tasks: ["Add a project to your Portfolio", "Complete 10 skills on roadmap", "Generate AI tasks 3 times"],
        unlock: "q2",
    },
    {
        id: "q4", title: "Opportunity Hunter", xp: 200, icon: "🎯",
        tasks: ["Track 5 internship applications", "Complete a full AI Planner analysis", "Finish a Mock Interview session"],
        unlock: "q3",
    },
    {
        id: "q5", title: "Placement Ready", xp: 300, icon: "🚀",
        tasks: ["Score 5/5 on any quiz", "Complete Year 1 roadmap 100%", "Get AI to generate your resume"],
        unlock: "q4",
    },
    {
        id: "q6", title: "Legend", xp: 500, icon: "👑",
        tasks: ["Complete all previous quests", "Add 5 portfolio projects", "Earn 1000+ total XP"],
        unlock: "q5",
    },
];

export default function CareerQuest() {
    const [xpData, setXpData] = useState(null);
    const [completedQuests, setCompletedQuests] = useState([]);
    const [claiming, setClaiming] = useState(null);
    const [motivation, setMotivation] = useState("");
    const [loadingMotivation, setLoadingMotivation] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const xp = await api.entities.UserXP.filter({ created_by: me.email });
            const xpRecord = xp[0] || null;
            setXpData(xpRecord);
            setCompletedQuests(xpRecord?.badges || []);
            setLoading(false);
        }
        load();
    }, []);

    const claimQuest = async (quest) => {
        if (completedQuests.includes(quest.id)) return;
        setClaiming(quest.id);
        const newXP = (xpData?.total_xp || 0) + quest.xp;
        const newBadges = [...completedQuests, quest.id];

        if (xpData) {
            const updated = await api.entities.UserXP.update(xpData.id, {
                total_xp: newXP,
                badges: newBadges,
            });
            setXpData(updated);
        } else {
            const created = await api.entities.UserXP.create({
                total_xp: quest.xp,
                badges: [quest.id],
                streak_days: 0,
                tasks_completed: 0,
            });
            setXpData(created);
        }
        setCompletedQuests(newBadges);
        setClaiming(null);
        toast.success(`Quest complete! +${quest.xp} XP 🎉`, { description: quest.title });
    };

    const getMotivation = async () => {
        setLoadingMotivation(true);
        const msg = await api.integrations.Core.InvokeLLM({
            prompt: `Give a short, powerful, personalized motivational message (2-3 sentences) for a BTech student.
Name: ${user?.full_name?.split(" ")[0] || "Student"}
Career Goal: ${user?.career_goal || "Software Development"}
XP Earned: ${xpData?.total_xp || 0}
Quests Completed: ${completedQuests.length}/${QUESTS.length}
Be specific, energetic, and genuinely inspiring. Like a mentor who truly cares.`,
        });
        setMotivation(msg);
        setLoadingMotivation(false);
    };

    if (loading) return (
        <div className="flex items-center justify-center h-[60vh]">
            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
    );

    const totalXP = xpData?.total_xp || 0;
    const level = getLevel(totalXP);

    return (
        <div className="max-w-3xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Career Quest 🗺️</h1>
                <p className="text-muted-foreground mt-1 text-sm">Complete quests to level up your career journey</p>
            </motion.div>

            {/* XP Bar */}
            {xpData && <XPBar xpData={xpData} />}

            {/* Level badge */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                className="bg-gradient-to-r from-primary/10 via-card to-accent/5 border border-primary/20 rounded-2xl p-5 flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Current Rank</p>
                    <h2 className="font-heading text-2xl font-bold text-primary">{level.name}</h2>
                    <p className="text-sm text-muted-foreground">{totalXP} XP · {completedQuests.length}/{QUESTS.length} Quests</p>
                </div>
                <div className="text-5xl">{QUESTS.find((q) => completedQuests.includes(q.id))?.icon || "🌱"}</div>
            </motion.div>

            {/* AI Motivation */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" /> AI Motivation Coach
                    </h3>
                    <Button onClick={getMotivation} disabled={loadingMotivation} variant="outline" size="sm" className="rounded-xl h-7 text-xs">
                        {loadingMotivation ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" />...</> : "Motivate Me ✨"}
                    </Button>
                </div>
                {motivation ? (
                    <p className="text-sm text-muted-foreground leading-relaxed italic">"{motivation}"</p>
                ) : (
                    <p className="text-xs text-muted-foreground">Click "Motivate Me" for a personalized boost from your AI coach.</p>
                )}
            </motion.div>

            {/* Quests */}
            <div className="space-y-3">
                {QUESTS.map((quest, i) => {
                    const isCompleted = completedQuests.includes(quest.id);
                    const isUnlocked = !quest.unlock || completedQuests.includes(quest.unlock);

                    return (
                        <motion.div key={quest.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                            className={`bg-card border rounded-2xl p-5 transition-all ${isCompleted ? "border-primary/30 bg-primary/5" : isUnlocked ? "border-border hover:border-primary/30" : "border-border opacity-50"}`}>
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${isCompleted ? "bg-primary/15" : "bg-secondary"}`}>
                                    {isCompleted ? "✅" : isUnlocked ? quest.icon : "🔒"}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="font-heading font-semibold text-sm">{quest.title}</h3>
                                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                                            <Zap className="h-3 w-3" /> +{quest.xp} XP
                                        </div>
                                        {isCompleted && <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">COMPLETE</span>}
                                    </div>
                                    <ul className="mt-2 space-y-1">
                                        {quest.tasks.map((t, j) => (
                                            <li key={j} className="flex items-center gap-2 text-xs text-muted-foreground">
                                                {isCompleted ? <CheckCircle2 className="h-3 w-3 text-primary shrink-0" /> : <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />}
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {isUnlocked && !isCompleted && (
                                    <Button onClick={() => claimQuest(quest)} disabled={claiming === quest.id} size="sm" className="rounded-xl h-8 text-xs shrink-0">
                                        {claiming === quest.id ? <Loader2 className="h-3 w-3 animate-spin" /> : "Claim XP"}
                                    </Button>
                                )}
                                {!isUnlocked && <Lock className="h-4 w-4 text-muted-foreground/40 shrink-0 mt-1" />}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}