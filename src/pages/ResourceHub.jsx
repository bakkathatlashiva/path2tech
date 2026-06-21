import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ExternalLink, BookOpen, Youtube, FileText, Globe, Star } from "lucide-react";
import { Input } from "@/components/ui/input";

const RESOURCES = [
    // DSA
    { id: 1, title: "Striver's A2Z DSA Sheet", type: "Course", category: "DSA", domain: "All", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", description: "Most comprehensive DSA sheet for placements. 450+ problems organized topic-wise.", stars: 5, free: true },
    { id: 2, title: "NeetCode 150", type: "Practice", category: "DSA", domain: "All", url: "https://neetcode.io/practice", description: "Curated 150 LeetCode problems with video solutions. Best for interview prep.", stars: 5, free: true },
    { id: 3, title: "CS50 Introduction to Computer Science", type: "Course", category: "CS Basics", domain: "All", url: "https://cs50.harvard.edu/x/", description: "Harvard's legendary intro to CS. Perfect for 1st year students.", stars: 5, free: true },
    // Web Dev
    { id: 4, title: "The Odin Project", type: "Course", category: "Web Dev", domain: "Web Development", url: "https://www.theodinproject.com/", description: "Full-stack web development curriculum. Project-based learning from scratch.", stars: 5, free: true },
    { id: 5, title: "React Official Docs", type: "Docs", category: "Web Dev", domain: "Web Development", url: "https://react.dev/", description: "Official React documentation with interactive examples and tutorials.", stars: 4, free: true },
    { id: 6, title: "JavaScript.info", type: "Docs", category: "Web Dev", domain: "Web Development", url: "https://javascript.info/", description: "Modern JavaScript tutorial from basics to advanced. Best JS resource.", stars: 5, free: true },
    { id: 7, title: "Full Stack Open (Helsinki)", type: "Course", category: "Web Dev", domain: "Web Development", url: "https://fullstackopen.com/", description: "Free university-level full stack course. React, Node, MongoDB, GraphQL.", stars: 5, free: true },
    // AI/ML
    { id: 8, title: "fast.ai Practical Deep Learning", type: "Course", category: "AI/ML", domain: "AI/ML", url: "https://course.fast.ai/", description: "Top-down practical approach to deep learning. No heavy math prerequisites.", stars: 5, free: true },
    { id: 9, title: "Kaggle Learn", type: "Practice", category: "AI/ML", domain: "AI/ML", url: "https://www.kaggle.com/learn", description: "Free micro-courses on ML, Python, SQL and data science with hands-on notebooks.", stars: 4, free: true },
    { id: 10, title: "Andrew Ng's ML Specialization", type: "Course", category: "AI/ML", domain: "AI/ML", url: "https://www.coursera.org/specializations/machine-learning-introduction", description: "The gold standard ML course by Andrew Ng. Theory + practice balanced.", stars: 5, free: false },
    // System Design
    { id: 11, title: "System Design Primer (GitHub)", type: "Docs", category: "System Design", domain: "All", url: "https://github.com/donnemartin/system-design-primer", description: "200k+ stars GitHub repo. Everything you need for system design interviews.", stars: 5, free: true },
    { id: 12, title: "Grokking System Design (Educative)", type: "Course", category: "System Design", domain: "All", url: "https://www.educative.io/courses/grokking-modern-system-design-interview-for-engineers-managers", description: "Most popular system design interview prep course. Visual and structured.", stars: 5, free: false },
    // CP / Placements
    { id: 13, title: "Codeforces", type: "Practice", category: "Competitive Programming", domain: "All", url: "https://codeforces.com/", description: "Best platform for competitive programming contests and problem solving.", stars: 5, free: true },
    { id: 14, title: "LeetCode", type: "Practice", category: "DSA", domain: "All", url: "https://leetcode.com/", description: "Industry standard platform for coding interview preparation.", stars: 5, free: true },
    { id: 15, title: "InterviewBit", type: "Practice", category: "Placements", domain: "All", url: "https://www.interviewbit.com/", description: "Structured interview prep with company-wise questions and mock tests.", stars: 4, free: true },
    // Data Science
    { id: 16, title: "Towards Data Science", type: "Blog", category: "Data Science", domain: "Data Science", url: "https://towardsdatascience.com/", description: "High-quality data science articles, tutorials and case studies.", stars: 4, free: true },
    { id: 17, title: "StatQuest with Josh Starmer", type: "Video", category: "AI/ML", domain: "Data Science", url: "https://www.youtube.com/@statquest", description: "Best YouTube channel for statistics and ML concepts explained simply.", stars: 5, free: true },
    // Open Source
    { id: 18, title: "First Contributions (GitHub)", type: "Docs", category: "Open Source", domain: "All", url: "https://github.com/firstcontributions/first-contributions", description: "Step-by-step guide to make your first open source contribution on GitHub.", stars: 4, free: true },
    { id: 19, title: "Good First Issues", type: "Practice", category: "Open Source", domain: "All", url: "https://goodfirstissues.com/", description: "Find beginner-friendly issues across GitHub repositories to contribute to.", stars: 4, free: true },
    // Resume/Career
    { id: 20, title: "Tech Interview Handbook", type: "Docs", category: "Placements", domain: "All", url: "https://www.techinterviewhandbook.org/", description: "Complete guide to the tech interview process: resume, coding, behavioral.", stars: 5, free: true },
];

const CATEGORIES = ["All", "DSA", "Web Dev", "AI/ML", "Data Science", "System Design", "Competitive Programming", "Placements", "Open Source", "CS Basics"];
const TYPE_ICONS = { Course: BookOpen, Video: Youtube, Docs: FileText, Practice: Globe, Blog: FileText };
const TYPE_COLORS = {
    Course: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Video: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    Docs: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    Practice: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Blog: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

export default function ResourceHub() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filtered = RESOURCES.filter((r) => {
        const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === "All" || r.category === category;
        return matchSearch && matchCategory;
    });

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Resource Hub</h1>
                <p className="text-muted-foreground mt-1 text-sm">Curated learning resources for every stage of your BTech journey.</p>
            </motion.div>

            {/* Filters */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-2xl p-5 space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search resources..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 h-11 rounded-xl" />
                </div>
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </motion.div>

            <p className="text-xs text-muted-foreground">{filtered.length} resources found</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((res, i) => {
                    const Icon = TYPE_ICONS[res.type] || Globe;
                    return (
                        <motion.div
                            key={res.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group flex flex-col"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full flex items-center gap-1 ${TYPE_COLORS[res.type] || "bg-secondary text-secondary-foreground"}`}>
                                    <Icon className="h-2.5 w-2.5" />{res.type}
                                </span>
                                {res.free ? (
                                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">FREE</span>
                                ) : (
                                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-full">PAID</span>
                                )}
                            </div>

                            <h3 className="font-heading font-semibold text-sm mb-1.5 group-hover:text-primary transition-colors leading-snug">{res.title}</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-4">{res.description}</p>

                            <div className="flex items-center justify-between">
                                <div className="flex gap-0.5">
                                    {Array.from({ length: 5 }).map((_, si) => (
                                        <Star key={si} className={`h-3 w-3 ${si < res.stars ? "text-amber-400 fill-amber-400" : "text-border"}`} />
                                    ))}
                                </div>
                                <a href={res.url} target="_blank" rel="noreferrer">
                                    <button className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                                        Visit <ExternalLink className="h-3 w-3" />
                                    </button>
                                </a>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                    <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No resources found</p>
                    <p className="text-sm">Try a different search or category</p>
                </div>
            )}
        </div>
    );
}