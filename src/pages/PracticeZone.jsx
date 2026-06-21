import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Code2, ChevronLeft, Lightbulb, Trophy, Zap, Sparkles,
    Eye, EyeOff, RotateCcw, BookOpen, Timer, Lock
} from "lucide-react";
import { PROBLEMS, TOPICS, DIFFICULTIES, LANGUAGES } from "@/lib/codingProblems";
import CodeEditor from "@/components/CodeEditor";
import CodeRunner from "@/components/CodeRunner";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";

const DIFF_COLORS = {
    Beginner: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

function ProblemList({ onSelect }) {
    const [search, setSearch] = useState("");
    const [diffFilter, setDiffFilter] = useState("All");
    const [topicFilter, setTopicFilter] = useState("All");

    const filtered = PROBLEMS.filter((p) => {
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.topic.toLowerCase().includes(search.toLowerCase());
        const matchDiff = diffFilter === "All" || p.difficulty === diffFilter;
        const matchTopic = topicFilter === "All" || p.topic === topicFilter;
        return matchSearch && matchDiff && matchTopic;
    });

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
                <Input placeholder="Search problems..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-9 rounded-xl text-sm flex-1" />
            </div>
            <div className="flex gap-2 flex-wrap">
                {["All", ...DIFFICULTIES].map((d) => (
                    <button key={d} onClick={() => setDiffFilter(d)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${diffFilter === d ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/70"}`}>
                        {d}
                    </button>
                ))}
            </div>
            <div className="flex gap-2 flex-wrap">
                {["All", ...TOPICS].map((t) => (
                    <button key={t} onClick={() => setTopicFilter(t)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border transition-all ${topicFilter === t ? "border-primary text-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}>
                        {t}
                    </button>
                ))}
            </div>

            <div className="space-y-2">
                {filtered.map((p, i) => (
                    <motion.button key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                        onClick={() => onSelect(p)}
                        className="w-full bg-card border border-border rounded-2xl p-4 text-left hover:border-primary/40 hover:shadow-sm transition-all group flex items-center gap-4">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <Code2 className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-semibold text-sm">{p.title}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DIFF_COLORS[p.difficulty]}`}>{p.difficulty}</span>
                                <span className="text-[10px] text-muted-foreground border border-border px-2 py-0.5 rounded-full">{p.topic}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">{p.description.substring(0, 80)}...</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                            <Zap className="h-3 w-3 text-amber-400" />{p.timeComplexity}
                        </div>
                    </motion.button>
                ))}
            </div>
            {filtered.length === 0 && (
                <div className="text-center py-10 text-muted-foreground">
                    <Code2 className="h-8 w-8 mx-auto mb-2 opacity-20" />
                    <p className="text-sm">No problems match your filters</p>
                </div>
            )}
        </div>
    );
}

function ProblemSolver({ problem, onBack }) {
    const [code, setCode] = useState(problem.starterCode);
    const [aiAnalysis, setAiAnalysis] = useState("");
    const [showHint, setShowHint] = useState(false);
    const [hintIndex, setHintIndex] = useState(0);
    const [showSolution, setShowSolution] = useState(false);
    const [interviewMode, setInterviewMode] = useState(false);
    const [timeLeft, setTimeLeft] = useState(20 * 60);
    const [timerActive, setTimerActive] = useState(false);
    const timerRef = useRef(null);
    const iframeRef = useRef(null);

    useEffect(() => {
        if (timerActive && timeLeft > 0) {
            timerRef.current = setInterval(() => setTimeLeft((t) => t - 1), 1000);
        } else if (timeLeft === 0) {
            toast.error("Time's up! Interview mode ended.");
            setTimerActive(false);
        }
        return () => clearInterval(timerRef.current);
    }, [timerActive, timeLeft]);

    useEffect(() => {
        if (problem.language === "html" && iframeRef.current) {
            iframeRef.current.srcdoc = code;
        }
    }, [code, problem.language]);

    const startInterview = () => {
        setInterviewMode(true);
        setShowSolution(false);
        setShowHint(false);
        setTimeLeft(20 * 60);
        setTimerActive(true);
        toast.success("Interview mode started! 20 minutes. No hints or solution.", { duration: 4000 });
    };

    const fmt = (s) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3 flex-wrap">
                <button onClick={onBack} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
                    <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-heading font-bold text-lg">{problem.title}</h2>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DIFF_COLORS[problem.difficulty]}`}>{problem.difficulty}</span>
                        <span className="text-[10px] border border-border text-muted-foreground px-2 py-0.5 rounded-full">{problem.topic}</span>
                    </div>
                </div>
                {interviewMode ? (
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-bold ${timeLeft < 300 ? "bg-red-100 text-red-700" : "bg-primary/10 text-primary"}`}>
                        <Timer className="h-4 w-4" /> {fmt(timeLeft)}
                    </div>
                ) : (
                    <Button onClick={startInterview} variant="outline" size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                        <Lock className="h-3.5 w-3.5" /> Interview Mode
                    </Button>
                )}
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
                {/* Left: Problem */}
                <div className="space-y-3">
                    <div className="bg-card border border-border rounded-2xl p-4">
                        <h3 className="font-semibold text-sm mb-2">Problem Statement</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{problem.description}</p>
                        {problem.examples?.length > 0 && (
                            <div className="mt-3 space-y-2">
                                <p className="text-xs font-semibold">Examples:</p>
                                {problem.examples.map((ex, i) => (
                                    <div key={i} className="bg-secondary/50 rounded-xl p-3 text-xs font-mono">
                                        <p><span className="text-muted-foreground">Input:</span> {ex.input}</p>
                                        <p><span className="text-muted-foreground">Output:</span> {ex.output}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="mt-3 flex items-center gap-1.5 text-xs">
                            <Zap className="h-3 w-3 text-amber-400" />
                            <span className="text-muted-foreground">Complexity: <span className="font-semibold text-foreground">{problem.timeComplexity}</span></span>
                        </div>
                    </div>

                    {/* Hints */}
                    {!interviewMode && (
                        <div className="bg-card border border-border rounded-2xl p-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-sm flex items-center gap-2"><Lightbulb className="h-4 w-4 text-amber-400" /> Hints</h3>
                                <Button onClick={() => { setShowHint(true); setHintIndex((i) => Math.min(i + 1, problem.hints.length - 1)); }}
                                    variant="outline" size="sm" className="rounded-xl h-7 text-xs">
                                    {showHint ? `Hint ${Math.min(hintIndex + 1, problem.hints.length)}/${problem.hints.length}` : "Show Hint"}
                                </Button>
                            </div>
                            {showHint && (
                                <div className="mt-2 space-y-1">
                                    {problem.hints.slice(0, hintIndex + 1).map((h, i) => (
                                        <p key={i} className="text-xs text-muted-foreground bg-amber-50 dark:bg-amber-900/10 px-3 py-2 rounded-lg">💡 {h}</p>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Solution */}
                    {!interviewMode && (
                        <div className="bg-card border border-border rounded-2xl p-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-sm flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> Solution Approach</h3>
                                <button onClick={() => setShowSolution((s) => !s)} className="text-muted-foreground hover:text-foreground p-1">
                                    {showSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {showSolution && <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{problem.solution}</p>}
                        </div>
                    )}
                </div>

                {/* Right: Editor */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{problem.language.toUpperCase()} Editor</span>
                        <button onClick={() => setCode(problem.starterCode)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                            <RotateCcw className="h-3 w-3" /> Reset
                        </button>
                    </div>
                    <CodeEditor value={code} onChange={setCode} language={problem.language} height="280px" />

                    {/* HTML Live Preview */}
                    {problem.language === "html" && (
                        <div className="rounded-xl border border-border overflow-hidden">
                            <div className="bg-secondary px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-400" /><div className="w-2 h-2 rounded-full bg-amber-400" /><div className="w-2 h-2 rounded-full bg-emerald-400" /></div>
                                Live Preview
                            </div>
                            <iframe ref={iframeRef} className="w-full h-48 bg-white" title="preview" sandbox="allow-scripts" />
                        </div>
                    )}

                    <CodeRunner code={code} language={problem.language} onAIAnalysis={setAiAnalysis} />

                    {/* AI Analysis */}
                    {aiAnalysis && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                            className="bg-card border border-primary/20 rounded-2xl p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles className="h-4 w-4 text-primary" />
                                <h3 className="font-semibold text-sm">AI Code Analysis</h3>
                            </div>
                            <ReactMarkdown
                                className="text-xs prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0"
                                components={{
                                    h2: ({ children }) => <h2 className="text-xs font-bold mt-2 mb-1 text-foreground">{children}</h2>,
                                    p: ({ children }) => <p className="text-xs text-muted-foreground leading-relaxed my-1">{children}</p>,
                                    ul: ({ children }) => <ul className="ml-3 my-1 space-y-0.5">{children}</ul>,
                                    li: ({ children }) => <li className="text-xs text-muted-foreground list-disc">{children}</li>,
                                    code: ({ children }) => <code className="bg-secondary px-1 py-0.5 rounded text-[10px]">{children}</code>,
                                    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                                }}
                            >
                                {aiAnalysis}
                            </ReactMarkdown>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

function FreeCodeEditor() {
    const [code, setCode] = useState("// Start coding...\nconsole.log('Hello, World!');");
    const [language, setLanguage] = useState("javascript");
    const [aiAnalysis, setAiAnalysis] = useState("");
    const iframeRef = useRef(null);

    useEffect(() => {
        if (language === "html" && iframeRef.current) iframeRef.current.srcdoc = code;
    }, [code, language]);

    const STARTERS = {
        javascript: "// JavaScript\nconsole.log('Hello, World!');",
        python: "# Python\nprint('Hello, World!')",
        html: "<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>",
        sql: "-- SQL\nSELECT * FROM users WHERE age > 18;",
        c: '#include <stdio.h>\nint main() {\n  printf("Hello, World!\\n");\n  return 0;\n}',
        cpp: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello, World!" << endl;\n  return 0;\n}',
    };

    return (
        <div className="space-y-3">
            <div className="flex gap-2 flex-wrap">
                {LANGUAGES.map((l) => (
                    <button key={l} onClick={() => { setLanguage(l); setCode(STARTERS[l] || ""); setAiAnalysis(""); }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${language === l ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:border-primary/40"}`}>
                        {l.toUpperCase()}
                    </button>
                ))}
            </div>
            <CodeEditor value={code} onChange={setCode} language={language} height="360px" />
            {language === "html" && (
                <div className="rounded-xl border border-border overflow-hidden">
                    <div className="bg-secondary px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-400" /><div className="w-2 h-2 rounded-full bg-amber-400" /><div className="w-2 h-2 rounded-full bg-emerald-400" /></div>
                        Live Preview
                    </div>
                    <iframe ref={iframeRef} className="w-full h-56 bg-white" title="preview" sandbox="allow-scripts" />
                </div>
            )}
            <CodeRunner code={code} language={language} onAIAnalysis={setAiAnalysis} />
            {aiAnalysis && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="bg-card border border-primary/20 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <h3 className="font-semibold text-sm">AI Analysis</h3>
                    </div>
                    <ReactMarkdown className="text-xs prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0"
                        components={{
                            p: ({ children }) => <p className="text-xs text-muted-foreground leading-relaxed my-1">{children}</p>,
                            li: ({ children }) => <li className="text-xs text-muted-foreground list-disc">{children}</li>,
                            strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                            code: ({ children }) => <code className="bg-secondary px-1 py-0.5 rounded text-[10px]">{children}</code>,
                        }}>
                        {aiAnalysis}
                    </ReactMarkdown>
                </motion.div>
            )}
        </div>
    );
}

