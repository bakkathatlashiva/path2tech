import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Sparkles, Loader2, CheckCircle2,
    Star, Code2, Brain, Database, Award, User, Plus, Trash2
} from "lucide-react";
import { toast } from "sonner";

const TEMPLATES = [
    { id: "software", label: "Software Developer", icon: Code2, color: "from-blue-500 to-indigo-600", desc: "Modern dev resume with skills & projects" },
    { id: "aiml", label: "AI/ML Engineer", icon: Brain, color: "from-violet-500 to-purple-600", desc: "Research-focused with model metrics" },
    { id: "data", label: "Data Science", icon: Database, color: "from-emerald-500 to-teal-600", desc: "Data-driven with analytics highlights" },
    { id: "core", label: "Core Engineering", icon: Award, color: "from-amber-500 to-orange-600", desc: "Traditional core CS/ECE format" },
    { id: "fresher", label: "Fresher Resume", icon: User, color: "from-rose-500 to-pink-600", desc: "Clean layout for first-time job seekers" },
    { id: "ats", label: "ATS-Friendly", icon: CheckCircle2, color: "from-slate-600 to-slate-800", desc: "Optimized to pass ATS screening" },
];

const emptyData = () => ({
    name: "", email: "", phone: "", location: "", linkedin: "", github: "", website: "",
    summary: "", skills: [""], education: [{ degree: "", college: "", year: "", cgpa: "" }],
    experience: [], projects: [{ name: "", tech: "", desc: "", link: "" }],
    achievements: [""], certifications: [""]
});

function Section({ title, children }) {
    return (
        <div className="mb-4">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-muted-foreground mb-2">{title}</h3>
            {children}
        </div>
    );
}

function ArrayField({ label, items, onChange, placeholder }) {
    const add = () => onChange([...items, ""]);
    const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
    const update = (i, v) => onChange(items.map((x, idx) => idx === i ? v : x));
    return (
        <div className="space-y-1.5">
            {items.map((item, i) => (
                <div key={i} className="flex gap-1.5">
                    <Input value={item} onChange={(e) => update(i, e.target.value)} placeholder={`${placeholder} ${i + 1}`} className="h-8 text-xs rounded-lg flex-1" />
                    {items.length > 1 && (
                        <button onClick={() => remove(i)} className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors shrink-0">
                            <Trash2 className="h-3 w-3" />
                        </button>
                    )}
                </div>
            ))}
            <button onClick={add} className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                <Plus className="h-3 w-3" /> Add {label}
            </button>
        </div>
    );
}

