import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { getRoadmap } from "@/lib/roadmapData";
import SkillItem from "../components/SkillItem";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export default function Roadmap() {
    const [user, setUser] = useState(null);
    const [completedSkills, setCompletedSkills] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const progress = await api.entities.SkillProgress.filter(
                { created_by: me.email, completed: true }
            );
            const map = {};
            progress.forEach((p) => {
                map[p.skill_id] = p.id;
            });
            setCompletedSkills(map);
            setLoading(false);
        }
        load();
    }, []);

    const toggleSkill = async (skillId) => {
        if (completedSkills[skillId]) {
            // Uncomplete
            await api.entities.SkillProgress.delete(completedSkills[skillId]);
            setCompletedSkills((prev) => {
                const next = { ...prev };
                delete next[skillId];
                return next;
            });
        } else {
            // Complete
            const record = await api.entities.SkillProgress.create({
                skill_id: skillId,
                completed: true,
                completed_date: new Date().toISOString(),
            });
            setCompletedSkills((prev) => ({ ...prev, [skillId]: record.id }));
        }
    };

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
    const year1Completed = year1Skills.filter((s) => completedSkills[s.id]).length;
    const year2Completed = year2Skills.filter((s) => completedSkills[s.id]).length;
    const year1Pct = year1Skills.length > 0 ? Math.round((year1Completed / year1Skills.length) * 100) : 0;
    const year2Pct = year2Skills.length > 0 ? Math.round((year2Completed / year2Skills.length) * 100) : 0;

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Your Roadmap</h1>
                <p className="text-muted-foreground mt-1 text-sm">
                    Personalized learning path for <span className="font-semibold text-foreground">{goal}</span>
                </p>
            </motion.div>

            <Tabs defaultValue="year1">
                <TabsList className="bg-secondary rounded-xl p-1 h-auto w-full sm:w-auto">
                    <TabsTrigger value="year1" className="flex-1 sm:flex-none rounded-lg px-6 py-2.5 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm">
                        Year 1 · {year1Completed}/{year1Skills.length}
                    </TabsTrigger>
                    <TabsTrigger value="year2" className="flex-1 sm:flex-none rounded-lg px-6 py-2.5 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm">
                        Year 2 · {year2Completed}/{year2Skills.length}
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="year1" className="mt-6 space-y-4">
                    <div className="bg-card border border-border rounded-2xl p-5">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-semibold">Year 1 Progress</span>
                            <span className="text-sm font-heading font-bold text-primary">{year1Pct}%</span>
                        </div>
                        <Progress value={year1Pct} className="h-2.5 rounded-full" />
                        <p className="text-xs text-muted-foreground mt-2">
                            {year1Completed} of {year1Skills.length} skills completed
                        </p>
                    </div>
                    <div className="space-y-3">
                        {year1Skills.map((skill, i) => (
                            <SkillItem
                                key={skill.id}
                                skill={skill}
                                completed={!!completedSkills[skill.id]}
                                onToggle={() => toggleSkill(skill.id)}
                                index={i}
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="year2" className="mt-6 space-y-4">
                    <div className="bg-card border border-border rounded-2xl p-5">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-semibold">Year 2 Progress</span>
                            <span className="text-sm font-heading font-bold text-primary">{year2Pct}%</span>
                        </div>
                        <Progress value={year2Pct} className="h-2.5 rounded-full" />
                        <p className="text-xs text-muted-foreground mt-2">
                            {year2Completed} of {year2Skills.length} skills completed
                        </p>
                    </div>
                    <div className="space-y-3">
                        {year2Skills.map((skill, i) => (
                            <SkillItem
                                key={skill.id}
                                skill={skill}
                                completed={!!completedSkills[skill.id]}
                                onToggle={() => toggleSkill(skill.id)}
                                index={i}
                            />
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}