import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion } from "framer-motion";
import { Target, Zap, TrendingUp, AlertCircle, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getRoadmap } from "@/lib/roadmapData";
import ReactMarkdown from "react-markdown";

const ROLE_SKILLS = {
    "Web Development": ["HTML/CSS", "JavaScript", "React", "Node.js", "REST APIs", "MongoDB", "Git", "TypeScript", "System Design Basics", "DSA (Medium)"],
    "AI/ML": ["Python", "NumPy/Pandas", "ML Algorithms", "TensorFlow/PyTorch", "Data Preprocessing", "Statistics", "SQL", "Deep Learning", "NLP Basics", "DSA (Medium)"],
    "Core Engineering": ["C/C++", "Data Structures", "OS Concepts", "DBMS", "Computer Networks", "Embedded Systems", "Digital Electronics", "Mathematics", "VLSI Basics", "Problem Solving"],
    "Data Science": ["Python", "Statistics", "Pandas/NumPy", "SQL", "Data Visualization", "ML Algorithms", "Tableau/Power BI", "Feature Engineering", "Big Data Basics", "Communication"],
    "Cybersecurity": ["Networking Fundamentals", "Linux", "Python Scripting", "Cryptography", "Web Security (OWASP)", "Penetration Testing Basics", "Firewalls/IDS", "Ethical Hacking", "SIEM Tools", "DSA (Basic)"],
};

function ScoreRing({ score }) {
    const color = score >= 70 ? "text-emerald-500" : score >= 40 ? "text-amber-500" : "text-red-500";
    const label = score >= 70 ? "Placement Ready" : score >= 40 ? "On Track" : "Needs Work";
    return (
        <div className="flex flex-col items-center justify-center p-6">
            <div className="relative w-36 h-36">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--border))" strokeWidth="10" />
                    <circle
                        cx="60" cy="60" r="50" fill="none"
                        stroke={score >= 70 ? "#10b981" : score >= 40 ? "#f59e0b" : "#ef4444"}
                        strokeWidth="10"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        strokeDashoffset={`${2 * Math.PI * 50 * (1 - score / 100)}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-3xl font-heading font-bold ${color}`}>{score}%</span>
                    <span className="text-xs text-muted-foreground font-medium">{label}</span>
                </div>
            </div>
            <p className="text-sm font-semibold mt-2">Placement Readiness Score</p>
        </div>
    );
}

