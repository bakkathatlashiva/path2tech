import { useState, useEffect, useRef } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import {
    Send, RotateCcw, ChevronRight, Loader2, Trophy,
    Video, VideoOff, Mic, MicOff, Volume2, Bot, HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import aiAvatar from "./ai_interviewer_avatar.png";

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

    // Camera & Voice State
    const videoRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [cameraEnabled, setCameraEnabled] = useState(true);
    const [isListening, setIsListening] = useState(false);
    const [aiSpeaking, setAiSpeaking] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => {
        async function load() {
            try {
                const me = await api.auth.me();
                setUserCtx({
                    branch: me.branch || "CSE",
                    career_goal: me.career_goal || "Web Development",
                    year: me.current_year || ""
                });
            } catch (e) {
                console.error("Failed to load user info:", e);
            }
        }
        load();
    }, []);

    // Speech Recognition Initialization
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const rec = new SpeechRecognition();
            rec.continuous = true;
            rec.interimResults = true;
            rec.lang = "en-US";

            rec.onresult = (event) => {
                let transcript = "";
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    transcript += event.results[i][0].transcript;
                }
                if (transcript.trim()) {
                    setCurrentAnswer(transcript);
                }
            };

            rec.onerror = (err) => {
                console.error("Speech recognition error:", err);
                setIsListening(false);
            };

            rec.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = rec;
        }

        return () => {
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    // Camera Stream Management
    useEffect(() => {
        let activeStream = null;
        if (stage === "interview" && cameraEnabled) {
            navigator.mediaDevices.getUserMedia({ video: true, audio: false })
                .then(s => {
                    activeStream = s;
                    setStream(s);
                })
                .catch(err => {
                    console.error("Camera access error:", err);
                    toast.error("Could not access camera. Please check your browser permissions.");
                    setCameraEnabled(false);
                });
        }

        return () => {
            if (activeStream) {
                activeStream.getTracks().forEach(t => t.stop());
            }
            setStream(null);
        };
    }, [stage, cameraEnabled]);

    // Bind stream to video element once it is rendered and ref is populated
    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    // AI Speech Synthesis
    const speakQuestion = (text) => {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.95;
            utterance.onstart = () => setAiSpeaking(true);
            utterance.onend = () => setAiSpeaking(false);
            utterance.onerror = () => setAiSpeaking(false);
            window.speechSynthesis.speak(utterance);
        }
    };

    // Auto-read question when it changes
    useEffect(() => {
        if (stage === "interview" && questions.length > 0 && !fetchingQ) {
            // Short delay to let animations settle
            const t = setTimeout(() => {
                speakQuestion(questions[currentQ]);
            }, 500);
            return () => clearTimeout(t);
        }
    }, [stage, currentQ, questions, fetchingQ]);

    const toggleCamera = () => {
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            setStream(null);
            setCameraEnabled(false);
        } else {
            setCameraEnabled(true);
        }
    };

    const toggleListening = () => {
        if (!recognitionRef.current) {
            toast.error("Speech Recognition is not supported in this browser. Please use Chrome or Safari.");
            return;
        }
        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            try {
                recognitionRef.current.start();
                setIsListening(true);
                toast.success("Listening... Speak your answer now!");
            } catch (e) {
                console.error(e);
            }
        }
    };

    const startInterview = async (type) => {
        setInterviewType(type);
        setFetchingQ(true);
        setStage("interview");

        try {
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
        } catch (err) {
            console.error(err);
            toast.error("Failed to generate questions. Loaded default ones.");
            const qs = [
                "Tell me about yourself and your tech stack.",
                "Why do you want to pursue a career in technology?",
                "What is your favorite programming language and why?",
                "Explain the concept of OOPs or functional programming.",
                "Describe a project you built recently."
            ];
            setQuestions(qs);
            setAnswers(new Array(qs.length).fill(""));
            setFeedback(new Array(qs.length).fill(null));
            setCurrentQ(0);
            setCurrentAnswer("");
        } finally {
            setFetchingQ(false);
        }
    };

    const submitAnswer = async () => {
        if (!currentAnswer.trim() || loading) return;
        setLoading(true);

        if (isListening && recognitionRef.current) {
            recognitionRef.current.stop();
            setIsListening(false);
        }

        const newAnswers = [...answers];
        newAnswers[currentQ] = currentAnswer;
        setAnswers(newAnswers);

        try {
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
        } catch (e) {
            console.error(e);
            toast.error("Failed to evaluate answer.");
        } finally {
            setLoading(false);
        }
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
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            setStream(null);
        }
        setStage("results");
        const answered = answers.filter(Boolean).length;
        setSessionScore(Math.round((answered / questions.length) * 105 / 1.05));
    };

    const reset = () => {
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            setStream(null);
        }
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        setStage("select");
        setInterviewType(null);
        setQuestions([]);
        setAnswers([]);
        setFeedback([]);
        setCurrentAnswer("");
        setSessionScore(null);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Interactive Mock Interview</h1>
                <p className="text-muted-foreground mt-1 text-sm">Simulate a real video-call technical or HR interview with voice-to-text answers and audio guidance.</p>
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
                                Start Video & Voice Interview <ChevronRight className="h-3 w-3" />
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
                        <div className="grid lg:grid-cols-12 gap-6 items-start">
                            
                            {/* Left Side: Both Video Feeds (AI & User) side-by-side */}
                            <div className="lg:col-span-7 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    
                                    {/* Remote Participant: AI Recruiter */}
                                    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-lg relative aspect-video flex items-center justify-center bg-slate-950">
                                        <img
                                            src={aiAvatar}
                                            alt="AI Recruiter"
                                            className={`w-full h-full object-cover rounded-3xl transition-all duration-500 ${aiSpeaking ? "scale-105 brightness-110" : "brightness-90"}`}
                                        />
                                        
                                        {/* Overlay live indicator */}
                                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-white text-[10px] font-bold">
                                            <div className={`w-2 h-2 rounded-full ${aiSpeaking ? "bg-red-500 animate-pulse" : "bg-slate-400"}`} />
                                            {aiSpeaking ? "AI RECRUITER (SPEAKING)" : "AI RECRUITER (ONLINE)"}
                                        </div>

                                        {/* Pulses / speaking wave */}
                                        {aiSpeaking && (
                                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-end gap-1 bg-black/60 px-4 py-2.5 rounded-full border border-primary/20">
                                                <span className="w-1.5 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                                <span className="w-1.5 h-6 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                                <span className="w-1.5 h-5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                                                <span className="w-1.5 h-7 bg-primary rounded-full animate-bounce" style={{ animationDelay: "450ms" }} />
                                                <span className="w-1.5 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: "600ms" }} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Local Participant: Student Camera */}
                                    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-lg relative aspect-video flex items-center justify-center bg-slate-950">
                                        {cameraEnabled && stream ? (
                                            <video
                                                ref={videoRef}
                                                autoPlay
                                                playsInline
                                                muted
                                                className="w-full h-full object-cover rounded-3xl"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center text-center p-4 text-muted-foreground bg-slate-900/60 w-full h-full">
                                                <VideoOff className="h-8 w-8 mb-2 text-red-500 opacity-60" />
                                                <p className="text-[11px] font-semibold">Camera is Off</p>
                                            </div>
                                        )}

                                        {/* Video Badges */}
                                        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-white text-[10px] font-bold">
                                            <div className={`w-2 h-2 rounded-full ${isListening ? "bg-red-500 animate-pulse" : "bg-emerald-500"}`} />
                                            {isListening ? "TRANSCRIBING LIVE..." : "STUDENT FEED"}
                                        </div>
                                        
                                        {/* Speaking Indicator */}
                                        {isListening && (
                                            <div className="absolute bottom-3 right-3 flex gap-1 items-center bg-black/60 px-3 py-1.5 rounded-full">
                                                <span className="w-1.5 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                                <span className="w-1.5 h-4 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                                <span className="w-1.5 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Media Controls */}
                                <div className="flex items-center gap-3 justify-center bg-card border border-border p-3.5 rounded-2xl shadow-sm">
                                    <Button
                                        onClick={toggleCamera}
                                        variant={cameraEnabled ? "default" : "outline"}
                                        className={`rounded-xl h-10 px-4 text-xs font-semibold gap-1.5 transition-all ${cameraEnabled ? "bg-primary text-primary-foreground hover:bg-primary/95" : "border-slate-300 dark:border-slate-805 text-muted-foreground"}`}
                                    >
                                        {cameraEnabled ? <><Video className="h-4 w-4" /> Camera On</> : <><VideoOff className="h-4 w-4" /> Camera Off</>}
                                    </Button>

                                    <Button
                                        onClick={toggleListening}
                                        disabled={!!feedback[currentQ] || loading}
                                        variant={isListening ? "destructive" : "secondary"}
                                        className={`rounded-xl h-10 px-4 text-xs font-semibold gap-1.5 transition-all ${isListening ? "bg-red-600 text-white hover:bg-red-700 animate-pulse" : "bg-secondary text-foreground hover:bg-secondary/90"}`}
                                    >
                                        {isListening ? <><MicOff className="h-4 w-4" /> Stop Speaking</> : <><Mic className="h-4 w-4" /> Speak Answer</>}
                                    </Button>
                                </div>
                            </div>

                            {/* Right Side: AI Panel & Transcription */}
                            <div className="lg:col-span-5 space-y-4">
                                <div className="bg-card border border-border rounded-3xl p-6 shadow-md relative">
                                    
                                    {/* AI Recruiter Header */}
                                    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border/50">
                                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                                            <Bot className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">AI CONSOLE</p>
                                            <p className="text-[10px] text-primary font-semibold">
                                                {aiSpeaking ? "AI Recruiter is speaking..." : "Ready for student response"}
                                            </p>
                                        </div>
                                        
                                        <div className="ml-auto flex items-center gap-2">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => speakQuestion(questions[currentQ])}
                                                className="h-8 w-8 p-0 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground"
                                                title="Repeat Question"
                                            >
                                                <Volume2 className="h-4 w-4" />
                                            </Button>
                                            <span className="text-[10px] font-bold px-2 py-1 bg-secondary text-muted-foreground rounded-lg">Q {currentQ + 1} / {questions.length}</span>
                                        </div>
                                    </div>

                                    {/* Question Text */}
                                    <motion.div
                                        key={currentQ}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mb-5 bg-secondary/20 rounded-2xl p-4 border border-border/40"
                                    >
                                        <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wide">Question</p>
                                        <p className="text-sm font-semibold leading-relaxed text-foreground">{questions[currentQ]}</p>
                                    </motion.div>

                                    {/* Answer Transcription */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Your Answer</label>
                                        <textarea
                                            value={currentAnswer}
                                            onChange={(e) => setCurrentAnswer(e.target.value)}
                                            placeholder='Click "Speak Answer" to speak using your mic, or type your answer here.'
                                            rows={4}
                                            disabled={loading || !!feedback[currentQ]}
                                            className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60 transition-all font-sans leading-relaxed"
                                        />
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 mt-4">
                                        {!feedback[currentQ] ? (
                                            <Button
                                                onClick={submitAnswer}
                                                disabled={loading || !currentAnswer.trim()}
                                                className="rounded-xl h-9 text-xs font-semibold flex-1"
                                            >
                                                {loading ? <><Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />Getting Feedback...</> : <><Send className="h-3.5 w-3.5 mr-1.5" />Submit Answer</>}
                                            </Button>
                                        ) : (
                                            <Button
                                                onClick={nextQuestion}
                                                className="rounded-xl h-9 text-xs font-semibold flex-1"
                                            >
                                                {currentQ < questions.length - 1 ? <><ChevronRight className="h-3.5 w-3.5 mr-1.5" />Next Question</> : <><Trophy className="h-3.5 w-3.5 mr-1.5" />Finish Interview</>}
                                            </Button>
                                        )}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={reset}
                                            className="rounded-xl h-9 text-xs font-semibold text-muted-foreground hover:bg-secondary"
                                        >
                                            <RotateCcw className="h-3.5 w-3.5 mr-1.5" />Quit
                                        </Button>
                                    </div>

                                    {/* Feedback block */}
                                    {feedback[currentQ] && <FeedbackBlock feedback={feedback[currentQ]} />}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Results Stage */}
            {stage === "results" && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                    <div className="bg-card border border-border rounded-2xl p-8 text-center max-w-xl mx-auto shadow-md">
                        <Trophy className="h-12 w-12 text-amber-500 mx-auto mb-3" />
                        <h2 className="font-heading text-2xl font-bold">Interview Complete!</h2>
                        <p className="text-muted-foreground mt-1 text-sm">{interviewType?.label} Round · {questions.length} questions</p>
                        <div className="text-4xl font-heading font-bold text-primary mt-4">{sessionScore}%</div>
                        <p className="text-xs text-muted-foreground mt-1">Completion Score</p>
                    </div>

                    <div className="bg-card border border-border rounded-2xl divide-y divide-border max-w-3xl mx-auto shadow-md">
                        {questions.map((q, i) => (
                            <div key={i} className="p-5">
                                <p className="text-xs font-semibold text-muted-foreground mb-1">Question {i + 1}</p>
                                <p className="text-sm font-semibold mb-2">{q}</p>
                                {answers[i] && <p className="text-xs text-muted-foreground bg-secondary rounded-lg p-2.5 mb-2 italic">"{answers[i]}"</p>}
                                {feedback[i] && <FeedbackBlock feedback={feedback[i]} />}
                            </div>
                        ))}
                    </div>

                    <Button onClick={reset} className="w-full max-w-xl mx-auto block rounded-xl h-10 shadow">
                        <RotateCcw className="h-4 w-4 mr-2 inline" /> Start New Interview
                    </Button>
                </motion.div>
            )}
        </div>
    );
}