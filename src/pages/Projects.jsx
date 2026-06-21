import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { getProjects, getRoadmap } from "@/lib/roadmapData";
import ProjectCard from "../components/ProjectCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

export default function Projects() {
    const [user, setUser] = useState(null);
    const [completedCount, setCompletedCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const progress = await api.entities.SkillProgress.filter(
                { created_by: me.email, completed: true }
            );
            setCompletedCount(progress.length);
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
    const projects = getProjects(goal);
    const roadmap = getRoadmap(goal);
    const totalSkills = [...(roadmap.year1 || []), ...(roadmap.year2 || [])].length;
    const level = completedCount >= totalSkills / 2 ? "intermediate" : "beginner";

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Project Ideas</h1>
                <p className="text-muted-foreground mt-1 text-sm">
                    Curated projects for <span className="font-medium text-foreground">{goal}</span>
                </p>
            </motion.div>

            {/* Level indicator */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4"
            >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Lightbulb className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <p className="text-sm font-semibold">
                        Your Level: <span className="text-primary capitalize">{level}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Based on {completedCount} skills completed. We recommend {level} projects for you.
                    </p>
                </div>
            </motion.div>

            <Tabs defaultValue={level}>
                <TabsList className="bg-secondary rounded-xl p-1 h-auto">
                    <TabsTrigger
                        value="beginner"
                        className="rounded-lg px-6 py-2.5 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm"
                    >
                        Beginner
                    </TabsTrigger>
                    <TabsTrigger
                        value="intermediate"
                        className="rounded-lg px-6 py-2.5 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm"
                    >
                        Intermediate
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="beginner" className="mt-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {(projects.beginner || []).map((project, i) => (
                            <ProjectCard key={project.title} project={project} index={i} />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="intermediate" className="mt-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {(projects.intermediate || []).map((project, i) => (
                            <ProjectCard key={project.title} project={project} index={i} />
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}