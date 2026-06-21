import { useState, useEffect, useRef } from "react";
import { api } from "@/api/apiClient";
import { motion } from "framer-motion";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReactMarkdown from "react-markdown";

const YEAR_PROMPTS = {
    "1": [
        "What should I learn in 1st year?",
        "Best mini project ideas for beginners",
        "How to start competitive programming?",
    ],
    "2": [
        "How to master DSA in 6 months?",
        "Best projects for 2nd year Web Dev",
        "How to get my first internship?",
    ],
    "3": [
        "How to crack off-campus internships?",
        "Give me a weekly placement study plan",
        "What system design topics should I know?",
        "How to contribute to open source?",
    ],
    "4": [
        "How to prepare for final placements in 30 days?",
        "Give me mock HR interview questions",
        "What should my final year project be?",
        "System design interview prep roadmap",
    ],
};

const DEFAULT_PROMPTS = [
    "What should I learn next?",
    "Give me project ideas",
    "How to get internships?",
    "Best DSA resources for placements?",
];

function MessageBubble({ msg }) {
    const isUser = msg.role === "user";
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
        >
            {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-4 w-4 text-primary" />
                </div>
            )}
            <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${isUser
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-card border border-border rounded-bl-sm"
                    }`}
            >
                {isUser ? (
                    <p>{msg.content}</p>
                ) : (
                    <ReactMarkdown
                        className="prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                        components={{
                            p: ({ children }) => <p className="my-1 leading-relaxed">{children}</p>,
                            ul: ({ children }) => <ul className="my-1 ml-4 list-disc space-y-0.5">{children}</ul>,
                            ol: ({ children }) => <ol className="my-1 ml-4 list-decimal space-y-0.5">{children}</ol>,
                            li: ({ children }) => <li className="my-0">{children}</li>,
                            strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                            h3: ({ children }) => <h3 className="font-semibold mt-2 mb-0.5">{children}</h3>,
                            code: ({ children }) => (
                                <code className="px-1 py-0.5 rounded bg-muted text-xs">{children}</code>
                            ),
                        }}
                    >
                        {msg.content}
                    </ReactMarkdown>
                )}
            </div>
            {isUser && (
                <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-4 w-4 text-primary-foreground" />
                </div>
            )}
        </motion.div>
    );
}

export default function AIChatbot() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content:
                "Hi! I'm your **Path2Tech AI Mentor** 🎓\n\nI give **year-specific, actionable guidance** tailored to your branch and career goal. I can help you with:\n\n- 📚 **Skills to learn** (week-by-week plans)\n- 🛠️ **Projects to build** (specific ideas with tech stack)\n- 💼 **Internship & placement prep** (3rd & 4th year focus)\n- 🎯 **Interview tips & mock questions**\n\nWhat would you like to work on today?",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [userCtx, setUserCtx] = useState({
        branch: "", career_goal: "", year: "", completedCount: 0,
    });
    const bottomRef = useRef(null);

    useEffect(() => {
        async function loadUser() {
            const me = await api.auth.me();
            const skills = await api.entities.SkillProgress.filter({ created_by: me.email });
            const completedCount = skills.filter((s) => s.completed).length;
            setUserCtx({
                branch: me.branch || "",
                career_goal: me.career_goal || "",
                year: me.current_year || "",
                completedCount,
            });
        }
        loadUser();
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const sendMessage = async (text) => {
        const userMsg = text || input.trim();
        if (!userMsg || loading) return;
        setInput("");

        const newMessages = [...messages, { role: "user", content: userMsg }];
        setMessages(newMessages);
        setLoading(true);

        const profileLines = [
            userCtx.branch && `Branch: ${userCtx.branch}`,
            userCtx.career_goal && `Career Goal: ${userCtx.career_goal}`,
            userCtx.year && `Current Year: ${userCtx.year}`,
            userCtx.completedCount && `Skills completed: ${userCtx.completedCount}`,
        ].filter(Boolean).join(" | ");

        const historyText = newMessages
            .slice(-10)
            .map((m) => `${m.role === "user" ? "Student" : "Mentor"}: ${m.content}`)
            .join("\n");

        const yearGuidance = {
            "3": "This is a 3rd year student — focus on: off-campus internships, advanced DSA (graphs, DP, segment trees), system design basics (HLD/LLD), open source contributions, building real-world full-stack or AI projects, strengthening resume & LinkedIn.",
            "4": "This is a 4th year student — focus on: final placements (aptitude, coding rounds, HR), system design interviews, final year project (industry-level), mock interviews, job applications strategy, salary negotiation, building strong GitHub/portfolio.",
        };

        const extraCtx = yearGuidance[userCtx.year?.charAt(0)] || "";

        const reply = await api.integrations.Core.InvokeLLM({
            prompt: `You are "Path2Tech Mentor", an expert career guide for BTech students in India. You give SPECIFIC, ACTIONABLE advice — not generic tips.

Student Profile: ${profileLines || "Not yet provided"}
${extraCtx ? `\nYear Context: ${extraCtx}` : ""}

Response Rules:
- Be like a senior mentor/friend — direct, encouraging, practical
- Always give SPECIFIC actionable steps (not "learn DSA" but "solve 2 LeetCode medium problems daily on arrays + linked lists for 3 weeks")
- For project ideas: give specific titles + tech stack (e.g., "Build a Resume Analyzer using React + Python FastAPI + OpenAI API")
- For weekly/daily plans: give structured day-by-day or week-by-week breakdowns
- For interview prep: give actual example questions with brief answer tips
- For 3rd year: prioritize off-campus internship strategy, competitive coding, system design intro, real-world projects
- For 4th year: prioritize placement prep timeline, mock interviews, final project, job application strategy
- Use markdown formatting: **bold** for emphasis, bullet lists, numbered steps, ### for section headers
- Keep focused (under 350 words unless a full plan is explicitly requested)

Conversation:
${historyText}

Respond as Path2Tech Mentor:`,
        });

        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        setLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const quickPrompts = YEAR_PROMPTS[userCtx.year?.charAt(0)] || DEFAULT_PROMPTS;

    return (
        <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)]">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-4"
            >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <h1 className="font-heading text-xl font-bold">AI Mentor</h1>
                    <p className="text-xs text-muted-foreground">
                        {userCtx.career_goal
                            ? `Personalized for ${userCtx.career_goal}${userCtx.year ? ` · ${userCtx.year}` : ""}`
                            : "Context-aware guidance for your BTech journey"}
                    </p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Online</span>
                </div>
            </motion.div>

            {/* Chat area */}
            <div className="flex-1 bg-card border border-border rounded-2xl flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {messages.map((msg, i) => (
                        <MessageBubble key={i} msg={msg} />
                    ))}
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex gap-3 justify-start"
                        >
                            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                <Bot className="h-4 w-4 text-primary" />
                            </div>
                            <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">Thinking...</span>
                            </div>
                        </motion.div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* Quick prompts */}
                <div className="px-4 py-2 border-t border-border">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                        {userCtx.year ? `Suggested for ${userCtx.year}` : "Quick questions"}
                    </p>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {quickPrompts.map((p) => (
                            <button
                                key={p}
                                onClick={() => sendMessage(p)}
                                disabled={loading}
                                className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-border bg-secondary hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all disabled:opacity-50 whitespace-nowrap"
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-border">
                    <div className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask me anything about your BTech journey..."
                            disabled={loading}
                            className="flex-1 h-11 rounded-xl"
                        />
                        <Button
                            onClick={() => sendMessage()}
                            disabled={loading || !input.trim()}
                            size="icon"
                            className="h-11 w-11 rounded-xl shrink-0"
                        >
                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}