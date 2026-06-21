import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Loader2, Map, Target, Briefcase, FileText, CalendarDays, Calendar, Brain } from "lucide-react";
import ReactMarkdown from "react-markdown";

const MD = ({ content }) => (
    <ReactMarkdown
        className="prose prose-sm dark:prose-invert max-w-none"
        components={{
            h2: ({ children }) => <h2 className="font-heading font-bold text-base mt-5 mb-2 first:mt-0 text-foreground">{children}</h2>,
            h3: ({ children }) => <h3 className="font-heading font-semibold text-sm mt-4 mb-1.5 text-foreground">{children}</h3>,
            p: ({ children }) => <p className="text-sm text-muted-foreground leading-relaxed my-1.5">{children}</p>,
            ul: ({ children }) => <ul className="space-y-1 ml-4 list-disc my-2">{children}</ul>,
            ol: ({ children }) => <ol className="space-y-1 ml-4 list-decimal my-2">{children}</ol>,
            li: ({ children }) => <li className="text-sm text-muted-foreground">{children}</li>,
            strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
            code: ({ children }) => <code className="px-1.5 py-0.5 rounded-md bg-secondary text-xs font-mono">{children}</code>,
        }}
    >
        {content}
    </ReactMarkdown>
);

function ResultCard({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-6 mt-4"
        >
            {children}
        </motion.div>
    );
}

function LoadingState({ text }) {
    return (
        <div className="flex items-center gap-3 py-12 justify-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-sm">{text}</span>
        </div>
    );
}

