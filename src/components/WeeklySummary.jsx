import { useState } from "react";
import { api } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";

export default function WeeklySummary({ user, completedCount, xpData }) {
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const generate = async () => {
        setLoading(true);
        setOpen(true);
        const res = await api.integrations.Core.InvokeLLM({
            prompt: `Generate a personalized weekly progress summary for a BTech student.

Student: ${user?.full_name?.split(" ")[0] || "Student"}
Branch: ${user?.branch || "Engineering"}
Career Goal: ${user?.career_goal || "Software Development"}
Skills Completed: ${completedCount}
Total XP: ${xpData?.total_xp || 0}
Streak: ${xpData?.streak_days || 0} days
Tasks Done: ${xpData?.tasks_completed || 0}

Write a concise weekly report (under 200 words) with:
## Weekly Highlights
- what they likely accomplished
## Areas to Improve
- 2-3 specific suggestions
## This Week's Challenge
- one specific actionable challenge

Be encouraging, data-driven, and specific. Use markdown formatting.`,
        });
        setSummary(res);
        setLoading(false);
    };

    return (
        <div className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-sm">AI Weekly Summary</h3>
                </div>
                <div className="flex items-center gap-2">
                    {summary && (
                        <button onClick={() => setOpen((o) => !o)} className="text-muted-foreground hover:text-foreground p-1">
                            {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                    )}
                    <Button onClick={generate} disabled={loading} variant="outline" size="sm" className="rounded-xl h-7 text-xs">
                        {loading ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" />Generating...</> : summary ? "Refresh" : "Generate Report ✨"}
                    </Button>
                </div>
            </div>

            <AnimatePresence>
                {open && summary && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                        className="mt-4 overflow-hidden">
                        <ReactMarkdown
                            className="text-sm prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                            components={{
                                h2: ({ children }) => <h2 className="text-sm font-semibold mt-3 mb-1 text-foreground">{children}</h2>,
                                p: ({ children }) => <p className="text-xs text-muted-foreground my-1 leading-relaxed">{children}</p>,
                                ul: ({ children }) => <ul className="ml-3 my-1 space-y-0.5">{children}</ul>,
                                li: ({ children }) => <li className="text-xs text-muted-foreground list-disc">{children}</li>,
                                strong: ({ children }) => <strong className="text-foreground font-semibold">{children}</strong>,
                            }}
                        >
                            {summary}
                        </ReactMarkdown>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}