import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    BookOpen, Search, Bookmark, BookmarkCheck, Sparkles, Loader2, ExternalLink, Upload, FileText, CheckCircle2, X
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";

const NOTES_LIBRARY = [
    { id: "n1", title: "C Programming Complete Notes", subject: "C", domain: "Core", difficulty: "Beginner", pages: 85, description: "Pointers, arrays, structs, file I/O, memory management", pdfUrl: "https://www.cs.uic.edu/~jbell/CourseNotes/C_Programming/", topics: ["Pointers", "Arrays", "Structs", "Memory"] },
    { id: "n2", title: "C++ OOP and STL Handbook", subject: "C++", domain: "Core", difficulty: "Intermediate", pages: 120, description: "Classes, inheritance, templates, STL containers and algorithms", pdfUrl: "https://isocpp.org/wiki/faq/", topics: ["OOP", "Templates", "STL", "Inheritance"] },
    { id: "n3", title: "Java Complete Reference", subject: "Java", domain: "Core", difficulty: "Beginner", pages: 200, description: "OOP, collections, multithreading, Java 17 features", pdfUrl: "https://docs.oracle.com/javase/tutorial/", topics: ["OOP", "Collections", "Threads", "Streams"] },
    { id: "n4", title: "Python Mastery Guide", subject: "Python", domain: "Core", difficulty: "Beginner", pages: 150, description: "Syntax, functions, classes, decorators, async programming", pdfUrl: "https://docs.python.org/3/tutorial/", topics: ["Functions", "Classes", "Decorators", "Async"] },
    { id: "n5", title: "HTML5 and CSS3 Modern Guide", subject: "HTML/CSS", domain: "Web", difficulty: "Beginner", pages: 95, description: "Semantic HTML, Flexbox, Grid, animations, responsive design", pdfUrl: "https://developer.mozilla.org/en-US/docs/Web", topics: ["Flexbox", "Grid", "Animations", "Responsive"] },
    { id: "n6", title: "JavaScript Deep Dive", subject: "JavaScript", domain: "Web", difficulty: "Intermediate", pages: 180, description: "Closures, promises, async/await, prototypes, ES2023 features", pdfUrl: "https://javascript.info/", topics: ["Closures", "Promises", "Prototypes", "ES6+"] },
    { id: "n7", title: "TypeScript Handbook", subject: "TypeScript", domain: "Web", difficulty: "Intermediate", pages: 110, description: "Types, interfaces, generics, decorators, utility types", pdfUrl: "https://www.typescriptlang.org/docs/handbook/intro.html", topics: ["Types", "Interfaces", "Generics", "Decorators"] },
    { id: "n8", title: "React.js Complete Notes", subject: "React", domain: "Web", difficulty: "Intermediate", pages: 140, description: "Hooks, context, Redux, performance optimization, testing", pdfUrl: "https://react.dev/learn", topics: ["Hooks", "Context", "Redux", "Performance"] },
    { id: "n9", title: "SQL Complete Reference", subject: "SQL", domain: "Database", difficulty: "Beginner", pages: 100, description: "DDL, DML, joins, indexes, transactions, optimization", pdfUrl: "https://www.w3schools.com/sql/", topics: ["JOINs", "Indexes", "Transactions", "Subqueries"] },
    { id: "n10", title: "MongoDB Notes and Patterns", subject: "MongoDB", domain: "Database", difficulty: "Intermediate", pages: 90, description: "CRUD, aggregation pipeline, indexing, schema design", pdfUrl: "https://www.mongodb.com/docs/manual/", topics: ["CRUD", "Aggregation", "Indexing", "Schema"] },
    { id: "n11", title: "Python for ML — Scikit-Learn Guide", subject: "Python ML", domain: "AI/Data", difficulty: "Intermediate", pages: 130, description: "Regression, classification, clustering, model evaluation", pdfUrl: "https://scikit-learn.org/stable/user_guide.html", topics: ["Regression", "Classification", "Clustering", "Evaluation"] },
    { id: "n12", title: "Data Science with R", subject: "R", domain: "AI/Data", difficulty: "Intermediate", pages: 115, description: "Data manipulation, ggplot2, statistical analysis, modeling", pdfUrl: "https://r4ds.had.co.nz/", topics: ["ggplot2", "dplyr", "Statistics", "Modeling"] },
    { id: "n13", title: "Deep Learning Fundamentals", subject: "Deep Learning", domain: "AI/Data", difficulty: "Advanced", pages: 160, description: "Neural networks, CNNs, RNNs, transformers, PyTorch", pdfUrl: "https://d2l.ai/", topics: ["CNN", "RNN", "Transformers", "PyTorch"] },
    { id: "n14", title: "Android Development with Kotlin", subject: "Kotlin", domain: "App Dev", difficulty: "Intermediate", pages: 145, description: "Activities, Jetpack Compose, Room DB, Coroutines, Retrofit", pdfUrl: "https://developer.android.com/courses", topics: ["Jetpack", "Coroutines", "Room", "Retrofit"] },
    { id: "n15", title: "Flutter and Dart Complete Guide", subject: "Flutter", domain: "App Dev", difficulty: "Intermediate", pages: 135, description: "Widgets, state management, APIs, Firebase, animations", pdfUrl: "https://docs.flutter.dev/", topics: ["Widgets", "Provider", "Firebase", "Animations"] },
    { id: "n16", title: "Go (Golang) Practical Guide", subject: "Go", domain: "Modern", difficulty: "Intermediate", pages: 100, description: "Goroutines, channels, interfaces, standard library", pdfUrl: "https://go.dev/doc/", topics: ["Goroutines", "Channels", "Interfaces", "CLI"] },
    { id: "n17", title: "Rust Systems Programming", subject: "Rust", domain: "Modern", difficulty: "Advanced", pages: 175, description: "Ownership, borrowing, lifetimes, async Rust, WebAssembly", pdfUrl: "https://doc.rust-lang.org/book/", topics: ["Ownership", "Borrowing", "Async", "WASM"] },
    { id: "n18", title: "DSA Complete Revision Notes", subject: "DSA", domain: "Core", difficulty: "Intermediate", pages: 200, description: "Arrays, trees, graphs, DP, sorting, searching — interview ready", pdfUrl: "https://www.geeksforgeeks.org/data-structures/", topics: ["Arrays", "Trees", "Graphs", "DP", "Sorting"] },
];

