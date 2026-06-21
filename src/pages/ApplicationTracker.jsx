import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, ExternalLink, Briefcase, TrendingUp } from "lucide-react";
import { toast } from "sonner";

const STATUSES = ["Bookmarked", "Applied", "Assessment", "Interview", "Offer", "Rejected"];

const STATUS_STYLES = {
    Bookmarked: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    Applied: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Assessment: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Interview: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    Offer: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Rejected: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
};

const EMPTY = { company: "", role: "", status: "Bookmarked", link: "", notes: "", stipend: "" };

export default function ApplicationTracker() {
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            const data = await api.entities.InternshipApplication.filter({ created_by: me.email });
            setApps(data.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
            setLoading(false);
        }
        load();
    }, []);

    const save = async () => {
        if (!form.company.trim() || !form.role.trim()) return;
        const record = await api.entities.InternshipApplication.create({
            ...form,
            applied_date: form.status === "Applied" ? new Date().toISOString().split("T")[0] : undefined,
        });
        setApps((p) => [record, ...p]);
        setForm(EMPTY);
        setShowForm(false);
        toast.success("Application added!");
    };

    const updateStatus = async (id, status) => {
        await api.entities.InternshipApplication.update(id, { status });
        setApps((p) => p.map((a) => (a.id === id ? { ...a, status } : a)));
    };

    const remove = async (id) => {
        await api.entities.InternshipApplication.delete(id);
        setApps((p) => p.filter((a) => a.id !== id));
    };

    const counts = STATUSES.reduce((acc, s) => {
        acc[s] = apps.filter((a) => a.status === s).length;
        return acc;
    }, {});

    const filtered = filter === "All" ? apps : apps.filter((a) => a.status === filter);

    if (loading) return (
        <div className="flex items-center justify-center h-[60vh]">
            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="font-heading text-2xl md:text-3xl font-bold">Application Tracker</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Track every internship & job application in one place</p>
                </div>
                <Button onClick={() => setShowForm(true)} className="rounded-xl h-9 text-xs shrink-0">
                    <Plus className="h-3.5 w-3.5 mr-1.5" /> Add Application
                </Button>
            </motion.div>

            {/* Kanban stats */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {STATUSES.map((s) => (
                    <button key={s} onClick={() => setFilter(filter === s ? "All" : s)}
                        className={`rounded-xl p-3 text-center border transition-all ${filter === s ? "border-primary/40 bg-primary/5" : "bg-card border-border hover:border-primary/20"}`}>
                        <div className="text-lg font-heading font-bold">{counts[s] || 0}</div>
                        <div className="text-[10px] text-muted-foreground font-medium mt-0.5">{s}</div>
                    </button>
                ))}
            </div>

            {/* Add form */}
            <AnimatePresence>
                {showForm && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="bg-card border border-primary/30 rounded-2xl p-5 space-y-3">
                        <div className="grid sm:grid-cols-2 gap-3">
                            <Input placeholder="Company name *" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="h-10 rounded-xl" />
                            <Input placeholder="Role / Position *" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="h-10 rounded-xl" />
                            <Input placeholder="Stipend (e.g. ₹15k/mo)" value={form.stipend} onChange={(e) => setForm({ ...form, stipend: e.target.value })} className="h-10 rounded-xl" />
                            <Input placeholder="Job link (optional)" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} className="h-10 rounded-xl" />
                        </div>
                        <Input placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="h-10 rounded-xl" />
                        <div className="flex gap-2 flex-wrap">
                            {STATUSES.map((s) => (
                                <button key={s} onClick={() => setForm({ ...form, status: s })}
                                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${form.status === s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                                    {s}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={save} size="sm" className="rounded-xl h-8 text-xs">Save</Button>
                            <Button onClick={() => setShowForm(false)} variant="ghost" size="sm" className="rounded-xl h-8 text-xs">Cancel</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* List */}
            <div className="space-y-3">
                <AnimatePresence>
                    {filtered.map((app, i) => (
                        <motion.div key={app.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.03 }}
                            className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4 group hover:border-primary/30 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                <Briefcase className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-heading font-semibold text-sm">{app.company}</span>
                                    <span className="text-xs text-muted-foreground">·</span>
                                    <span className="text-xs text-muted-foreground">{app.role}</span>
                                    {app.stipend && <span className="text-xs font-semibold text-emerald-600">{app.stipend}</span>}
                                </div>
                                {app.notes && <p className="text-xs text-muted-foreground mt-0.5 truncate">{app.notes}</p>}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <select value={app.status} onChange={(e) => updateStatus(app.id, e.target.value)}
                                    className={`text-xs font-semibold px-2 py-1 rounded-full border-0 outline-none cursor-pointer ${STATUS_STYLES[app.status]}`}>
                                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                                </select>
                                {app.link && (
                                    <a href={app.link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                        <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                )}
                                <button onClick={() => remove(app.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive">
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filtered.length === 0 && !showForm && (
                <div className="text-center py-14 text-muted-foreground">
                    <TrendingUp className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="font-medium text-sm">{filter === "All" ? "No applications yet" : `No ${filter} applications`}</p>
                    <p className="text-xs mt-1">Start tracking your internship journey!</p>
                </div>
            )}
        </div>
    );
}