export default function SkillGap() {
    const [userCtx, setUserCtx] = useState(null);
    const [completedSkills, setCompletedSkills] = useState([]);
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [placementScore, setPlacementScore] = useState(0);
    const [initialLoading, setInitialLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            const skills = await api.entities.SkillProgress.filter({ created_by: me.email });
            const completed = skills.filter((s) => s.completed).map((s) => s.skill_id);
            setUserCtx(me);
            setCompletedSkills(completed);

            // Calculate placement score
            const roadmap = getRoadmap(me.career_goal);
            const totalSkills = [...(roadmap?.year1 || []), ...(roadmap?.year2 || [])].length;
            const skillScore = totalSkills > 0 ? Math.round((completed.length / totalSkills) * 50) : 0;
            const yearBonus = me.current_year === "3rd Year" ? 10 : me.current_year === "4th Year" ? 20 : 0;
            setPlacementScore(Math.min(100, skillScore + yearBonus + (completed.length > 5 ? 10 : 0)));
            setInitialLoading(false);
        }
        load();
    }, []);

    const runAnalysis = async () => {
        if (!userCtx?.career_goal) return;
        setLoading(true);
        setAnalysis(null);

        const targetRole = userCtx.career_goal;
        const required = ROLE_SKILLS[targetRole] || ROLE_SKILLS["Web Development"];
        const roadmap = getRoadmap(targetRole);
        const allSkills = [...(roadmap?.year1 || []), ...(roadmap?.year2 || [])].map((s) => s.title);
        const completedTitles = allSkills.filter((_, i) => completedSkills.includes(allSkills[i]));

        const result = await api.integrations.Core.InvokeLLM({
            prompt: `You are a career advisor for BTech students. Analyze this student's skill gap.

Student Profile:
- Branch: ${userCtx.branch || "CSE"}
- Career Goal: ${targetRole}
- Current Year: ${userCtx.current_year || "Not specified"}
- Skills Completed Count: ${completedSkills.length}
- Required Skills for ${targetRole}: ${required.join(", ")}

Provide a structured skill gap analysis with these sections:

### ✅ Strengths
(based on their progress, mention 2-3 positive observations)

### 🔴 Critical Missing Skills
(list top 5 skills they must learn for ${targetRole}, be specific)

### 📋 30-Day Action Plan
(give a concrete week-by-week plan for the next 30 days)

### 🎯 Top 3 Projects to Build Now
(specific project titles with tech stack relevant to ${targetRole})

### 📈 How to Improve Placement Score
(3-4 specific actionable tips)

Be direct, specific, and encouraging. No fluff.`,
        });

        setAnalysis(result);
        setLoading(false);
    };

    if (initialLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Skill Gap Analyzer</h1>
                <p className="text-muted-foreground mt-1 text-sm">
                    Understand where you stand vs your target role and get a personalized action plan.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-5">
                {/* Placement Score */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-card border border-border rounded-2xl col-span-1 flex flex-col items-center"
                >
                    <ScoreRing score={placementScore} />
                    <div className="px-6 pb-6 w-full space-y-3">
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Skills Completed</span>
                                <span className="font-semibold">{completedSkills.length}</span>
                            </div>
                            <Progress value={Math.min(100, completedSkills.length * 5)} className="h-1.5" />
                        </div>
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Target Role</span>
                                <span className="font-semibold text-primary truncate max-w-[120px]">{userCtx?.career_goal || "Not set"}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Required Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-card border border-border rounded-2xl p-5 md:col-span-2"
                >
                    <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
                        <Target className="h-4 w-4 text-primary" />
                        Required Skills for {userCtx?.career_goal || "Your Goal"}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        {(ROLE_SKILLS[userCtx?.career_goal] || ROLE_SKILLS["Web Development"]).map((skill) => (
                            <div
                                key={skill}
                                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${completedSkills.length > 3
                                        ? "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400"
                                        : "bg-secondary border-border text-secondary-foreground"
                                    }`}
                            >
                                {completedSkills.length > 3 ? (
                                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                                ) : (
                                    <AlertCircle className="h-3 w-3 shrink-0 text-amber-500" />
                                )}
                                {skill}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* AI Analysis */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card border border-border rounded-2xl p-6"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-semibold flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary" />
                        AI-Powered Gap Analysis
                    </h3>
                    <Button onClick={runAnalysis} disabled={loading} size="sm" className="rounded-xl h-8 text-xs">
                        {loading ? (
                            <><Loader2 className="h-3 w-3 mr-1.5 animate-spin" /> Analyzing...</>
                        ) : (
                            <><RefreshCw className="h-3 w-3 mr-1.5" /> {analysis ? "Re-analyze" : "Run Analysis"}</>
                        )}
                    </Button>
                </div>

                {!analysis && !loading && (
                    <div className="text-center py-10 text-muted-foreground">
                        <TrendingUp className="h-10 w-10 mx-auto mb-3 opacity-30" />
                        <p className="font-medium text-sm">Click "Run Analysis" to get your personalized skill gap report</p>
                        <p className="text-xs mt-1">Powered by AI · Takes ~10 seconds</p>
                    </div>
                )}

                {loading && (
                    <div className="flex items-center justify-center py-10 gap-3 text-muted-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span className="text-sm">Analyzing your skills and building your action plan...</span>
                    </div>
                )}

                {analysis && (
                    <ReactMarkdown
                        className="prose prose-sm dark:prose-invert max-w-none"
                        components={{
                            h3: ({ children }) => <h3 className="font-heading font-semibold text-base mt-5 mb-2 first:mt-0">{children}</h3>,
                            p: ({ children }) => <p className="text-sm text-muted-foreground leading-relaxed my-1">{children}</p>,
                            ul: ({ children }) => <ul className="space-y-1 ml-4 list-disc my-2">{children}</ul>,
                            li: ({ children }) => <li className="text-sm text-muted-foreground">{children}</li>,
                            strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                        }}
                    >
                        {analysis}
                    </ReactMarkdown>
                )}
            </motion.div>
        </div>
    );
}