const DOMAINS = ["All", "Core", "Web", "Database", "AI/Data", "App Dev", "Modern"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

const DIFF_COLORS = {
    Beginner: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const DOMAIN_COLORS = {
    Core: "bg-slate-100 text-slate-700",
    Web: "bg-blue-100 text-blue-700",
    Database: "bg-cyan-100 text-cyan-700",
    "AI/Data": "bg-violet-100 text-violet-700",
    "App Dev": "bg-emerald-100 text-emerald-700",
    Modern: "bg-orange-100 text-orange-700",
    Community: "bg-pink-100 text-pink-700",
};

function QuizComponent({ questions }) {
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const score = submitted ? questions.filter((q, i) => answers[i] === q.answer).length : 0;

    return (
        <div className="space-y-3">
            {questions.map((q, i) => (
                <div key={i} className="bg-secondary/50 rounded-xl p-3 space-y-2">
                    <p className="text-xs font-semibold">{i + 1}. {q.q}</p>
                    <div className="grid grid-cols-2 gap-1.5">
                        {q.options.map((opt, j) => {
                            const letter = ["A", "B", "C", "D"][j];
                            const isSelected = answers[i] === letter;
                            const isCorrect = submitted && letter === q.answer;
                            const isWrong = submitted && isSelected && letter !== q.answer;
                            return (
                                <button key={j} disabled={submitted} onClick={() => setAnswers({ ...answers, [i]: letter })}
                                    className={`text-[11px] px-2 py-1.5 rounded-lg text-left transition-all border font-medium ${isCorrect ? "bg-emerald-100 border-emerald-400 text-emerald-700" :
                                            isWrong ? "bg-red-100 border-red-400 text-red-700" :
                                                isSelected ? "bg-primary/10 border-primary text-primary" :
                                                    "bg-card border-border text-muted-foreground hover:border-primary/40"
                                        }`}>
                                    {letter}. {opt}
                                </button>
                            );
                        })}
                    </div>
                    {submitted && <p className="text-[10px] text-muted-foreground italic">{q.explanation}</p>}
                </div>
            ))}
            {!submitted ? (
                <Button onClick={() => setSubmitted(true)} size="sm" className="w-full rounded-xl h-8 text-xs">Submit Quiz</Button>
            ) : (
                <div className="text-center py-2">
                    <p className="font-heading font-bold text-lg text-primary">{score}/{questions.length}</p>
                    <p className="text-xs text-muted-foreground">{score >= 4 ? "Excellent! 🎉" : score >= 2 ? "Good effort! 💪" : "Keep studying! 📚"}</p>
                </div>
            )}
        </div>
    );
}

function AIPanel({ note, onClose }) {
    const [mode, setMode] = useState("explain");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [quiz, setQuiz] = useState(null);

    const run = async () => {
        setLoading(true);
        setResult("");
        setQuiz(null);
        if (mode === "quiz") {
            const res = await api.integrations.Core.InvokeLLM({
                prompt: `Generate 5 multiple-choice quiz questions on "${note.title}" for a student studying ${note.subject}.
Topics: ${(note.topics || []).join(", ")}. Difficulty: ${note.difficulty}.
Return JSON only.`,
                response_json_schema: {
                    type: "object",
                    properties: {
                        questions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    q: { type: "string" },
                                    options: { type: "array", items: { type: "string" } },
                                    answer: { type: "string" },
                                    explanation: { type: "string" },
                                },
                            },
                        },
                    },
                },
            });
            setQuiz(res.questions || []);
        } else {
            const prompts = {
                explain: `Explain the key concepts from "${note.title}" (${note.subject}) in simple, friendly terms for a BTech student. Topics: ${(note.topics || []).join(", ")}. Use analogies. Under 200 words. Markdown.`,
                summarize: `Summarize "${note.title}" concisely for a BTech student. Key concepts, important points, code patterns. Topics: ${(note.topics || []).join(", ")}. Under 180 words. Markdown.`,
            };
            const res = await api.integrations.Core.InvokeLLM({ prompt: prompts[mode] });
            setResult(res);
        }
        setLoading(false);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-primary/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold text-sm">AI Assistant — {note.title}</h3>
                </div>
                <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground">
                    <X className="h-4 w-4" />
                </button>
            </div>
            <div className="flex gap-2 flex-wrap">
                {[["explain", "Explain Simply"], ["summarize", "Summarize"], ["quiz", "Generate Quiz"]].map(([m, label]) => (
                    <button key={m} onClick={() => setMode(m)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${mode === m ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                        {label}
                    </button>
                ))}
            </div>
            <Button onClick={run} disabled={loading} size="sm" className="rounded-xl h-8 text-xs w-full">
                {loading ? <><Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />Processing...</> : "Run AI"}
            </Button>
            {result && (
                <ReactMarkdown className="text-xs prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0"
                    components={{
                        p: ({ children }) => <p className="text-xs text-muted-foreground leading-relaxed my-1">{children}</p>,
                        li: ({ children }) => <li className="text-xs text-muted-foreground list-disc">{children}</li>,
                        code: ({ children }) => <code className="bg-secondary px-1 rounded text-[10px]">{children}</code>,
                        strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                    }}>
                    {result}
                </ReactMarkdown>
            )}
            {quiz && <QuizComponent questions={quiz} />}
        </motion.div>
    );
}

export default function NotesHub() {
    const [search, setSearch] = useState("");
    const [domain, setDomain] = useState("All");
    const [difficulty, setDifficulty] = useState("All");
    const [bookmarks, setBookmarks] = useState([]);
    const [tab, setTab] = useState("library");
    const [aiNote, setAiNote] = useState(null);
    const [completed, setCompleted] = useState([]);
    const [userNotes, setUserNotes] = useState([]);
    const [showUpload, setShowUpload] = useState(false);
    const [uploadForm, setUploadForm] = useState({ title: "", subject: "", description: "", link: "" });

    useEffect(() => {
        const b = localStorage.getItem("nh_bookmarks");
        const c = localStorage.getItem("nh_completed");
        const u = localStorage.getItem("nh_user_notes");
        if (b) setBookmarks(JSON.parse(b));
        if (c) setCompleted(JSON.parse(c));
        if (u) setUserNotes(JSON.parse(u));
    }, []);

    const toggleBookmark = (id) => {
        const updated = bookmarks.includes(id) ? bookmarks.filter((b) => b !== id) : [...bookmarks, id];
        setBookmarks(updated);
        localStorage.setItem("nh_bookmarks", JSON.stringify(updated));
        toast.success(bookmarks.includes(id) ? "Removed bookmark" : "Bookmarked!");
    };

    const toggleComplete = (id) => {
        const updated = completed.includes(id) ? completed.filter((c) => c !== id) : [...completed, id];
        setCompleted(updated);
        localStorage.setItem("nh_completed", JSON.stringify(updated));
    };

    const submitNote = () => {
        if (!uploadForm.title || !uploadForm.subject) return;
        const note = { ...uploadForm, id: `u_${Date.now()}`, domain: "Community", difficulty: "Beginner", pages: "?", topics: [], isUser: true };
        const updated = [note, ...userNotes];
        setUserNotes(updated);
        localStorage.setItem("nh_user_notes", JSON.stringify(updated));
        setUploadForm({ title: "", subject: "", description: "", link: "" });
        setShowUpload(false);
        toast.success("Notes shared with community!");
    };

    const allNotes = [...NOTES_LIBRARY, ...userNotes];
    const filtered = allNotes.filter((n) => {
        const matchDomain = domain === "All" || n.domain === domain;
        const matchDiff = difficulty === "All" || n.difficulty === difficulty;
        const matchSearch = !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.subject.toLowerCase().includes(search.toLowerCase());
        const matchBookmark = tab === "saved" ? bookmarks.includes(n.id) : true;
        return matchDomain && matchDiff && matchSearch && matchBookmark;
    });

    return (
        <div className="max-w-6xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="font-heading text-2xl md:text-3xl font-bold">Notes Hub</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Curated notes for every language with AI explanations and quizzes</p>
                </div>
                <Button onClick={() => setShowUpload(true)} variant="outline" size="sm" className="rounded-xl h-9 text-xs gap-1.5">
                    <Upload className="h-3.5 w-3.5" /> Share Notes
                </Button>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Total Notes", value: allNotes.length, color: "text-primary" },
                    { label: "Completed", value: completed.length, color: "text-emerald-500" },
                    { label: "Bookmarked", value: bookmarks.length, color: "text-amber-500" },
                ].map((s) => (
                    <div key={s.label} className="bg-card border border-border rounded-2xl p-4 text-center">
                        <div className={`text-2xl font-heading font-bold ${s.color}`}>{s.value}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Upload Form */}
            <AnimatePresence>
                {showUpload && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="bg-card border border-primary/30 rounded-2xl p-5 space-y-3">
                        <h3 className="font-semibold text-sm flex items-center gap-2">
                            <Upload className="h-4 w-4 text-primary" /> Share Community Notes
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                            <Input placeholder="Notes title *" value={uploadForm.title} onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })} className="h-9 rounded-xl text-sm" />
                            <Input placeholder="Subject (e.g. Python, React)" value={uploadForm.subject} onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })} className="h-9 rounded-xl text-sm" />
                            <Input placeholder="Drive/PDF link" value={uploadForm.link} onChange={(e) => setUploadForm({ ...uploadForm, link: e.target.value })} className="h-9 rounded-xl text-sm" />
                            <Input placeholder="Brief description" value={uploadForm.description} onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })} className="h-9 rounded-xl text-sm" />
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={submitNote} size="sm" className="rounded-xl h-8 text-xs">Share</Button>
                            <Button onClick={() => setShowUpload(false)} variant="ghost" size="sm" className="rounded-xl h-8 text-xs">Cancel</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tabs */}
            <div className="flex gap-2 bg-secondary p-1 rounded-xl w-fit">
                {[["library", "All Notes"], ["saved", `Bookmarked (${bookmarks.length})`]].map(([id, label]) => (
                    <button key={id} onClick={() => setTab(id)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${tab === id ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                        {label}
                    </button>
                ))}
            </div>

            {/* Filters */}
            <div className="space-y-2">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes, subjects, topics..." className="h-9 rounded-xl pl-8 text-sm" />
                </div>
                <div className="flex gap-2 flex-wrap">
                    {DOMAINS.map((d) => (
                        <button key={d} onClick={() => setDomain(d)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${domain === d ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                            {d}
                        </button>
                    ))}
                </div>
                <div className="flex gap-2 flex-wrap">
                    {DIFFICULTIES.map((d) => (
                        <button key={d} onClick={() => setDifficulty(d)}
                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border transition-all ${difficulty === d ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>
                            {d}
                        </button>
                    ))}
                </div>
            </div>

            {/* AI Panel */}
            {aiNote && <AIPanel note={aiNote} onClose={() => setAiNote(null)} />}

            {/* Notes Grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-14 text-muted-foreground">
                    <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="text-sm font-medium">No notes found</p>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((note, i) => (
                        <motion.div key={note.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                            className={`bg-card border rounded-2xl p-5 hover:shadow-md transition-all group flex flex-col ${completed.includes(note.id) ? "border-emerald-300/50 dark:border-emerald-800/40" : "border-border hover:border-primary/30"}`}>
                            <div className="flex items-start justify-between gap-2 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <FileText className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex items-center gap-1">
                                    {note.isUser && <span className="text-[9px] font-bold bg-pink-100 text-pink-700 px-1.5 py-0.5 rounded-full">Community</span>}
                                    <button onClick={() => toggleBookmark(note.id)}
                                        className={`p-1 rounded-lg transition-colors ${bookmarks.includes(note.id) ? "text-primary" : "text-muted-foreground opacity-0 group-hover:opacity-100"}`}>
                                        {bookmarks.includes(note.id) ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                                    </button>
                                    <button onClick={() => toggleComplete(note.id)}
                                        className={`p-1 rounded-lg transition-colors ${completed.includes(note.id) ? "text-emerald-500" : "text-muted-foreground opacity-0 group-hover:opacity-100"}`}>
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-1.5 mb-2 flex-wrap">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DIFF_COLORS[note.difficulty] || ""}`}>{note.difficulty}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DOMAIN_COLORS[note.domain] || "bg-slate-100 text-slate-700"}`}>{note.domain}</span>
                            </div>

                            <h3 className="font-heading font-semibold text-sm leading-snug mb-1">{note.title}</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-2">{note.description}</p>

                            {note.topics && note.topics.length > 0 && (
                                <div className="flex gap-1 flex-wrap mt-2">
                                    {note.topics.slice(0, 4).map((t) => (
                                        <span key={t} className="text-[10px] bg-secondary px-1.5 py-0.5 rounded-full text-muted-foreground">{t}</span>
                                    ))}
                                </div>
                            )}

                            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                                <Button onClick={() => setAiNote(note)} variant="outline" size="sm" className="flex-1 rounded-xl h-7 text-[11px] gap-1">
                                    <Sparkles className="h-3 w-3" /> AI Explain
                                </Button>
                                {note.pdfUrl && (
                                    <a href={note.pdfUrl} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" size="sm" className="rounded-xl h-7 text-[11px] gap-1">
                                            <ExternalLink className="h-3 w-3" /> Open
                                        </Button>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}