export default function PracticeZone() {
    const [tab, setTab] = useState("problems");
    const [selectedProblem, setSelectedProblem] = useState(null);

    const TABS = [
        { id: "problems", label: "Problem Set", icon: Trophy },
        { id: "editor", label: "Free Editor", icon: Code2 },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Practice Zone 💻</h1>
                <p className="text-muted-foreground mt-1 text-sm">Code, practice, and get AI feedback — all in one place</p>
            </motion.div>

            {!selectedProblem && (
                <div className="flex gap-2 bg-secondary p-1 rounded-xl w-fit">
                    {TABS.map((t) => {
                        const Icon = t.icon;
                        return (
                            <button key={t.id} onClick={() => setTab(t.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t.id ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                                <Icon className="h-4 w-4" /> {t.label}
                            </button>
                        );
                    })}
                </div>
            )}

            <AnimatePresence mode="wait">
                {tab === "problems" && !selectedProblem && (
                    <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ProblemList onSelect={setSelectedProblem} />
                    </motion.div>
                )}
                {tab === "problems" && selectedProblem && (
                    <motion.div key="solver" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ProblemSolver problem={selectedProblem} onBack={() => setSelectedProblem(null)} />
                    </motion.div>
                )}
                {tab === "editor" && (
                    <motion.div key="editor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <FreeCodeEditor />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}