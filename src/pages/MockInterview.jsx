import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion } from "framer-motion";
import { Send, RotateCcw, ChevronRight, Loader2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";

const INTERVIEW_TYPES = [
    { id: "technical", label: "Technical", description: "DSA, coding concepts, CS fundamentals", icon: "💻" },
    { id: "hr", label: "HR Round", description: "Behavioral, situational, culture fit", icon: "🤝" },
    { id: "system_design", label: "System Design", description: "Architecture, scalability, design patterns", icon: "🏗️" },
    { id: "domain", label: "Domain Specific", description: "Based on your career goal", icon: "🎯" },
];

function FeedbackBlock({ feedback }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mt-3"
        >
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">AI Feedback</p>
            <ReactMarkdown
                className="prose prose-sm dark:prose-invert max-w-none"
                components={{
                    p: ({ children }) => <p className="text-sm leading-relaxed my-1">{children}</p>,
                    ul: ({ children }) => <ul className="ml-4 list-disc space-y-0.5 my-1">{children}</ul>,
                    li: ({ children }) => <li className="text-sm">{children}</li>,
                    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                }}
            >
                {feedback}
            </ReactMarkdown>
        </motion.div>
    );
}

export default function MockInterview() {
    const [stage, setStage] = useState("select"); // select | interview | results
    const [interviewType, setInterviewType] = useState(null);
    const [userCtx, setUserCtx] = useState({});
    const [questions, setQuestions] = useState([]);
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [currentAnswer, setCurrentAnswer] = useState("");
    const [feedback, setFeedback] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fetchingQ, setFetchingQ] = useState(false);
    const [sessionScore, setSessionScore] = useState(null);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUserCtx({ branch: me.branch || "CSE", career_goal: me.career_goal || "Web Development", year: me.current_year || "" });
        }
        load();
    }, []);

    const startInterview = async (type) => {
        setInterviewType(type);
        setFetchingQ(true);
        setStage("interview");

        const result = await api.integrations.Core.InvokeLLM({
            prompt: `Generate exactly 5 ${type.label} interview questions for a BTech student.
Student: Branch ${userCtx.branch}, Goal: ${userCtx.career_goal}, Year: ${userCtx.year || "not specified"}.
${type.id === "domain" ? `Focus on ${userCtx.career_goal} specific topics.` : ""}
${type.id === "technical" ? "Mix of DSA, programming concepts, and CS fundamentals." : ""}
${type.id === "hr" ? "Behavioral and situational questions for freshers." : ""}
${type.id === "system_design" ? "Basic to intermediate system design questions suitable for a student." : ""}

Format: Return ONLY a JSON array of 5 strings (the questions). No extra text.
Example: ["Question 1?", "Question 2?", ...]`,
            response_json_schema: {
                type: "object",
                properties: { questions: { type: "array", items: { type: "string" } } },
            },
        });

        const qs = result?.questions || [
            "Tell me about yourself.",
            "What are your strengths?",
            "Describe a challenging project you worked on.",
            "Where do you see yourself in 5 years?",
            "Why should we hire you?",
        ];
        setQuestions(qs);
        setAnswers(new Array(qs.length).fill(""));
        setFeedback(new Array(qs.length).fill(null));
        setCurrentQ(0);
        setCurrentAnswer("");
        setFetchingQ(false);
    };

    const submitAnswer = async () => {
        if (!currentAnswer.trim() || loading) return;
        setLoading(true);

        const newAnswers = [...answers];
        newAnswers[currentQ] = currentAnswer;
        setAnswers(newAnswers);

        const fb = await api.integrations.Core.InvokeLLM({
            prompt: `You are a strict but encouraging interviewer for a BTech student.

Interview Type: ${interviewType?.label}
Question: "${questions[currentQ]}"
Student's Answer: "${currentAnswer}"

Provide feedback with these 3 sections:
**✅ What you did well:**
(1-2 specific positives)

**⚠️ Areas to improve:**
(1-2 specific gaps or missing points)

**💡 Ideal answer hint:**
(Brief pointer on what a strong answer would include — not the full answer)

Be concise, specific, and constructive. Max 150 words total.`,
        });

        const newFeedback = [...feedback];
        newFeedback[currentQ] = fb;
        setFeedback(newFeedback);
        setLoading(false);
    };

    const nextQuestion = () => {
        if (currentQ < questions.length - 1) {
            setCurrentQ(currentQ + 1);
            setCurrentAnswer(answers[currentQ + 1] || "");
        } else {
            finishInterview();
        }
    };

    const finishInterview = async () => {
        setStage("results");
        const answered = answers.filter(Boolean).length;
        setSessionScore(Math.round((answered / questions.length) * 100));
    };

    const reset = () => {
        setStage("select");
        setInterviewType(null);
        setQuestions([]);
        setAnswers([]);
        setFeedback([]);
        setCurrentAnswer("");
        setSessionScore(null);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Mock Interview</h1>
                <p className="text-muted-foreground mt-1 text-sm">Practice with AI-powered interviews and get instant feedback.</p>
            </motion.div>

            {/* Select Stage */}
            {stage === "select" && (
                <div className="grid sm:grid-cols-2 gap-4">
                    {INTERVIEW_TYPES.map((type, i) => (
                        <motion.button
                            key={type.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            onClick={() => startInterview(type)}
                            className="bg-card border border-border rounded-2xl p-6 text-left hover:border-primary/40 hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="text-3xl mb-3">{type.icon}</div>
                            <h3 className="font-heading font-semibold group-hover:text-primary transition-colors">{type.label}</h3>
                            <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                            <div className="flex items-center gap-1 mt-4 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                Start Interview <ChevronRight className="h-3 w-3" />
                            </div>
                        </motion.button>
                    ))}
                </div>
            )}

            {/* Interview Stage */}
            {stage === "interview" && (
                <div className="space-y-4">
                    {fetchingQ ? (
                        <div className="bg-card border border-border rounded-2xl p-10 flex flex-col items-center gap-3">
                            <Loader2 className="h-6 w-6 animate-spin text-primary" />
                            <p className="text-sm text-muted-foreground">Preparing your {interviewType?.label} questions...</p>
                        </div>
                    ) : (
                        <>
                            {/* Progress */}
                            <div className="bg-card border border-border rounded-2xl p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{interviewType?.label} Interview</span>
                                    <span className="text-xs font-semibold">Q {currentQ + 1} / {questions.length}</span>
                                </div>
                                <div className="flex gap-1.5">
                                    {questions.map((_, i) => (
                                        <div key={i} className={`flex-1 h-1.5 rounded-full transition-colors ${i < currentQ ? "bg-primary" : i === currentQ ? "bg-primary/50" : "bg-border"}`} />
                                    ))}
                                </div>
                            </div>

                            {/* Current Question */}
                            <motion.div
                                key={currentQ}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-card border border-border rounded-2xl p-6"
                            >
                                <div className="flex items-start gap-3 mb-5">
                                    <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-sm">
                                        {currentQ + 1}
                                    </div>
                                    <p className="font-semibold leading-relaxed pt-0.5">{questions[currentQ]}</p>
                                </div>

                                <textarea
                                    value={currentAnswer}
                                    onChange={(e) => setCurrentAnswer(e.target.value)}
                                    placeholder="Type your answer here... Be specific and use examples from your experience."
                                    rows={5}
                                    disabled={loading || !!feedback[currentQ]}
                                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
                                />

                                <div className="flex gap-2 mt-3">
                                    {!feedback[currentQ] ? (
                                        <Button onClick={submitAnswer} disabled={loading || !currentAnswer.trim()} className="rounded-xl h-9 text-xs">
                                            {loading ? <><Loader2 className="h-3 w-3 mr-1.5 animate-spin" />Getting Feedback...</> : <><Send className="h-3 w-3 mr-1.5" />Submit Answer</>}
                                        </Button>
                                    ) : (
                                        <Button onClick={nextQuestion} className="rounded-xl h-9 text-xs">
                                            {currentQ < questions.length - 1 ? <><ChevronRight className="h-3 w-3 mr-1.5" />Next Question</> : <><Trophy className="h-3 w-3 mr-1.5" />Finish Interview</>}
                                        </Button>
                                    )}
                                    <Button variant="ghost" size="sm" onClick={reset} className="rounded-xl h-9 text-xs text-muted-foreground">
                                        <RotateCcw className="h-3 w-3 mr-1.5" />Quit
                                    </Button>
                                </div>

                                {feedback[currentQ] && <FeedbackBlock feedback={feedback[currentQ]} />}
                            </motion.div>
                        </>
                    )}
                </div>
            )}

            {/* Results Stage */}
            {stage === "results" && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                    <div className="bg-card border border-border rounded-2xl p-8 text-center">
                        <Trophy className="h-12 w-12 text-amber-500 mx-auto mb-3" />
                        <h2 className="font-heading text-2xl font-bold">Interview Complete!</h2>
                        <p className="text-muted-foreground mt-1 text-sm">{interviewType?.label} · {questions.length} questions</p>
                        <div className="text-4xl font-heading font-bold text-primary mt-4">{sessionScore}%</div>
                        <p className="text-xs text-muted-foreground mt-1">Questions Answered</p>
                    </div>

                    <div className="bg-card border border-border rounded-2xl divide-y divide-border">
                        {questions.map((q, i) => (
                            <div key={i} className="p-5">
                                <p className="text-xs font-semibold text-muted-foreground mb-1">Q{i + 1}</p>
                                <p className="text-sm font-semibold mb-2">{q}</p>
                                {answers[i] && <p className="text-xs text-muted-foreground bg-secondary rounded-lg p-2 mb-2 italic">"{answers[i]}"</p>}
                                {feedback[i] && <FeedbackBlock feedback={feedback[i]} />}
                            </div>
                        ))}
                    </div>

                    <Button onClick={reset} className="w-full rounded-xl h-10">
                        <RotateCcw className="h-4 w-4 mr-2" /> Start New Interview
                    </Button>
                </motion.div>
            )}
        </div>
    );
}