function ResumePreview({ data, template }) {
    const colorMap = {
        software: "#4F46E5",
        aiml: "#7C3AED",
        data: "#059669",
        core: "#D97706",
        fresher: "#E11D48",
        ats: "#1e293b",
    };
    const accentColor = colorMap[template] || "#4F46E5";

    return (
        <div id="resume-preview" className="bg-white text-gray-900 p-8 text-xs font-sans leading-relaxed" style={{ minHeight: "297mm", width: "210mm", maxWidth: "100%" }}>
            {/* Header */}
            <div className="border-b-2 pb-4 mb-4" style={{ borderColor: accentColor }}>
                <h1 className="text-2xl font-bold" style={{ color: accentColor }}>{data.name || "Your Name"}</h1>
                <div className="flex flex-wrap gap-3 mt-1 text-gray-600">
                    {data.email && <span>{data.email}</span>}
                    {data.phone && <span>· {data.phone}</span>}
                    {data.location && <span>· {data.location}</span>}
                    {data.linkedin && <span>· {data.linkedin}</span>}
                    {data.github && <span>· {data.github}</span>}
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: accentColor }}>Professional Summary</h2>
                    <p className="text-gray-700 leading-relaxed">{data.summary}</p>
                </div>
            )}

            {/* Skills */}
            {data.skills.filter(Boolean).length > 0 && (
                <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accentColor }}>Technical Skills</h2>
                    <div className="flex flex-wrap gap-1.5">
                        {data.skills.filter(Boolean).map((s, i) => (
                            <span key={i} className="px-2 py-0.5 rounded text-xs font-medium text-white" style={{ backgroundColor: accentColor }}>{s}</span>
                        ))}
                    </div>
                </div>
            )}

            {/* Education */}
            {data.education.filter((e) => e.degree).length > 0 && (
                <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accentColor }}>Education</h2>
                    {data.education.filter((e) => e.degree).map((e, i) => (
                        <div key={i} className="flex justify-between">
                            <div>
                                <p className="font-semibold">{e.degree}</p>
                                <p className="text-gray-600">{e.college}</p>
                            </div>
                            <div className="text-right text-gray-600">
                                <p>{e.year}</p>
                                {e.cgpa && <p>CGPA: {e.cgpa}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Projects */}
            {data.projects.filter((p) => p.name).length > 0 && (
                <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accentColor }}>Projects</h2>
                    {data.projects.filter((p) => p.name).map((p, i) => (
                        <div key={i} className="mb-2">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">{p.name}</span>
                                {p.tech && <span className="text-gray-500">— {p.tech}</span>}
                                {p.link && <a href={p.link} className="text-blue-600 text-[10px]">↗</a>}
                            </div>
                            {p.desc && <p className="text-gray-600">{p.desc}</p>}
                        </div>
                    ))}
                </div>
            )}

            {/* Achievements */}
            {data.achievements.filter(Boolean).length > 0 && (
                <div className="mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accentColor }}>Achievements</h2>
                    <ul className="list-disc list-inside space-y-0.5">
                        {data.achievements.filter(Boolean).map((a, i) => <li key={i} className="text-gray-700">{a}</li>)}
                    </ul>
                </div>
            )}

            {/* Certifications */}
            {data.certifications.filter(Boolean).length > 0 && (
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accentColor }}>Certifications</h2>
                    <ul className="list-disc list-inside space-y-0.5">
                        {data.certifications.filter(Boolean).map((c, i) => <li key={i} className="text-gray-700">{c}</li>)}
                    </ul>
                </div>
            )}
        </div>
    );
}

