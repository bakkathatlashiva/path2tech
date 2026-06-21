import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { getRoadmap, getProjects, getRecommendedDomains, BRANCHES, GOALS } from "@/lib/roadmapData";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    CheckCircle2, Star, Zap, Code2, Award, BookOpen,
    Sparkles, Loader2, ChevronDown, ChevronUp, Target, ArrowRight, Brain
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";

const YEAR_TABS = ["Year 1", "Year 2"];

const CATEGORY_COLORS = {
    Frontend: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Backend: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    DSA: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    ML: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Tools: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
    Basics: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
    Project: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
    "Mini Project": "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
    "Internship Prep": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    Core: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
    Security: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    Cloud: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
    DevOps: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
    Academics: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    Practice: "bg-lime-100 text-lime-700 dark:bg-lime-900/30 dark:text-lime-400",
    Design: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
    Blockchain: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    "Game Dev": "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-400",
};

function SkillItem({ skill, completed, onToggle, index }) {
    const [expanded, setExpanded] = useState(false);
    const color = CATEGORY_COLORS[skill.category] || "bg-secondary text-muted-foreground";

    return (
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.03 }}
            className={`border rounded-2xl transition-all duration-200 ${completed ? "border-primary/30 bg-primary/5 dark:bg-primary/5" : "border-border bg-card hover:border-primary/20"}`}>
            <div className="flex items-center gap-3 p-4 cursor-pointer" onClick={() => setExpanded((e) => !e)}>
                <button onClick={(e) => { e.stopPropagation(); onToggle(skill.id); }}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${completed ? "border-primary bg-primary text-white" : "border-muted-foreground/30 hover:border-primary"}`}>
                    {completed && <CheckCircle2 className="h-4 w-4" />}
                </button>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${color}`}>{skill.category}</span>
                        <span className={`text-sm font-semibold ${completed ? "line-through text-muted-foreground" : "text-foreground"}`}>{skill.title}</span>
                    </div>
                </div>
                <button className="text-muted-foreground ml-auto shrink-0">
                    {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
            </div>
            <AnimatePresence>
                {expanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden">
                        <p className="px-4 pb-4 text-xs text-muted-foreground leading-relaxed pl-[52px]">{skill.description}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function ProjectCard({ project, level }) {
    const LEVEL_COLORS = {
        beginner: "bg-emerald-100 text-emerald-700 border-emerald-200",
        intermediate: "bg-amber-100 text-amber-700 border-amber-200",
        advanced: "bg-red-100 text-red-700 border-red-200",
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 hover:shadow-sm transition-all group">
            <div className="flex items-start justify-between gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Code2 className="h-4.5 w-4.5 h-[18px] w-[18px] text-primary" />
                </div>
                <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${LEVEL_COLORS[level] || ""}`}>{level}</span>
                    {project.xp && (
                        <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">+{project.xp} XP</span>
                    )}
                </div>
            </div>
            <h3 className="font-heading font-semibold text-sm mb-1.5">{project.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">{project.description}</p>
            <div className="flex gap-1.5 flex-wrap">
                {project.tech.map((t) => (
                    <span key={t} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full font-medium text-muted-foreground">{t}</span>
                ))}
            </div>
        </motion.div>
    );
}

function AIRecommendationPanel({ user, roadmap, completedSkills }) {
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState("plan");

    const run = async () => {
        setLoading(true);
        setResult("");
        const completedCount = completedSkills.length;
        const allSkills = [...(roadmap.year1 || []), ...(roadmap.year2 || [])];
        const remaining = allSkills.filter((s) => !completedSkills.includes(s.id)).slice(0, 5).map((s) => s.title);

        const prompts = {
            plan: `Create a 7-day personalized study plan for:
Branch: ${user?.branch || "CSE"}, Career Goal: ${user?.career_goal || "Full Stack Development"}, Year: ${user?.current_year || "2nd"}
Skills completed: ${completedCount}/${allSkills.length}
Next skills to learn: ${remaining.join(", ")}
Be specific, practical, day-by-day. Include coding practice hours, project work, and revision. Markdown format.`,
            gaps: `Analyze skill gaps for a ${user?.branch || "CSE"} student targeting ${user?.career_goal || "Full Stack Development"}.
Completed ${completedCount} of ${allSkills.length} roadmap skills.
Remaining: ${remaining.join(", ")}
Identify: 1) Critical gaps for placement, 2) Quick wins to close first, 3) Long-term skills. Be direct and actionable. Markdown.`,
            internship: `Create an internship preparation roadmap for:
Branch: ${user?.branch || "CSE"}, Goal: ${user?.career_goal || "Full Stack Development"}, Year: ${user?.current_year || "2nd"}
Skills done: ${completedCount}
Cover: resume tips, where to apply, portfolio preparation, interview prep, networking. Markdown format.`,
        };

        const res = await api.integrations.Core.InvokeLLM({ prompt: prompts[mode] });
        setResult(res);
        setLoading(false);
    };

    return (
        <div className="bg-gradient-to-br from-primary/10 via-card to-accent/5 border border-primary/20 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Brain className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <h3 className="font-heading font-semibold text-sm">AI Career Advisor</h3>
                    <p className="text-xs text-muted-foreground">Personalized for your branch, goal, and progress</p>
                </div>
            </div>

            <div className="flex gap-2 flex-wrap">
                {[["plan", "Weekly Study Plan"], ["gaps", "Skill Gap Analysis"], ["internship", "Internship Prep"]].map(([m, label]) => (
                    <button key={m} onClick={() => setMode(m)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${mode === m ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
                        {label}
                    </button>
                ))}
            </div>

            <Button onClick={run} disabled={loading} className="w-full rounded-xl h-9 text-xs">
                {loading ? <><Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />Generating...</> : <><Sparkles className="h-3.5 w-3.5 mr-1.5" />Generate AI Advice</>}
            </Button>

            <AnimatePresence>
                {result && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0 }} className="overflow-hidden">
                        <div className="bg-background/60 rounded-xl p-4 border border-border/50">
                            <ReactMarkdown className="text-xs prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0"
                                components={{
                                    h2: ({ children }) => <h2 className="text-xs font-bold mt-3 mb-1 text-foreground">{children}</h2>,
                                    h3: ({ children }) => <h3 className="text-xs font-bold mt-2 mb-1 text-foreground">{children}</h3>,
                                    p: ({ children }) => <p className="text-xs text-muted-foreground leading-relaxed my-1">{children}</p>,
                                    li: ({ children }) => <li className="text-xs text-muted-foreground leading-relaxed">{children}</li>,
                                    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                                }}>
                                {result}
                            </ReactMarkdown>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function PersonalizedRoadmap() {
    const [user, setUser] = useState(null);
    const [branch, setBranch] = useState("");
    const [goal, setGoal] = useState("");
    const [year, setYear] = useState("2nd Year");
    const [completedSkills, setCompletedSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [yearTab, setYearTab] = useState("Year 1");
    const [activeSection, setActiveSection] = useState("skills");

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            setBranch(me.branch || "CSE");
            setGoal(me.career_goal || "Full Stack Development");
            setYear(me.current_year || "2nd Year");
            const progress = await api.entities.SkillProgress.filter({ created_by: me.email });
            setCompletedSkills(progress.map((p) => p.skill_id));
            setLoading(false);
        }
        load();
    }, []);

    const handleProfileSave = async () => {
        setSaving(true);
        await api.auth.updateMe({ branch, career_goal: goal, current_year: year });
        setUser((u) => ({ ...u, branch, career_goal: goal, current_year: year }));
        toast.success("Profile updated! Roadmap refreshed.");
        setSaving(false);
    };

    const toggleSkill = async (skillId) => {
        const isCompleted = completedSkills.includes(skillId);
        if (isCompleted) {
            const records = await api.entities.SkillProgress.filter({ skill_id: skillId, created_by: user.email });
            if (records[0]) await api.entities.SkillProgress.delete(records[0].id);
            setCompletedSkills((prev) => prev.filter((s) => s !== skillId));
        } else {
            await api.entities.SkillProgress.create({ skill_id: skillId, completed: true, completed_date: new Date().toISOString() });
            setCompletedSkills((prev) => [...prev, skillId]);
            toast.success("+10 XP earned!", { duration: 1500 });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    const roadmap = getRoadmap(goal);
    const projectData = getProjects(goal);
    const recommendedDomains = getRecommendedDomains(branch);
    const currentYearSkills = yearTab === "Year 1" ? (roadmap.year1 || []) : (roadmap.year2 || []);
    const allSkills = [...(roadmap.year1 || []), ...(roadmap.year2 || [])];
    const completedCount = allSkills.filter((s) => completedSkills.includes(s.id)).length;
    const percentage = allSkills.length > 0 ? Math.round((completedCount / allSkills.length) * 100) : 0;
    const y1Skills = roadmap.year1 || [];
    const y2Skills = roadmap.year2 || [];
    const y1Done = y1Skills.filter((s) => completedSkills.includes(s.id)).length;
    const y2Done = y2Skills.filter((s) => completedSkills.includes(s.id)).length;

    const SECTIONS = [
        { id: "skills", label: "Skills Roadmap", icon: Target },
        { id: "projects", label: "Projects", icon: Code2 },
        { id: "techstack", label: "Tech Stack", icon: Zap },
        { id: "certifications", label: "Certifications", icon: Award },
        { id: "interview", label: "Interview Prep", icon: BookOpen },
        { id: "ai", label: "AI Advisor", icon: Brain },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-primary/15 via-card to-accent/10 border border-primary/20 rounded-2xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1">
                        <h1 className="font-heading text-2xl md:text-3xl font-bold">My Career Roadmap</h1>
                        <p className="text-muted-foreground mt-1 text-sm">
                            Personalized for <strong>{branch}</strong> → <strong>{goal}</strong>
                        </p>
                    </div>
                    {/* Quick profile selector */}
                    <div className="flex flex-wrap gap-2 items-center">
                        <Select value={branch} onValueChange={setBranch}>
                            <SelectTrigger className="h-9 w-36 rounded-xl text-xs">
                                <SelectValue placeholder="Branch" />
                            </SelectTrigger>
                            <SelectContent>
                                {BRANCHES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Select value={goal} onValueChange={setGoal}>
                            <SelectTrigger className="h-9 w-48 rounded-xl text-xs">
                                <SelectValue placeholder="Career Goal" />
                            </SelectTrigger>
                            <SelectContent>
                                {GOALS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Select value={year} onValueChange={setYear}>
                            <SelectTrigger className="h-9 w-32 rounded-xl text-xs">
                                <SelectValue placeholder="Year" />
                            </SelectTrigger>
                            <SelectContent>
                                {["1st Year", "2nd Year", "3rd Year", "4th Year"].map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Button onClick={handleProfileSave} disabled={saving} size="sm" className="rounded-xl h-9 text-xs">
                            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Apply →"}
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Progress Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                    { label: "Overall Progress", value: `${percentage}%`, color: "text-primary", sub: `${completedCount}/${allSkills.length} skills` },
                    { label: "Year 1 Done", value: `${y1Done}/${y1Skills.length}`, color: "text-emerald-500", sub: y1Done === y1Skills.length ? "✅ Complete!" : "In progress" },
                    { label: "Year 2 Done", value: `${y2Done}/${y2Skills.length}`, color: "text-amber-500", sub: y2Done === y2Skills.length ? "✅ Complete!" : "In progress" },
                    { label: "Placement Ready", value: percentage >= 70 ? "High 🎯" : percentage >= 40 ? "Mid 📈" : "Early 🌱", color: percentage >= 70 ? "text-emerald-500" : "text-primary", sub: "Based on progress" },
                ].map((s) => (
                    <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
                        <p className={`text-xl font-heading font-bold ${s.color}`}>{s.value}</p>
                        <p className="text-xs font-semibold mt-0.5">{s.label}</p>
                        <p className="text-[10px] text-muted-foreground">{s.sub}</p>
                    </div>
                ))}
            </div>

            {/* Progress Bar */}
            <div className="bg-card border border-border rounded-2xl p-4">
                <div className="flex justify-between text-xs mb-2">
                    <span className="font-semibold">Roadmap Completion</span>
                    <span className="text-primary font-bold">{percentage}%</span>
                </div>
                <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        initial={{ width: 0 }} animate={{ width: `${percentage}%` }} transition={{ duration: 1, delay: 0.3 }} />
                </div>
            </div>

            {/* Section Nav */}
            <div className="flex gap-1 bg-secondary p-1.5 rounded-2xl overflow-x-auto">
                {SECTIONS.map((s) => {
                    const Icon = s.icon;
                    return (
                        <button key={s.id} onClick={() => setActiveSection(s.id)}
                            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${activeSection === s.id ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                            <Icon className={`h-3.5 w-3.5 ${activeSection === s.id ? "text-primary" : ""}`} />
                            {s.label}
                        </button>
                    );
                })}
            </div>

            {/* Section Content */}
            <AnimatePresence mode="wait">
                <motion.div key={activeSection} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>

                    {/* SKILLS */}
                    {activeSection === "skills" && (
                        <div className="space-y-4">
                            <div className="flex gap-2 bg-secondary p-1 rounded-xl w-fit">
                                {YEAR_TABS.map((tab) => (
                                    <button key={tab} onClick={() => setYearTab(tab)}
                                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${yearTab === tab ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}>
                                        {tab}
                                        <span className="ml-2 text-[10px] text-muted-foreground">
                                            {(tab === "Year 1" ? y1Skills : y2Skills).filter((s) => completedSkills.includes(s.id)).length}/
                                            {(tab === "Year 1" ? y1Skills : y2Skills).length}
                                        </span>
                                    </button>
                                ))}
                            </div>
                            <div className="space-y-2">
                                {currentYearSkills.map((skill, i) => (
                                    <SkillItem key={skill.id} skill={skill} completed={completedSkills.includes(skill.id)} onToggle={toggleSkill} index={i} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* PROJECTS */}
                    {activeSection === "projects" && (
                        <div className="space-y-6">
                            {["beginner", "intermediate", "advanced"].map((level) => {
                                const items = projectData[level];
                                if (!items || items.length === 0) return null;
                                return (
                                    <div key={level}>
                                        <h3 className="font-heading font-semibold text-sm capitalize mb-3 flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full ${level === "beginner" ? "bg-emerald-500" : level === "intermediate" ? "bg-amber-500" : "bg-red-500"}`} />
                                            {level} Projects
                                        </h3>
                                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {items.map((project, i) => (
                                                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                                                    <ProjectCard project={project} level={level} />
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* TECH STACK */}
                    {activeSection === "techstack" && (
                        <div className="space-y-5">
                            <div className="bg-card border border-border rounded-2xl p-5">
                                <h3 className="font-heading font-semibold text-sm mb-4 flex items-center gap-2">
                                    <Zap className="h-4 w-4 text-primary" /> Core Tech Stack for {goal}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {(roadmap.techStack || []).map((tech, i) => (
                                        <motion.span key={tech} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                                            className="px-3 py-1.5 bg-primary/10 text-primary rounded-xl text-xs font-semibold border border-primary/20 hover:bg-primary/20 transition-colors cursor-default">
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                            {/* Recommended additional domains for this branch */}
                            <div className="bg-card border border-border rounded-2xl p-5">
                                <h3 className="font-heading font-semibold text-sm mb-3 flex items-center gap-2">
                                    <Star className="h-4 w-4 text-amber-500" /> Other Recommended Domains for {branch}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {recommendedDomains.filter((d) => d !== goal).map((domain) => (
                                        <button key={domain} onClick={() => { setGoal(domain); setActiveSection("skills"); }}
                                            className="px-3 py-1.5 bg-secondary rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors flex items-center gap-1.5">
                                            {domain} <ArrowRight className="h-3 w-3" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CERTIFICATIONS */}
                    {activeSection === "certifications" && (
                        <div className="bg-card border border-border rounded-2xl p-5">
                            <h3 className="font-heading font-semibold text-sm mb-4 flex items-center gap-2">
                                <Award className="h-4 w-4 text-amber-500" /> Recommended Certifications for {goal}
                            </h3>
                            <div className="space-y-3">
                                {(roadmap.certifications || []).map((cert, i) => (
                                    <motion.div key={cert} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                                        className="flex items-center gap-3 p-3 bg-secondary/40 rounded-xl hover:bg-secondary/60 transition-colors">
                                        <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                                            <Award className="h-4 w-4 text-amber-600" />
                                        </div>
                                        <span className="text-sm font-medium">{cert}</span>
                                        <span className="ml-auto text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Recommended</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* INTERVIEW PREP */}
                    {activeSection === "interview" && (
                        <div className="space-y-4">
                            <div className="bg-card border border-border rounded-2xl p-5">
                                <h3 className="font-heading font-semibold text-sm mb-4 flex items-center gap-2">
                                    <BookOpen className="h-4 w-4 text-primary" /> Interview Topics for {goal}
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-2">
                                    {(roadmap.interviewTopics || []).map((topic, i) => (
                                        <motion.div key={topic} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                            className="flex items-center gap-2.5 p-3 bg-secondary/40 rounded-xl">
                                            <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                                                <span className="text-[10px] font-bold text-primary">{i + 1}</span>
                                            </div>
                                            <span className="text-sm">{topic}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-primary/10 to-accent/5 border border-primary/20 rounded-2xl p-5">
                                <h3 className="font-heading font-semibold text-sm mb-3">Internship Preparation Checklist</h3>
                                <div className="space-y-2">
                                    {[
                                        "Resume with 2+ projects and skills",
                                        "LinkedIn profile with connections",
                                        `GitHub with ${goal === "Competitive Programming" ? "5+ contest solutions" : "3+ complete project repos"}`,
                                        "LeetCode 100+ problems solved",
                                        "Apply to 30+ companies on Internshala/LinkedIn",
                                        "Prepare STAR stories for HR interviews",
                                        "Mock interviews with peers (2+ sessions)",
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* AI ADVISOR */}
                    {activeSection === "ai" && (
                        <AIRecommendationPanel user={{ ...user, branch, career_goal: goal, current_year: year }} roadmap={roadmap} completedSkills={completedSkills} />
                    )}

                </motion.div>
            </AnimatePresence>
        </div>
    );
}