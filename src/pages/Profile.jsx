import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { BRANCHES, GOALS, getRecommendedDomains } from "@/lib/roadmapData";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LogOut, Save, User } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import XPBar from "@/components/XPBar";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [branch, setBranch] = useState("");
    const [goal, setGoal] = useState("");
    const [year, setYear] = useState("");
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [xpData, setXpData] = useState(null);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            setBranch(me.branch || "");
            setGoal(me.career_goal || "");
            setYear(me.current_year || "");
            const xp = await api.entities.UserXP.filter({ created_by: me.email });
            setXpData(xp[0] || null);
            setLoading(false);
        }
        load();
    }, []);

    const completionPct = () => {
        if (!user) return 0;
        let score = 0;
        if (user.full_name) score += 25;
        if (user.branch) score += 25;
        if (user.career_goal) score += 25;
        if (user.current_year) score += 25;
        return score;
    };

    const handleSave = async () => {
        setSaving(true);
        await api.auth.updateMe({ branch, career_goal: goal, current_year: year });
        toast.success("Profile updated successfully!");
        setSaving(false);
    };

    const handleLogout = () => {
        api.auth.logout();
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    const pct = completionPct();

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Profile</h1>
                <p className="text-muted-foreground mt-1 text-sm">Manage your account and preferences</p>
            </motion.div>

            {/* XP bar */}
            {xpData && <XPBar xpData={xpData} />}

            {/* User info card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
            >
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/20 shrink-0">
                        <User className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h2 className="font-heading font-bold text-lg">{user?.full_name || "Student"}</h2>
                        <p className="text-sm text-muted-foreground">{user?.email}</p>
                        <div className="mt-2">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Profile completion</span>
                                <span className="font-semibold text-primary">{pct}%</span>
                            </div>
                            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-5">
                    <div>
                        <label className="text-sm font-medium mb-2 block">Branch</label>
                        <Select value={branch} onValueChange={setBranch}>
                            <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue placeholder="Select your branch" />
                            </SelectTrigger>
                            <SelectContent>
                                {BRANCHES.map((b) => (
                                    <SelectItem key={b} value={b}>{b}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <label className="text-sm font-medium mb-2 block">Current Year</label>
                        <Select value={year} onValueChange={setYear}>
                            <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue placeholder="Select your year" />
                            </SelectTrigger>
                            <SelectContent>
                                {["1st Year", "2nd Year", "3rd Year", "4th Year"].map((y) => (
                                    <SelectItem key={y} value={y}>{y}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <label className="text-sm font-medium mb-2 block">Career Goal / Domain</label>
                        <Select value={goal} onValueChange={setGoal}>
                            <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue placeholder="Select your career goal" />
                            </SelectTrigger>
                            <SelectContent>
                                {(branch ? getRecommendedDomains(branch) : GOALS).map((g) => (
                                    <SelectItem key={g} value={g}>{g}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {branch && <p className="text-xs text-muted-foreground mt-1">Showing domains recommended for {branch}</p>}
                    </div>

                    <Button
                        onClick={handleSave}
                        disabled={saving}
                        className="w-full h-11 rounded-xl font-semibold"
                    >
                        <Save className="h-4 w-4 mr-2" />
                        {saving ? "Saving..." : "Save Changes"}
                    </Button>

                    <Link to="/my-roadmap">
                        <Button variant="outline" className="w-full h-11 rounded-xl font-semibold gap-2">
                            View My Personalized Roadmap <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Logout */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="w-full h-11 rounded-xl font-semibold text-destructive hover:text-destructive border-destructive/20 hover:bg-destructive/5"
                >
                    <LogOut className="h-4 w-4 mr-2" />
                    Log Out
                </Button>
            </motion.div>
        </div>
    );
}