function ATSScore({ data }) {
    const checks = [
        { label: "Name & Contact", done: !!(data.name && data.email && data.phone) },
        { label: "Professional Summary", done: !!(data.summary && data.summary.length > 50) },
        { label: "Skills listed", done: data.skills.filter(Boolean).length >= 5 },
        { label: "Education", done: data.education.filter((e) => e.degree).length > 0 },
        { label: "Projects", done: data.projects.filter((p) => p.name).length >= 1 },
        { label: "Achievements", done: data.achievements.filter(Boolean).length > 0 },
    ];
    const score = Math.round((checks.filter((c) => c.done).length / checks.length) * 100);

    return (
        <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Star className="h-4 w-4 text-amber-500" /> ATS Score
                </h3>
                <span className={`text-lg font-heading font-bold ${score >= 80 ? "text-emerald-500" : score >= 60 ? "text-amber-500" : "text-red-500"}`}>{score}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div className={`h-full rounded-full ${score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-amber-500" : "bg-red-500"}`}
                    initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 0.8 }} />
            </div>
            <div className="space-y-1.5">
                {checks.map((c) => (
                    <div key={c.label} className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${c.done ? "bg-emerald-100 text-emerald-600" : "bg-red-50 text-red-400"}`}>
                            {c.done ? <CheckCircle2 className="h-3 w-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-red-400" />}
                        </div>
                        <span className={`text-xs ${c.done ? "text-foreground" : "text-muted-foreground"}`}>{c.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function ResumeTemplates() {
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [data, setData] = useState(emptyData());
    const [generating, setGenerating] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

    useEffect(() => {
        api.auth.me().then((me) => {
            set("name", me.full_name || "");
            set("email", me.email || "");
        });
    }, []);

    const generateSummary = async () => {
        setGenerating(true);
        const res = await api.integrations.Core.InvokeLLM({
            prompt: `Write a professional resume summary for a ${selectedTemplate === "aiml" ? "AI/ML" : selectedTemplate === "data" ? "Data Science" : "Software Development"} ${data.skills.filter(Boolean).length > 0 ? `candidate skilled in ${data.skills.filter(Boolean).join(", ")}` : "BTech student"}.
Name: ${data.name || "the candidate"}. 
Keep it under 3 sentences, impactful, ATS-optimized. No fluff.`
        });
        set("summary", res);
        setGenerating(false);
        toast.success("Summary generated!");
    };

    const downloadPDF = async () => {
        setDownloading(true);
        const el = document.getElementById("resume-preview");
        if (!el) { setDownloading(false); return; }
        const html2canvas = (await import("html2canvas")).default;
        const jsPDF = (await import("jspdf")).default;
        const canvas = await html2canvas(el, { scale: 2, useCORS: true, logging: false });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
        const pageW = pdf.internal.pageSize.getWidth();
        const pageH = (canvas.height * pageW) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, pageW, pageH);
        pdf.save(`${data.name || "resume"}-${selectedTemplate}.pdf`);
        setDownloading(false);
        toast.success("Resume downloaded!");
    };

    if (!selectedTemplate) {
        return (
            <div className="max-w-5xl mx-auto space-y-6">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="font-heading text-2xl md:text-3xl font-bold">Resume Templates</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Choose a template and build your perfect resume with AI assistance</p>
                </motion.div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {TEMPLATES.map((t, i) => {
                        const Icon = t.icon;
                        return (
                            <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                                onClick={() => setSelectedTemplate(t.id)}
                                className="bg-card border border-border rounded-2xl p-6 cursor-pointer hover:border-primary/40 hover:shadow-lg transition-all group">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                                    <Icon className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="font-heading font-bold text-base mb-1">{t.label}</h3>
                                <p className="text-xs text-muted-foreground">{t.desc}</p>
                                <div className="flex items-center gap-1.5 mt-3">
                                    <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">AI Summary</span>
                                    <span className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-muted-foreground font-medium">ATS Score</span>
                                    <span className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-muted-foreground font-medium">PDF Export</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        );
    }

    const tmpl = TEMPLATES.find((t) => t.id === selectedTemplate);

    return (
        <div className="max-w-7xl mx-auto space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
                <button onClick={() => setSelectedTemplate(null)} className="text-xs text-muted-foreground hover:text-foreground font-medium transition-colors">← Templates</button>
                <span className="text-muted-foreground">/</span>
                <span className="text-xs font-semibold">{tmpl?.label}</span>
                <div className="ml-auto flex gap-2">
                    <Button onClick={generateSummary} disabled={generating} variant="outline" size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                        {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-primary" />}
                        AI Summary
                    </Button>
                    <Button onClick={downloadPDF} disabled={downloading} size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                        {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                        Download PDF
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-5">
                {/* Form Panel */}
                <div className="lg:col-span-2 space-y-4 overflow-auto max-h-[80vh] pr-1">
                    <ATSScore data={data} />

                    <div className="bg-card border border-border rounded-2xl p-4 space-y-4">
                        <Section title="Personal Info">
                            <div className="grid grid-cols-2 gap-2">
                                <Input placeholder="Full Name" value={data.name} onChange={(e) => set("name", e.target.value)} className="h-8 text-xs rounded-lg" />
                                <Input placeholder="Email" value={data.email} onChange={(e) => set("email", e.target.value)} className="h-8 text-xs rounded-lg" />
                                <Input placeholder="Phone" value={data.phone} onChange={(e) => set("phone", e.target.value)} className="h-8 text-xs rounded-lg" />
                                <Input placeholder="Location" value={data.location} onChange={(e) => set("location", e.target.value)} className="h-8 text-xs rounded-lg" />
                                <Input placeholder="LinkedIn URL" value={data.linkedin} onChange={(e) => set("linkedin", e.target.value)} className="h-8 text-xs rounded-lg" />
                                <Input placeholder="GitHub URL" value={data.github} onChange={(e) => set("github", e.target.value)} className="h-8 text-xs rounded-lg" />
                            </div>
                        </Section>

                        <Section title="Summary">
                            <textarea value={data.summary} onChange={(e) => set("summary", e.target.value)}
                                placeholder="Professional summary..." rows={3}
                                className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-xs resize-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                        </Section>

                        <Section title="Skills">
                            <ArrayField items={data.skills} onChange={(v) => set("skills", v)} placeholder="Skill" label="Skill" />
                        </Section>

                        <Section title="Education">
                            {data.education.map((e, i) => (
                                <div key={i} className="space-y-1.5 mb-3 border border-border/50 rounded-xl p-3">
                                    <Input placeholder="Degree/Course" value={e.degree} onChange={(ev) => { const arr = [...data.education]; arr[i].degree = ev.target.value; set("education", arr); }} className="h-8 text-xs rounded-lg" />
                                    <Input placeholder="College/University" value={e.college} onChange={(ev) => { const arr = [...data.education]; arr[i].college = ev.target.value; set("education", arr); }} className="h-8 text-xs rounded-lg" />
                                    <div className="grid grid-cols-2 gap-1.5">
                                        <Input placeholder="Year (2020-2024)" value={e.year} onChange={(ev) => { const arr = [...data.education]; arr[i].year = ev.target.value; set("education", arr); }} className="h-8 text-xs rounded-lg" />
                                        <Input placeholder="CGPA" value={e.cgpa} onChange={(ev) => { const arr = [...data.education]; arr[i].cgpa = ev.target.value; set("education", arr); }} className="h-8 text-xs rounded-lg" />
                                    </div>
                                </div>
                            ))}
                            <button onClick={() => set("education", [...data.education, { degree: "", college: "", year: "", cgpa: "" }])}
                                className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                                <Plus className="h-3 w-3" /> Add Education
                            </button>
                        </Section>

                        <Section title="Projects">
                            {data.projects.map((p, i) => (
                                <div key={i} className="space-y-1.5 mb-3 border border-border/50 rounded-xl p-3">
                                    <div className="grid grid-cols-2 gap-1.5">
                                        <Input placeholder="Project Name" value={p.name} onChange={(ev) => { const arr = [...data.projects]; arr[i].name = ev.target.value; set("projects", arr); }} className="h-8 text-xs rounded-lg" />
                                        <Input placeholder="Tech Stack" value={p.tech} onChange={(ev) => { const arr = [...data.projects]; arr[i].tech = ev.target.value; set("projects", arr); }} className="h-8 text-xs rounded-lg" />
                                    </div>
                                    <Input placeholder="GitHub/Live Link" value={p.link} onChange={(ev) => { const arr = [...data.projects]; arr[i].link = ev.target.value; set("projects", arr); }} className="h-8 text-xs rounded-lg" />
                                    <textarea value={p.desc} onChange={(ev) => { const arr = [...data.projects]; arr[i].desc = ev.target.value; set("projects", arr); }}
                                        placeholder="Description..." rows={2}
                                        className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-xs resize-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                                </div>
                            ))}
                            <button onClick={() => set("projects", [...data.projects, { name: "", tech: "", desc: "", link: "" }])}
                                className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                                <Plus className="h-3 w-3" /> Add Project
                            </button>
                        </Section>

                        <Section title="Achievements">
                            <ArrayField items={data.achievements} onChange={(v) => set("achievements", v)} placeholder="Achievement" label="Achievement" />
                        </Section>

                        <Section title="Certifications">
                            <ArrayField items={data.certifications} onChange={(v) => set("certifications", v)} placeholder="Certification" label="Certification" />
                        </Section>
                    </div>
                </div>

                {/* Preview Panel */}
                <div className="lg:col-span-3 bg-secondary/30 rounded-2xl p-3 overflow-auto">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Live Preview</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${tmpl?.color} text-white`}>{tmpl?.label}</span>
                    </div>
                    <div className="shadow-xl rounded-xl overflow-hidden scale-[0.85] origin-top">
                        <ResumePreview data={data} template={selectedTemplate} />
                    </div>
                </div>
            </div>
        </div>
    );
}