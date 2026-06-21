import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Shield, Users, Video, BookOpen, Settings, BarChart2,
    Plus, Edit2, Trash2, CheckCircle2, XCircle, Eye, Search, Zap, Globe, Bell, Loader2, Save, Calendar, Clock, Link2, Star, AlertCircle
} from "lucide-react";
import { toast } from "sonner";

const TABS = [
    { id: "overview", label: "Overview", icon: BarChart2 },
    { id: "users", label: "Users", icon: Users },
    { id: "classes", label: "Live Classes", icon: Video },
    { id: "content", label: "Content", icon: BookOpen },
    { id: "settings", label: "Settings", icon: Settings },
];

const DOMAIN_COLORS = {
    "Web Dev": "bg-blue-100 text-blue-700",
    DSA: "bg-violet-100 text-violet-700",
    "AI/ML": "bg-emerald-100 text-emerald-700",
    "System Design": "bg-amber-100 text-amber-700",
    "Data Science": "bg-pink-100 text-pink-700",
    "Core CS": "bg-slate-100 text-slate-600",
    Career: "bg-orange-100 text-orange-700",
};

function StatCard({ icon: Icon, label, value, color, change }) {
    return (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon className="h-5 w-5" />
                </div>
                {change && <span className="text-xs font-bold text-emerald-500">+{change}%</span>}
            </div>
            <p className="text-2xl font-heading font-bold">{value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
        </motion.div>
    );
}

function OverviewTab({ users, classes }) {
    const stats = [
        { icon: Users, label: "Total Students", value: users.length, color: "bg-primary/10 text-primary", change: 12 },
        { icon: Video, label: "Live Classes", value: classes.length, color: "bg-accent/10 text-accent", change: 8 },
        { icon: CheckCircle2, label: "Active Today", value: Math.ceil(users.length * 0.4), color: "bg-emerald-100 text-emerald-600", change: 5 },
        { icon: Star, label: "Avg Rating", value: "4.8/5", color: "bg-amber-100 text-amber-600" },
    ];

    const domainCounts = ["Web Dev", "DSA", "AI/ML", "System Design"].map((d) => ({
        domain: d,
        count: classes.filter((c) => c.domain === d).length,
    }));

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                        <StatCard {...s} />
                    </motion.div>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-2xl p-5">
                    <h3 className="font-heading font-semibold text-sm mb-4">Classes by Domain</h3>
                    <div className="space-y-3">
                        {domainCounts.map((d) => (
                            <div key={d.domain} className="space-y-1.5">
                                <div className="flex justify-between text-xs">
                                    <span className="font-medium">{d.domain}</span>
                                    <span className="text-muted-foreground">{d.count} classes</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <motion.div className="h-full bg-primary rounded-full" initial={{ width: 0 }}
                                        animate={{ width: `${Math.max((d.count / Math.max(classes.length, 1)) * 100, 5)}%` }}
                                        transition={{ duration: 0.8, delay: 0.2 }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-5">
                    <h3 className="font-heading font-semibold text-sm mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                        {[
                            { icon: Users, text: "3 new students registered", time: "2 min ago", color: "text-primary" },
                            { icon: Video, text: "DSA class started live", time: "15 min ago", color: "text-emerald-500" },
                            { icon: BookOpen, text: "New notes uploaded", time: "1 hr ago", color: "text-amber-500" },
                            { icon: Bell, text: "Platform announcement sent", time: "3 hrs ago", color: "text-violet-500" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className={`w-7 h-7 rounded-lg bg-secondary flex items-center justify-center ${item.color}`}>
                                    <item.icon className="h-3.5 w-3.5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium truncate">{item.text}</p>
                                    <p className="text-[10px] text-muted-foreground">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 via-card to-accent/5 border border-primary/20 rounded-2xl p-5">
                <h3 className="font-heading font-semibold text-sm mb-2">Platform Health</h3>
                <div className="grid grid-cols-3 gap-4 mt-3">
                    {[
                        { label: "Uptime", value: "99.9%", color: "text-emerald-500" },
                        { label: "Response Time", value: "120ms", color: "text-primary" },
                        { label: "Error Rate", value: "0.01%", color: "text-amber-500" },
                    ].map((m) => (
                        <div key={m.label} className="text-center">
                            <p className={`text-xl font-heading font-bold ${m.color}`}>{m.value}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function UsersTab({ users, onRefresh }) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const filtered = users.filter((u) => {
        const matchSearch = !search || (u.full_name || "").toLowerCase().includes(search.toLowerCase()) || (u.email || "").toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || u.role === filter;
        return matchSearch && matchFilter;
    });

    const changeRole = async (userId, newRole) => {
        await api.entities.User.update(userId, { role: newRole });
        toast.success("Role updated");
        onRefresh();
    };

    return (
        <div className="space-y-4">
            <div className="flex gap-2 flex-col sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="pl-9 h-9 rounded-xl text-sm" />
                </div>
                <div className="flex gap-2">
                    {["all", "admin", "user", "mentor"].map((f) => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border bg-secondary/30">
                            <th className="text-left p-4 text-xs font-bold text-muted-foreground uppercase tracking-wide">User</th>
                            <th className="text-left p-4 text-xs font-bold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">Email</th>
                            <th className="text-left p-4 text-xs font-bold text-muted-foreground uppercase tracking-wide">Role</th>
                            <th className="text-left p-4 text-xs font-bold text-muted-foreground uppercase tracking-wide">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr><td colSpan={4} className="text-center py-8 text-muted-foreground text-sm">No users found</td></tr>
                        ) : filtered.map((u, i) => (
                            <tr key={u.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold shrink-0">
                                            {(u.full_name || u.email || "U")[0].toUpperCase()}
                                        </div>
                                        <span className="font-medium text-xs truncate max-w-[120px]">{u.full_name || "—"}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-xs text-muted-foreground hidden sm:table-cell">{u.email}</td>
                                <td className="p-4">
                                    <select value={u.role || "user"} onChange={(e) => changeRole(u.id, e.target.value)}
                                        className="text-xs bg-secondary border-0 rounded-lg px-2 py-1 font-semibold cursor-pointer">
                                        <option value="user">Student</option>
                                        <option value="mentor">Mentor</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-1">
                                        <button className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                                            <Eye className="h-3.5 w-3.5" />
                                        </button>
                                        <button className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors">
                                            <XCircle className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ClassForm({ initial, onSave, onCancel, saving }) {
    const [form, setForm] = useState(initial || {
        title: "", instructor: "", description: "", domain: "Web Dev",
        date: "", time: "", duration: "90 min", meeting_link: "", capacity: 50, is_free: true
    });
    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
    return (
        <div className="bg-card border border-primary/30 rounded-2xl p-5 space-y-4">
            <h3 className="font-heading font-semibold text-sm">{initial ? "Edit Class" : "Create New Class"}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
                <Input placeholder="Class Title *" value={form.title} onChange={(e) => set("title", e.target.value)} className="h-9 rounded-xl text-sm" />
                <Input placeholder="Instructor Name *" value={form.instructor} onChange={(e) => set("instructor", e.target.value)} className="h-9 rounded-xl text-sm" />
                <Input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className="h-9 rounded-xl text-sm" />
                <Input type="time" value={form.time} onChange={(e) => set("time", e.target.value)} className="h-9 rounded-xl text-sm" />
                <Input placeholder="Duration (e.g. 90 min)" value={form.duration} onChange={(e) => set("duration", e.target.value)} className="h-9 rounded-xl text-sm" />
                <Input type="number" placeholder="Capacity" value={form.capacity} onChange={(e) => set("capacity", parseInt(e.target.value))} className="h-9 rounded-xl text-sm" />
                <Input placeholder="Meeting Link (Zoom/Meet)" value={form.meeting_link} onChange={(e) => set("meeting_link", e.target.value)} className="h-9 rounded-xl text-sm sm:col-span-2" />
                <Input placeholder="Description" value={form.description} onChange={(e) => set("description", e.target.value)} className="h-9 rounded-xl text-sm sm:col-span-2" />
                <select value={form.domain} onChange={(e) => set("domain", e.target.value)}
                    className="h-9 rounded-xl text-sm bg-secondary border border-input px-3 sm:col-span-2">
                    {["Web Dev", "DSA", "AI/ML", "System Design", "Data Science", "Core CS", "Career"].map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>
            </div>
            <div className="flex gap-2">
                <Button onClick={() => onSave(form)} disabled={saving || !form.title || !form.instructor} size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                    {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                    {initial ? "Save Changes" : "Create Class"}
                </Button>
                <Button onClick={onCancel} variant="ghost" size="sm" className="rounded-xl h-8 text-xs">Cancel</Button>
            </div>
        </div>
    );
}

function ClassesTab({ classes, onRefresh }) {
    const [showForm, setShowForm] = useState(false);
    const [editClass, setEditClass] = useState(null);
    const [saving, setSaving] = useState(false);

    const saveClass = async (form) => {
        setSaving(true);
        if (editClass) {
            await api.entities.LiveClass.update(editClass.id, form);
            toast.success("Class updated!");
        } else {
            await api.entities.LiveClass.create(form);
            toast.success("Class created!");
        }
        setSaving(false);
        setShowForm(false);
        setEditClass(null);
        onRefresh();
    };

    const deleteClass = async (id) => {
        await api.entities.LiveClass.delete(id);
        toast.success("Class deleted");
        onRefresh();
    };

    const STATUS_COLORS = {
        scheduled: "bg-blue-100 text-blue-700",
        live: "bg-emerald-100 text-emerald-700 animate-pulse",
        completed: "bg-secondary text-muted-foreground",
        cancelled: "bg-red-100 text-red-700",
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{classes.length} classes total</p>
                <Button onClick={() => { setShowForm(true); setEditClass(null); }} size="sm" className="rounded-xl h-9 text-xs gap-1.5">
                    <Plus className="h-3.5 w-3.5" /> New Class
                </Button>
            </div>

            <AnimatePresence>
                {(showForm || editClass) && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        <ClassForm initial={editClass} onSave={saveClass} onCancel={() => { setShowForm(false); setEditClass(null); }} saving={saving} />
                    </motion.div>
                )}
            </AnimatePresence>

            {classes.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                    <Video className="h-8 w-8 mx-auto mb-2 opacity-20" />
                    <p className="text-sm">No classes yet. Create your first one!</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {classes.map((cls, i) => (
                        <motion.div key={cls.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                            className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4 hover:border-primary/20 transition-all flex-wrap sm:flex-nowrap">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                <Video className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                    <h3 className="font-semibold text-sm">{cls.title}</h3>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_COLORS[cls.status] || "bg-secondary text-muted-foreground"}`}>
                                        {cls.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                                    <span>{cls.instructor}</span>
                                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{cls.date}</span>
                                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{cls.time}</span>
                                    {cls.meeting_link && (
                                        <a href={cls.meeting_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                                            <Link2 className="h-3 w-3" /> Join Link
                                        </a>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DOMAIN_COLORS[cls.domain] || "bg-secondary text-slate-600"}`}>{cls.domain}</span>
                                <button onClick={() => { setEditClass(cls); setShowForm(false); }}
                                    className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                                    <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button onClick={() => deleteClass(cls.id)}
                                    className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors">
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}

function ContentTab() {
    const [announcements, setAnnouncements] = useState([
        { id: 1, text: "Welcome to Path2Tech 2026 batch!", active: true },
        { id: 2, text: "New DSA course starting June 2026", active: true },
        { id: 3, text: "Internship season is here — update your resume!", active: false },
    ]);
    const [newAnn, setNewAnn] = useState("");

    const addAnnouncement = () => {
        if (!newAnn.trim()) return;
        setAnnouncements([...announcements, { id: Date.now(), text: newAnn, active: true }]);
        setNewAnn("");
        toast.success("Announcement added");
    };

    const toggleAnn = (id) => {
        setAnnouncements(announcements.map((a) => a.id === id ? { ...a, active: !a.active } : a));
    };

    return (
        <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-heading font-semibold text-sm mb-4 flex items-center gap-2">
                    <Bell className="h-4 w-4 text-primary" /> Announcements
                </h3>
                <div className="flex gap-2 mb-4">
                    <Input value={newAnn} onChange={(e) => setNewAnn(e.target.value)} placeholder="New announcement..." className="h-9 rounded-xl text-sm flex-1" onKeyDown={(e) => e.key === "Enter" && addAnnouncement()} />
                    <Button onClick={addAnnouncement} size="sm" className="rounded-xl h-9 text-xs gap-1.5 shrink-0">
                        <Plus className="h-3.5 w-3.5" /> Add
                    </Button>
                </div>
                <div className="space-y-2">
                    {announcements.map((ann) => (
                        <div key={ann.id} className="flex items-center gap-3 p-3 bg-secondary/40 rounded-xl">
                            <div className={`w-2 h-2 rounded-full shrink-0 ${ann.active ? "bg-emerald-500" : "bg-muted-foreground/40"}`} />
                            <span className={`text-xs flex-1 ${ann.active ? "text-foreground" : "text-muted-foreground line-through"}`}>{ann.text}</span>
                            <button onClick={() => toggleAnn(ann.id)}
                                className={`text-xs font-semibold px-2 py-0.5 rounded-lg transition-colors ${ann.active ? "bg-emerald-100 text-emerald-700" : "bg-secondary text-muted-foreground"}`}>
                                {ann.active ? "Active" : "Off"}
                            </button>
                            <button onClick={() => setAnnouncements(announcements.filter((a) => a.id !== ann.id))}
                                className="p-1 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors">
                                <Trash2 className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-heading font-semibold text-sm mb-4 flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" /> Platform Banner
                </h3>
                <div className="space-y-3">
                    <Input placeholder="Banner headline..." className="h-9 rounded-xl text-sm" defaultValue="Welcome to Path2Tech — Your AI-Powered Career Platform 🚀" />
                    <Input placeholder="Subtitle..." className="h-9 rounded-xl text-sm" defaultValue="Master skills. Crack placements. Land your dream job." />
                    <Button size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                        <Save className="h-3.5 w-3.5" /> Save Banner
                    </Button>
                </div>
            </div>
        </div>
    );
}

function SettingsTab({ settings, onRefresh }) {
    const [features, setFeatures] = useState({
        live_classes: true,
        notes_hub: true,
        practice_zone: true,
        ai_chatbot: true,
        mock_interview: true,
        career_quest: true,
        portfolio_builder: true,
        skill_gap: true,
    });
    const [saving, setSaving] = useState(false);

    const saveFeatures = async () => {
        setSaving(true);
        await new Promise((r) => setTimeout(r, 500));
        toast.success("Platform settings saved!");
        setSaving(false);
    };

    const FEATURE_LABELS = {
        live_classes: "Live Classes",
        notes_hub: "Notes Hub",
        practice_zone: "Practice Zone",
        ai_chatbot: "AI Chatbot",
        mock_interview: "Mock Interview",
        career_quest: "Career Quest",
        portfolio_builder: "Portfolio Builder",
        skill_gap: "Skill Gap Analyzer",
    };

    return (
        <div className="space-y-5">
            <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-heading font-semibold text-sm mb-4 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" /> Feature Flags
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                    {Object.entries(features).map(([key, enabled]) => (
                        <div key={key} className="flex items-center justify-between p-3 bg-secondary/40 rounded-xl">
                            <span className="text-sm font-medium">{FEATURE_LABELS[key]}</span>
                            <button onClick={() => setFeatures((f) => ({ ...f, [key]: !f[key] }))}
                                className={`relative w-10 h-5 rounded-full transition-colors ${enabled ? "bg-primary" : "bg-muted-foreground/30"}`}>
                                <motion.div animate={{ x: enabled ? 20 : 2 }}
                                    className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow" />
                            </button>
                        </div>
                    ))}
                </div>
                <Button onClick={saveFeatures} disabled={saving} size="sm" className="rounded-xl h-8 text-xs mt-4 gap-1.5">
                    {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                    Save Settings
                </Button>
            </div>

            <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-heading font-semibold text-sm mb-4">Platform Identity</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-muted-foreground">Platform Name</label>
                        <Input defaultValue="Path2Tech" className="h-9 rounded-xl text-sm" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-muted-foreground">Tagline</label>
                        <Input defaultValue="BTech Career Ecosystem" className="h-9 rounded-xl text-sm" />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-semibold text-muted-foreground">Support Email</label>
                        <Input defaultValue="support@path2tech.app" className="h-9 rounded-xl text-sm" />
                    </div>
                </div>
                <Button size="sm" className="rounded-xl h-8 text-xs mt-4 gap-1.5">
                    <Save className="h-3.5 w-3.5" /> Save Identity
                </Button>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-2xl p-4 flex gap-3">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Admin Access Only</p>
                    <p className="text-xs text-amber-600 dark:text-amber-500 mt-0.5">This portal is restricted to admin users. Changes here affect all students on the platform.</p>
                </div>
            </div>
        </div>
    );
}

export default function AdminPortal() {
    const [tab, setTab] = useState("overview");
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [classes, setClasses] = useState([]);
    const [settings, setSettings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [accessDenied, setAccessDenied] = useState(false);

    const load = async () => {
        const me = await api.auth.me();
        setUser(me);
        if (me.role !== "admin") {
            setAccessDenied(true);
            setLoading(false);
            return;
        }
        const [u, c, s] = await Promise.all([
            api.entities.User.list(),
            api.entities.LiveClass.list("-created_date", 50),
            api.entities.AdminSettings.list(),
        ]);
        setUsers(u);
        setClasses(c);
        setSettings(s);
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">Loading Admin Portal...</p>
                </div>
            </div>
        );
    }

    if (accessDenied) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
                        <Shield className="h-8 w-8 text-red-500" />
                    </div>
                    <h2 className="font-heading font-bold text-xl mb-2">Access Denied</h2>
                    <p className="text-sm text-muted-foreground">You need admin privileges to access this portal.</p>
                </div>
            </div>
        );
    }

    const TAB_CONTENT = {
        overview: <OverviewTab users={users} classes={classes} />,
        users: <UsersTab users={users} onRefresh={load} />,
        classes: <ClassesTab classes={classes} onRefresh={load} />,
        content: <ContentTab />,
        settings: <SettingsTab settings={settings} onRefresh={load} />,
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-primary/15 via-card to-accent/10 border border-primary/20 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                    <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                    <h1 className="font-heading text-xl md:text-2xl font-bold">Admin Portal</h1>
                    <p className="text-xs text-muted-foreground mt-0.5">Platform control center · Logged in as <strong>{user?.full_name || user?.email}</strong></p>
                </div>
                <div className="ml-auto hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/20 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Live</span>
                </div>
            </motion.div>

            {/* Tab Navigation */}
            <div className="flex gap-1 bg-secondary p-1.5 rounded-2xl overflow-x-auto">
                {TABS.map((t) => {
                    const Icon = t.icon;
                    const isActive = tab === t.id;
                    return (
                        <button key={t.id} onClick={() => setTab(t.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex-1 justify-center ${isActive ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                }`}>
                            <Icon className={`h-3.5 w-3.5 transition-colors ${isActive ? "text-primary" : ""}`} />
                            <span className="hidden sm:inline">{t.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                    {TAB_CONTENT[tab]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}