export default function AIPlanner() {
    const [user, setUser] = useState(null);
    const [results, setResults] = useState({});
    const [loading, setLoading] = useState({});

    useEffect(() => {
        api.auth.me().then(setUser).catch(() => { });
    }, []);

    const run = async (key, prompt, loadingText) => {
        setLoading((p) => ({ ...p, [key]: loadingText || "Generating..." }));
        setResults((p) => ({ ...p, [key]: null }));
        const res = await api.integrations.Core.InvokeLLM({ prompt });
        setResults((p) => ({ ...p, [key]: res }));
        setLoading((p) => ({ ...p, [key]: null }));
    };

    const careerPath = user?.career_goal || "Web Development";
    const year = user?.current_year || "2nd Year";
    const branch = user?.branch || "CSE";

    // ── Skill Gap ──────────────────────────────────────────────────
    const runSkillGap = () =>
        run(
            "skillGap",
            `You are a senior software engineer and career coach. Analyze the skill gap for a BTech student.

Student Profile:
- Career Path: ${careerPath}
- Branch: ${branch}
- Current Year: ${year}

Industry-required skills for ${careerPath} (compare against these):

**Step 1 – Missing Skills**
List skills the student likely lacks at this stage, sorted by importance.

**Step 2 – Priority Level**
For each missing skill, assign: 🔴 High | 🟡 Medium | 🟢 Low

**Step 3 – Recommended Learning Order**
Give a numbered sequence to learn them (most impactful first).

**Step 4 – Suggested Tools & Technologies**
For each skill, suggest specific tools, platforms, courses.

**Step 5 – 30-Day Action Plan**
Day-by-day or week-by-week concrete plan tailored to ${careerPath}.

Be specific, practical, and beginner-friendly. Use markdown headers and bullet points.`,
            "Analyzing skill gap..."
        );

    // ── 4-Year Roadmap ─────────────────────────────────────────────
    const runRoadmap = () =>
        run(
            "roadmap",
            `Generate a detailed 4-year BTech roadmap for Career Path: ${careerPath} (Branch: ${branch}).

## Year 1 → Foundation
- Core skills to learn
- Tools & technologies
- Mini projects to build
- Preparation steps for next year

## Year 2 → Skill Building
- Intermediate skills
- Advanced tools
- Real-world projects
- Internship application prep

## Year 3 → Advanced + Internship
- Advanced skills (system design, DSA hard, domain expertise)
- Off-campus internship strategy
- Open source contributions
- Portfolio building

## Year 4 → Placement + Job Ready
- Placement prep timeline (aptitude, coding, HR)
- System design interview prep
- Final year project guidance
- Job application strategy & salary negotiation

Make each section practical, industry-relevant, and specific to ${careerPath}. Use markdown.`,
            "Building your 4-year roadmap..."
        );

    // ── Internships ────────────────────────────────────────────────
    const runInternships = () =>
        run(
            "internships",
            `Suggest internship opportunities for a BTech student.

Student:
- Career Path: ${careerPath}
- Year: ${year}
- Branch: ${branch}

Provide:

## Recommended Roles
List 5–6 specific internship roles suited for this student.

## Required Skills for Each Role
What they must know before applying.

## Preparation Steps
Week-by-week prep plan (4 weeks) to be ready for applications.

## Application Tips
- Where to find internships (platforms, company portals)
- How to write cold emails / LinkedIn messages
- Resume tips for ${careerPath}
- How to crack the interview

## Timeline Plan
Month-wise action plan from preparation to offer letter.

Be specific, use real platforms (LinkedIn, Internshala, AngelList, etc.), and practical advice.`,
            "Finding internship opportunities..."
        );

    // ── Resume AI ──────────────────────────────────────────────────
    const runResume = () =>
        run(
            "resume",
            `Generate an ATS-friendly resume template and tips for a BTech student.

Student:
- Career Path: ${careerPath}
- Branch: ${branch}
- Year: ${year}

## ATS-Optimized Resume Structure

### Contact & Header
What to include, how to format.

### Professional Summary (3 lines)
Write a strong summary with ${careerPath} keywords. Use action verbs.

### Technical Skills Section
List domain-specific skills for ${careerPath} formatted for ATS. Group by category.

### Projects Section (3 examples)
Write 3 sample project bullet points with:
- Strong action verbs (Developed, Built, Implemented, Optimized)
- Quantified impact
- Tech stack mentioned
- For ${careerPath} specifically

### Experience / Internship Section
How to write internship bullets with impact.

### Keywords to Include
List 20+ ATS keywords specific to ${careerPath} roles.

## Pro Tips
5 key ATS optimization tips to rank higher.

Make it practical with actual example bullet points.`,
            "Generating ATS resume guide..."
        );

    // ── Daily Plan ─────────────────────────────────────────────────
    const runDailyPlan = () =>
        run(
            "daily",
            `Create a daily learning plan for a BTech student.

Career Path: ${careerPath}
Year: ${year}
Branch: ${branch}
Date: ${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}

Generate today's plan:

## 🎯 Goal of the Day
One clear, achievable goal.

## 📋 Today's 5 Tasks
For each task:
- Task name
- Estimated time (realistic)
- Why it matters
- Specific resource (YouTube channel, website, LeetCode tag, etc.)

## ⏰ Suggested Schedule
Hour-by-hour schedule (e.g., 9am–10am: DSA, 10am–11am: Project work)

## 💡 Tip of the Day
One actionable tip specific to ${careerPath}.

Keep it motivating, practical, and specific. Not generic.`,
            "Planning your day..."
        );

    // ── Weekly Plan ────────────────────────────────────────────────
    const runWeeklyPlan = () =>
        run(
            "weekly",
            `Create a weekly roadmap for a BTech student.

Career Path: ${careerPath}
Year: ${year}
Branch: ${branch}

Generate a full week plan (Monday to Sunday):

## Week Overview
One-line weekly theme/goal.

## Day-wise Plan
For each day (Mon–Sun):
**[Day]**: 
- Morning task (1–2 hours): [specific topic]
- Evening task (1–2 hours): [practice/project]
- Goal: [what you'll achieve]

## Learning vs Practice Balance
How to split time between learning new concepts and practice.

## Project Work
Which days to work on projects and what to build this week.

## Weekend Revision
What to revise and consolidate on weekends.

## Weekly Checkpoint
How to measure if you had a productive week.

Be specific to ${careerPath}. Give real resources.`,
            "Building your weekly plan..."
        );

    // ── Mentor ─────────────────────────────────────────────────────
    const runMentor = () =>
        run(
            "mentor",
            `Act as a strict but supportive senior mentor for a BTech student.

Student: ${careerPath} | ${year} | ${branch}

Generate a complete study framework:

## 📅 Today's Tasks (3–5)
Specific, actionable tasks for today with time estimates.

## 📆 This Week's Plan
Day-wise breakdown with learning + practice balance.

## 🗓️ This Month's Goals
4 weekly milestones leading to a bigger achievement.

## 📈 Progressive Difficulty
How to increase difficulty each week to avoid plateaus.

## 🌍 Real-World Learning
3 ways to apply what you learn to real projects or contributions this month.

## ⚡ Mentor's Message
A direct, honest, motivating message about what ${year} students MUST focus on for ${careerPath}.

Be like a strict IIT senior who cares — honest, specific, no fluff.`,
            "Your mentor is preparing your plan..."
        );

    const tabs = [
        { id: "skillGap", label: "Skill Gap", icon: Target, run: runSkillGap, desc: "Compare your skills vs industry requirements" },
        { id: "roadmap", label: "4-Year Roadmap", icon: Map, run: runRoadmap, desc: "Complete BTech journey roadmap" },
        { id: "internships", label: "Internships", icon: Briefcase, run: runInternships, desc: "Tailored internship strategy" },
        { id: "resume", label: "ATS Resume", icon: FileText, run: runResume, desc: "ATS-optimized resume guide" },
        { id: "daily", label: "Daily Plan", icon: CalendarDays, run: runDailyPlan, desc: "Today's personalized tasks" },
        { id: "weekly", label: "Weekly Plan", icon: Calendar, run: runWeeklyPlan, desc: "Full week schedule" },
        { id: "mentor", label: "AI Mentor", icon: Brain, run: runMentor, desc: "Daily + weekly + monthly goals" },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">AI Career Planner</h1>
                <p className="text-muted-foreground mt-1 text-sm">
                    Personalized for <span className="font-semibold text-foreground">{careerPath}</span> · {year} · {branch}
                </p>
            </motion.div>

            <Tabs defaultValue="skillGap">
                <TabsList className="flex flex-wrap gap-1 h-auto bg-secondary rounded-xl p-1.5">
                    {tabs.map((t) => (
                        <TabsTrigger key={t.id} value={t.id} className="rounded-lg px-3 py-2 text-xs font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm flex items-center gap-1.5">
                            <t.icon className="h-3.5 w-3.5" />
                            {t.label}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {tabs.map((t) => (
                    <TabsContent key={t.id} value={t.id} className="mt-5">
                        <div className="bg-card border border-border rounded-2xl p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <t.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-semibold">{t.label}</h3>
                                        <p className="text-xs text-muted-foreground mt-0.5">{t.desc}</p>
                                    </div>
                                </div>
                                <Button
                                    onClick={t.run}
                                    disabled={!!loading[t.id]}
                                    className="rounded-xl h-9 text-xs shrink-0"
                                >
                                    {loading[t.id] ? (
                                        <><Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />Generating...</>
                                    ) : (
                                        <><t.icon className="h-3.5 w-3.5 mr-1.5" />Generate</>
                                    )}
                                </Button>
                            </div>

                            {loading[t.id] && <LoadingState text={loading[t.id]} />}

                            {!loading[t.id] && !results[t.id] && (
                                <div className="text-center py-12 text-muted-foreground">
                                    <t.icon className="h-10 w-10 mx-auto mb-3 opacity-20" />
                                    <p className="text-sm font-medium">Click "Generate" to get your personalized {t.label}</p>
                                    <p className="text-xs mt-1">AI-powered · Tailored to your profile · Takes ~10s</p>
                                </div>
                            )}

                            {results[t.id] && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
                                    <MD content={results[t.id]} />
                                </motion.div>
                            )}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}