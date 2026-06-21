import { useState, useRef, useEffect } from "react";
import { api } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Download, Plus, Trash2, Sparkles } from "lucide-react";
import { toast } from "sonner";

function FormSection({ title, children }) {
    return (
        <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-muted-foreground">{title}</h3>
            {children}
        </div>
    );
}

function Field({ label, ...props }) {
    return (
        <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{label}</label>
            <Input {...props} className="h-10 rounded-xl text-sm" />
        </div>
    );
}

export default function ResumeBuilder() {
    const [form, setForm] = useState({
        name: "", email: "", phone: "", linkedin: "", github: "",
        summary: "",
        skills: [""],
        education: [{ degree: "", college: "", year: "", cgpa: "" }],
        projects: [{ title: "", description: "", tech: "" }],
        experience: [{ role: "", company: "", duration: "", description: "" }],
    });
    const [loading, setLoading] = useState(false);
    const previewRef = useRef(null);

    useEffect(() => {
        async function prefill() {
            const me = await api.auth.me();
            setForm((prev) => ({
                ...prev,
                name: me.full_name || "",
                email: me.email || "",
            }));
        }
        prefill();
    }, []);

    const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
    const setList = (key, i, field, value) => {
        const arr = [...form[key]];
        arr[i] = { ...arr[i], [field]: value };
        set(key, arr);
    };
    const addItem = (key, empty) => set(key, [...form[key], empty]);
    const removeItem = (key, i) => set(key, form[key].filter((_, idx) => idx !== i));

    const handlePrint = () => {
        const printContent = previewRef.current.innerHTML;
        const win = window.open("", "_blank");
        win.document.write(`
      <html><head><title>${form.name} - Resume</title>
      <style>
        body { font-family: Georgia, serif; margin: 0; padding: 32px; color: #111; font-size: 13px; }
        h1 { font-size: 24px; margin: 0 0 4px; }
        h2 { font-size: 13px; border-bottom: 1px solid #333; padding-bottom: 3px; margin: 16px 0 8px; text-transform: uppercase; letter-spacing: 0.05em; }
        .contact { color: #555; font-size: 12px; margin-bottom: 12px; }
        .item { margin-bottom: 8px; }
        .item-title { font-weight: bold; }
        .item-sub { color: #555; font-size: 12px; }
        .skills { display: flex; flex-wrap: wrap; gap: 6px; }
        .skill { background: #eee; padding: 2px 10px; border-radius: 20px; font-size: 11px; }
      </style></head><body>${printContent}</body></html>
    `);
        win.document.close();
        win.print();
    };

    const handleAISuggest = async () => {
        if (!form.skills[0]) { toast.error("Add at least one skill first"); return; }
        setLoading(true);
        const result = await api.integrations.Core.InvokeLLM({
            prompt: `Generate a compelling professional summary (2-3 sentences) for a BTech student with these skills: ${form.skills.filter(Boolean).join(", ")}. Output only the summary text.`,
        });
        set("summary", result);
        setLoading(false);
        toast.success("AI summary generated!");
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Resume Builder</h1>
                <p className="text-muted-foreground mt-1 text-sm">Build and preview your resume in real-time</p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-6 items-start">
                {/* Form */}
                <div className="space-y-4">
                    <FormSection title="Personal Info">
                        <div className="grid grid-cols-2 gap-3">
                            <Field label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Rahul Sharma" />
                            <Field label="Email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="rahul@example.com" />
                            <Field label="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 9876543210" />
                            <Field label="LinkedIn" value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} placeholder="linkedin.com/in/rahul" />
                            <Field label="GitHub" value={form.github} onChange={(e) => set("github", e.target.value)} placeholder="github.com/rahul" className="col-span-2 h-10 rounded-xl text-sm" />
                        </div>
                    </FormSection>

                    <FormSection title="Summary">
                        <div>
                            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Professional Summary</label>
                            <textarea
                                value={form.summary}
                                onChange={(e) => set("summary", e.target.value)}
                                placeholder="Motivated BTech student with a passion for..."
                                rows={3}
                                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            <Button size="sm" variant="outline" onClick={handleAISuggest} disabled={loading} className="mt-2 rounded-xl h-8 text-xs">
                                <Sparkles className="h-3 w-3 mr-1.5" />
                                {loading ? "Generating..." : "AI Suggest"}
                            </Button>
                        </div>
                    </FormSection>

                    <FormSection title="Skills">
                        <div className="space-y-2">
                            {form.skills.map((skill, i) => (
                                <div key={i} className="flex gap-2">
                                    <Input value={skill} onChange={(e) => { const s = [...form.skills]; s[i] = e.target.value; set("skills", s); }} placeholder="e.g. React, Python, SQL" className="h-10 rounded-xl text-sm" />
                                    {form.skills.length > 1 && (
                                        <button onClick={() => removeItem("skills", i)} className="text-muted-foreground hover:text-destructive p-2"><Trash2 className="h-4 w-4" /></button>
                                    )}
                                </div>
                            ))}
                            <Button size="sm" variant="outline" onClick={() => addItem("skills", "")} className="rounded-xl h-8 text-xs">
                                <Plus className="h-3 w-3 mr-1.5" /> Add Skill
                            </Button>
                        </div>
                    </FormSection>

                    <FormSection title="Education">
                        {form.education.map((edu, i) => (
                            <div key={i} className="space-y-2 pb-3 border-b border-border last:border-0 last:pb-0">
                                <div className="grid grid-cols-2 gap-2">
                                    <Field label="Degree" value={edu.degree} onChange={(e) => setList("education", i, "degree", e.target.value)} placeholder="B.Tech CSE" />
                                    <Field label="College" value={edu.college} onChange={(e) => setList("education", i, "college", e.target.value)} placeholder="IIT Madras" />
                                    <Field label="Year" value={edu.year} onChange={(e) => setList("education", i, "year", e.target.value)} placeholder="2022–2026" />
                                    <Field label="CGPA" value={edu.cgpa} onChange={(e) => setList("education", i, "cgpa", e.target.value)} placeholder="8.5" />
                                </div>
                                {form.education.length > 1 && (
                                    <button onClick={() => removeItem("education", i)} className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1"><Trash2 className="h-3 w-3" /> Remove</button>
                                )}
                            </div>
                        ))}
                        <Button size="sm" variant="outline" onClick={() => addItem("education", { degree: "", college: "", year: "", cgpa: "" })} className="rounded-xl h-8 text-xs">
                            <Plus className="h-3 w-3 mr-1.5" /> Add Education
                        </Button>
                    </FormSection>

                    <FormSection title="Projects">
                        {form.projects.map((proj, i) => (
                            <div key={i} className="space-y-2 pb-3 border-b border-border last:border-0 last:pb-0">
                                <Field label="Project Title" value={proj.title} onChange={(e) => setList("projects", i, "title", e.target.value)} placeholder="E-Commerce App" />
                                <Field label="Tech Stack" value={proj.tech} onChange={(e) => setList("projects", i, "tech", e.target.value)} placeholder="React, Node.js, MongoDB" />
                                <div>
                                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Description</label>
                                    <textarea value={proj.description} onChange={(e) => setList("projects", i, "description", e.target.value)} placeholder="Brief project description..." rows={2} className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
                                </div>
                                {form.projects.length > 1 && (
                                    <button onClick={() => removeItem("projects", i)} className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1"><Trash2 className="h-3 w-3" /> Remove</button>
                                )}
                            </div>
                        ))}
                        <Button size="sm" variant="outline" onClick={() => addItem("projects", { title: "", description: "", tech: "" })} className="rounded-xl h-8 text-xs">
                            <Plus className="h-3 w-3 mr-1.5" /> Add Project
                        </Button>
                    </FormSection>
                </div>

                {/* Preview */}
                <div className="sticky top-4">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-muted-foreground">Preview</h3>
                        <Button onClick={handlePrint} size="sm" className="rounded-xl h-8 text-xs">
                            <Download className="h-3 w-3 mr-1.5" /> Download PDF
                        </Button>
                    </div>
                    <div ref={previewRef} className="bg-white text-gray-900 rounded-2xl border border-border shadow-lg p-8 text-sm font-serif min-h-[600px]">
                        {form.name && <h1 className="text-2xl font-bold mb-1">{form.name}</h1>}
                        <div className="text-gray-500 text-xs flex flex-wrap gap-3 mb-4">
                            {form.email && <span>{form.email}</span>}
                            {form.phone && <span>{form.phone}</span>}
                            {form.linkedin && <span>{form.linkedin}</span>}
                            {form.github && <span>{form.github}</span>}
                        </div>
                        {form.summary && (
                            <>
                                <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Summary</h2>
                                <p className="text-xs text-gray-700 mb-4 leading-relaxed">{form.summary}</p>
                            </>
                        )}
                        {form.skills.some(Boolean) && (
                            <>
                                <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Skills</h2>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {form.skills.filter(Boolean).map((s, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full text-[11px]">{s}</span>
                                    ))}
                                </div>
                            </>
                        )}
                        {form.education.some((e) => e.degree) && (
                            <>
                                <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Education</h2>
                                {form.education.filter((e) => e.degree).map((edu, i) => (
                                    <div key={i} className="mb-3">
                                        <div className="flex justify-between"><span className="font-bold text-xs">{edu.degree}</span><span className="text-gray-500 text-xs">{edu.year}</span></div>
                                        <div className="text-gray-600 text-xs">{edu.college}{edu.cgpa && ` · CGPA: ${edu.cgpa}`}</div>
                                    </div>
                                ))}
                            </>
                        )}
                        {form.projects.some((p) => p.title) && (
                            <>
                                <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Projects</h2>
                                {form.projects.filter((p) => p.title).map((proj, i) => (
                                    <div key={i} className="mb-3">
                                        <div className="font-bold text-xs">{proj.title}{proj.tech && <span className="font-normal text-gray-500"> · {proj.tech}</span>}</div>
                                        {proj.description && <p className="text-gray-600 text-xs mt-0.5 leading-relaxed">{proj.description}</p>}
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}