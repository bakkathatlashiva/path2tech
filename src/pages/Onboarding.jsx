import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BRANCHES, GOALS } from "@/lib/roadmapData";
import { GraduationCap, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const [name, setName] = useState("");
    const [branch, setBranch] = useState("");
    const [goal, setGoal] = useState("");
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    const handleFinish = async () => {
        setSaving(true);
        await api.auth.updateMe({ branch, career_goal: goal, onboarded: true });
        setSaving(false);
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto shadow-xl shadow-primary/20 mb-4">
                        <GraduationCap className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="font-heading text-3xl font-bold">Welcome to Path2Tech</h1>
                    <p className="text-muted-foreground mt-2 text-sm">Let's personalize your learning journey</p>
                </motion.div>

                {/* Progress dots */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    {[0, 1, 2].map((s) => (
                        <div
                            key={s}
                            className={`h-2 rounded-full transition-all duration-300 ${s === step ? "w-8 bg-primary" : s < step ? "w-2 bg-primary/50" : "w-2 bg-border"
                                }`}
                        />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div
                            key="step0"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-card border border-border rounded-2xl p-8"
                        >
                            <h2 className="font-heading font-semibold text-xl mb-1">What's your name?</h2>
                            <p className="text-sm text-muted-foreground mb-6">We'll use this to personalize your dashboard</p>
                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                className="h-12 text-base"
                                autoFocus
                            />
                            <Button
                                onClick={() => setStep(1)}
                                disabled={!name.trim()}
                                className="w-full mt-6 h-12 rounded-xl font-semibold"
                            >
                                Continue <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-card border border-border rounded-2xl p-8"
                        >
                            <h2 className="font-heading font-semibold text-xl mb-1">Select your branch</h2>
                            <p className="text-sm text-muted-foreground mb-6">Choose your engineering branch</p>
                            <div className="grid grid-cols-2 gap-3">
                                {BRANCHES.map((b) => (
                                    <button
                                        key={b}
                                        onClick={() => setBranch(b)}
                                        className={`p-3.5 rounded-xl text-sm font-medium border transition-all duration-200 ${branch === b
                                                ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                                                : "bg-card border-border hover:border-primary/30 hover:bg-primary/5"
                                            }`}
                                    >
                                        {b}
                                    </button>
                                ))}
                            </div>
                            <Button
                                onClick={() => setStep(2)}
                                disabled={!branch}
                                className="w-full mt-6 h-12 rounded-xl font-semibold"
                            >
                                Continue <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-card border border-border rounded-2xl p-8"
                        >
                            <h2 className="font-heading font-semibold text-xl mb-1">What's your career goal?</h2>
                            <p className="text-sm text-muted-foreground mb-6">We'll create a personalized roadmap for you</p>
                            <div className="space-y-3">
                                {GOALS.map((g) => (
                                    <button
                                        key={g}
                                        onClick={() => setGoal(g)}
                                        className={`w-full p-4 rounded-xl text-sm font-medium text-left border transition-all duration-200 flex items-center gap-3 ${goal === g
                                                ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                                                : "bg-card border-border hover:border-primary/30 hover:bg-primary/5"
                                            }`}
                                    >
                                        <Sparkles className="h-4 w-4 shrink-0" />
                                        {g}
                                    </button>
                                ))}
                            </div>
                            <Button
                                onClick={handleFinish}
                                disabled={!goal || saving}
                                className="w-full mt-6 h-12 rounded-xl font-semibold"
                            >
                                {saving ? "Setting up..." : "Start My Journey"} <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}