import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Sparkles, Loader2, FileText } from "lucide-react";
import { toast } from "sonner";

export default function SmartNotes() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tag, setTag] = useState("");
    const [summarizing, setSummarizing] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function load() {
            const me = await api.auth.me();
            const data = await api.entities.Note.filter({ created_by: me.email });
            setNotes(data);
            setLoading(false);
        }
        load();
    }, []);

    const saveNote = async () => {
        if (!title.trim() || !content.trim()) return;
        const note = await api.entities.Note.create({
            title: title.trim(),
            content: content.trim(),
            tags: tag ? [tag] : [],
        });
        setNotes((p) => [note, ...p]);
        setTitle(""); setContent(""); setTag(""); setShowForm(false);
        toast.success("Note saved!");
    };

    const deleteNote = async (id) => {
        await api.entities.Note.delete(id);
        setNotes((p) => p.filter((n) => n.id !== id));
    };

    const summarizeNote = async (note) => {
        setSummarizing(note.id);
        const summary = await api.integrations.Core.InvokeLLM({
            prompt: `Summarize this note in 2-3 bullet points for a BTech student. Keep it concise.\n\nTitle: ${note.title}\n\nContent: ${note.content}`,
        });
        const updated = await api.entities.Note.update(note.id, { ai_summary: summary });
        setNotes((p) => p.map((n) => n.id === note.id ? { ...n, ai_summary: summary } : n));
        setSummarizing(null);
    };

    const filtered = notes.filter((n) =>
        n.title?.toLowerCase().includes(search.toLowerCase()) ||
        n.content?.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-5">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between">
                <div>
                    <h1 className="font-heading text-2xl md:text-3xl font-bold">Smart Notes</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Capture & organize your learning with AI summaries</p>
                </div>
                <Button onClick={() => setShowForm(true)} className="rounded-xl h-9 text-xs shrink-0">
                    <Plus className="h-3.5 w-3.5 mr-1.5" /> New Note
                </Button>
            </motion.div>

            <Input
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 rounded-xl"
            />

            <AnimatePresence>
                {showForm && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="bg-card border border-primary/30 rounded-2xl p-5 space-y-3">
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title..." className="h-10 rounded-xl font-semibold" />
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Write your notes here..."
                            rows={5}
                            className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <Input value={tag} onChange={(e) => setTag(e.target.value)} placeholder="Tag (e.g. DSA, React, OS)..." className="h-9 rounded-xl text-sm" />
                        <div className="flex gap-2">
                            <Button onClick={saveNote} size="sm" className="rounded-xl h-8 text-xs">Save Note</Button>
                            <Button onClick={() => setShowForm(false)} variant="ghost" size="sm" className="rounded-xl h-8 text-xs">Cancel</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid sm:grid-cols-2 gap-4">
                <AnimatePresence>
                    {filtered.map((note, i) => (
                        <motion.div key={note.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.04 }}
                            className="bg-card border border-border rounded-2xl p-5 group hover:border-primary/30 hover:shadow-md transition-all flex flex-col">
                            <div className="flex items-start justify-between gap-2 mb-3">
                                <h3 className="font-heading font-semibold text-sm leading-snug flex-1">{note.title}</h3>
                                <button onClick={() => deleteNote(note.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive">
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-4">{note.content}</p>

                            {note.ai_summary && (
                                <div className="mt-3 bg-primary/5 border border-primary/15 rounded-xl p-3">
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">✨ AI Summary</p>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{note.ai_summary}</p>
                                </div>
                            )}

                            {note.tags?.length > 0 && (
                                <div className="flex gap-1.5 mt-3 flex-wrap">
                                    {note.tags.map((t) => (
                                        <span key={t} className="text-[10px] font-semibold px-2 py-0.5 bg-secondary rounded-full text-muted-foreground">
                                            #{t}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <Button
                                onClick={() => summarizeNote(note)}
                                disabled={summarizing === note.id}
                                variant="ghost"
                                size="sm"
                                className="mt-3 rounded-xl h-7 text-xs text-primary hover:bg-primary/10 w-full"
                            >
                                {summarizing === note.id
                                    ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" />Summarizing...</>
                                    : <><Sparkles className="h-3 w-3 mr-1" />{note.ai_summary ? "Re-summarize" : "AI Summarize"}</>}
                            </Button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filtered.length === 0 && !showForm && (
                <div className="text-center py-14 text-muted-foreground">
                    <FileText className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="font-medium text-sm">No notes yet</p>
                    <p className="text-xs mt-1">Create your first note and let AI summarize it</p>
                </div>
            )}
        </div>
    );
}