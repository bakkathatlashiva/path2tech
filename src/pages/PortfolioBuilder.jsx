import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Github, Globe, Star, Sparkles, Loader2, Code2 } from "lucide-react";
import { toast } from "sonner";

const CATEGORIES = ["Web", "ML/AI", "Mobile", "DSA", "Other"];
const CAT_COLORS = {
    Web: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    "ML/AI": "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    Mobile: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    DSA: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Other: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
};

const EMPTY = { title: "", description: "", tech_stack: [], github_url: "", live_url: "", category: "Web", featured: false };

export default function PortfolioBuilder() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [techInput, setTechInput] = useState("");
    const [generating, setGenerating] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            setUser(me);
            const data = await api.entities.PortfolioProject.filter({ created_by: me.email });
            setProjects(data);
            setLoading(false);
        }
        load();
    }, []);

    const addTech = () => {
        const t = techInput.trim();
        if (t && !form.tech_stack.includes(t)) {
            setForm({ ...form, tech_stack: [...form.tech_stack, t] });
        }
        setTechInput("");
    };

    const removeTech = (t) => setForm({ ...form, tech_stack: form.tech_stack.filter((x) => x !== t) });

    const generateDescription = async () => {
        if (!form.title) return;
        setGenerating(true);
        const desc = await api.integrations.Core.InvokeLLM({
            prompt: `Write a compelling 2-sentence project description for a BTech student's portfolio.
Project: "${form.title}"
Tech Stack: ${form.tech_stack.join(", ") || "not specified"}
Career Goal: ${user?.career_goal || "Software Development"}
Make it impactful, highlight the problem it solves, and be specific. No fluff.`,
        });
        setForm((f) => ({ ...f, description: desc.trim() }));
        setGenerating(false);
    };

    const save = async () => {
        if (!form.title.trim() || !form.description.trim()) return;
        const record = await api.entities.PortfolioProject.create(form);
        setProjects((p) => [record, ...p]);
        setForm(EMPTY);
        setTechInput("");
        setShowForm(false);
        toast.success("Project added to portfolio!");
    };

    const remove = async (id) => {
        await api.entities.PortfolioProject.delete(id);
        setProjects((p) => p.filter((x) => x.id !== id));
    };

    const toggleFeatured = async (proj) => {
        const updated = await api.entities.PortfolioProject.update(proj.id, { featured: !proj.featured });
        setProjects((p) => p.map((x) => x.id === proj.id ? { ...x, featured: !x.featured } : x));
    };

    if (loading) return (
        <div className="flex items-center justify-center h-[60vh]">
            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
    );

    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);

    return (
        <div className="max-w-4xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="font-heading text-2xl md:text-3xl font-bold">Portfolio Builder</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Showcase your projects with AI-enhanced descriptions</p>
                </div>
                <Button onClick={() => setShowForm(true)} className="rounded-xl h-9 text-xs shrink-0">
                    <Plus className="h-3.5 w-3.5 mr-1.5" /> Add Project
                </Button>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Total Projects", value: projects.length, color: "text-primary" },
                    { label: "Featured", value: featured.length, color: "text-amber-500" },
                    { label: "With Live Demo", value: projects.filter((p) => p.live_url).length, color: "text-emerald-500" },
                ].map((s) => (
                    <div key={s.label} className="bg-card border border-border rounded-2xl p-4 text-center">
                        <div className={`text-2xl font-heading font-bold ${s.color}`}>{s.value}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Form */}
            <AnimatePresence>
                {showForm && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="bg-card border border-primary/30 rounded-2xl p-5 space-y-3">
                        <div className="grid sm:grid-cols-2 gap-3">
                            <Input placeholder="Project title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-10 rounded-xl" />
                            <Input placeholder="GitHub URL" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} className="h-10 rounded-xl" />
                            <Input placeholder="Live demo URL" value={form.live_url} onChange={(e) => setForm({ ...form, live_url: e.target.value })} className="h-10 rounded-xl" />
                        </div>

                        {/* Tech stack */}
                        <div className="flex gap-2">
                            <Input placeholder="Add tech (React, Python...)" value={techInput} onChange={(e) => setTechInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && addTech()} className="h-9 rounded-xl text-sm flex-1" />
                            <Button onClick={addTech} variant="outline" size="sm" className="rounded-xl h-9 shrink-0">Add</Button>
                        </div>
                        {form.tech_stack.length > 0 && (
                            <div className="flex gap-1.5 flex-wrap">
                                {form.tech_stack.map((t) => (
                                    <span key={t} onClick={() => removeTech(t)}
                                        className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full cursor-pointer hover:bg-red-100 hover:text-red-600 transition-colors font-semibold">
                                        {t} ×
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Description */}
                        <div className="relative">
                            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                                placeholder="Project description *" rows={3}
                                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
                            <Button onClick={generateDescription} disabled={generating || !form.title} variant="ghost" size="sm"
                                className="absolute bottom-2 right-2 h-7 text-xs text-primary hover:bg-primary/10 rounded-lg">
                                {generating ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" />Generating...</> : <><Sparkles className="h-3 w-3 mr-1" />AI Write</>}
                            </Button>
                        </div>

                        {/* Category */}
                        <div className="flex gap-2 flex-wrap">
                            {CATEGORIES.map((c) => (
                                <button key={c} onClick={() => setForm({ ...form, category: c })}
                                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${form.category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                                    {c}
                                </button>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <Button onClick={save} size="sm" className="rounded-xl h-8 text-xs">Save Project</Button>
                            <Button onClick={() => { setShowForm(false); setForm(EMPTY); }} variant="ghost" size="sm" className="rounded-xl h-8 text-xs">Cancel</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Featured */}
            {featured.length > 0 && (
                <div>
                    <h2 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 text-amber-400" /> Featured Projects
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {featured.map((proj, i) => <ProjectCard key={proj.id} proj={proj} onDelete={remove} onToggleFeatured={toggleFeatured} />)}
                    </div>
                </div>
            )}

            {/* All */}
            {rest.length > 0 && (
                <div>
                    {featured.length > 0 && <h2 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">All Projects</h2>}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {rest.map((proj) => <ProjectCard key={proj.id} proj={proj} onDelete={remove} onToggleFeatured={toggleFeatured} />)}
                    </div>
                </div>
            )}

            {projects.length === 0 && !showForm && (
                <div className="text-center py-14 text-muted-foreground">
                    <Code2 className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="font-medium text-sm">No projects yet</p>
                    <p className="text-xs mt-1">Add your first project and let AI write the description</p>
                </div>
            )}
        </div>
    );
}

function ProjectCard({ proj, onDelete, onToggleFeatured }) {
    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-5 group hover:border-primary/30 hover:shadow-md transition-all flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-heading font-semibold text-sm leading-snug flex-1">{proj.title}</h3>
                <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => onToggleFeatured(proj)}
                        className={`p-1 rounded-lg transition-colors ${proj.featured ? "text-amber-400" : "text-muted-foreground hover:text-amber-400 opacity-0 group-hover:opacity-100"}`}>
                        <Star className="h-3.5 w-3.5" fill={proj.featured ? "currentColor" : "none"} />
                    </button>
                    <button onClick={() => onDelete(proj.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-1">
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            {proj.category && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full self-start mb-2 ${CAT_COLORS[proj.category] || CAT_COLORS.Other}`}>
                    {proj.category}
                </span>
            )}

            <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-3">{proj.description}</p>

            {proj.tech_stack?.length > 0 && (
                <div className="flex gap-1.5 flex-wrap mt-3">
                    {proj.tech_stack.map((t) => (
                        <span key={t} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-muted-foreground font-medium">{t}</span>
                    ))}
                </div>
            )}

            <div className="flex items-center gap-2 mt-3">
                {proj.github_url && (
                    <a href={proj.github_url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                        <Github className="h-3.5 w-3.5" /> Code
                    </a>
                )}
                {proj.live_url && (
                    <a href={proj.live_url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                        <Globe className="h-3.5 w-3.5" /> Live Demo
                    </a>
                )}
            </div>
        </motion.div>
    );
}