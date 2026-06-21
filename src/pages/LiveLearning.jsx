import { useState, useEffect } from "react";
import { api } from "@/api/apiClient";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Play,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Loader2,
  Calendar,
  Clock,
  Users,
  Search,
  Youtube,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
// Curated YouTube video data organized by domain/topic
const VIDEO_LIBRARY = [
  // Web Development
  { id: "v1", ytId: "G3e-cpL7ofc", title: "HTML & CSS Full Course", channel: "freeCodeCamp", domain: "Web", topic: "HTML/CSS", difficulty: "Beginner", duration: "6h", views: "12M" },
  { id: "v2", ytId: "jS4aFq5-91M", title: "JavaScript Full Course for Beginners", channel: "freeCodeCamp", domain: "Web", topic: "JavaScript", difficulty: "Beginner", duration: "8h", views: "8M" },
  { id: "v3", ytId: "w7ejDZ8SWv8", title: "React JS Crash Course", channel: "Traversy Media", domain: "Web", topic: "React", difficulty: "Intermediate", duration: "2h", views: "5M" },
  { id: "v4", ytId: "SqcY0GlETPk", title: "React & TypeScript Tutorial", channel: "Jack Herrington", domain: "Web", topic: "TypeScript", difficulty: "Intermediate", duration: "3h", views: "1.5M" },
  { id: "v5", ytId: "ENrzD9HAZK4", title: "Node.js Full Course", channel: "Dave Gray", domain: "Web", topic: "Node.js", difficulty: "Intermediate", duration: "4h", views: "2M" },
  // Data Science / AI
  { id: "v6", ytId: "ua-CiDNNj30", title: "Python for Data Science Full Course", channel: "freeCodeCamp", domain: "AI/Data", topic: "Python", difficulty: "Beginner", duration: "12h", views: "6M" },
  { id: "v7", ytId: "i_LwzRVP7bg", title: "Machine Learning Full Course", channel: "Simplilearn", domain: "AI/Data", topic: "ML", difficulty: "Intermediate", duration: "9h", views: "4M" },
  { id: "v8", ytId: "GwIo3gDZCVQ", title: "Deep Learning with PyTorch", channel: "Patrick Loeber", domain: "AI/Data", topic: "Deep Learning", difficulty: "Advanced", duration: "5h", views: "2M" },
  { id: "v9", ytId: "aircAruvnKk", title: "Neural Networks from Scratch", channel: "3Blue1Brown", domain: "AI/Data", topic: "Neural Networks", difficulty: "Intermediate", duration: "1h", views: "11M" },
  // DSA
  { id: "v10", ytId: "8hly31xKli0", title: "Data Structures & Algorithms Full Course", channel: "freeCodeCamp", domain: "DSA", topic: "DSA", difficulty: "Beginner", duration: "8h", views: "7M" },
  { id: "v11", ytId: "RBSGKlAvoiM", title: "Dynamic Programming - Learn to Solve Algorithmic Problems", channel: "freeCodeCamp", domain: "DSA", topic: "Dynamic Programming", difficulty: "Advanced", duration: "5h", views: "3M" },
  { id: "v12", ytId: "pkYVOmU3MgA", title: "Graph Algorithms for Technical Interviews", channel: "freeCodeCamp", domain: "DSA", topic: "Graphs", difficulty: "Advanced", duration: "2h", views: "2M" },
  // System Design
  { id: "v13", ytId: "UzLMhqg3_Wc", title: "System Design Full Course", channel: "Gaurav Sen", domain: "System Design", topic: "Architecture", difficulty: "Advanced", duration: "6h", views: "4M" },
  // DevOps / Cloud
  { id: "v14", ytId: "umh0cPgEwqs", title: "Docker Crash Course", channel: "TechWorld with Nana", domain: "DevOps", topic: "Docker", difficulty: "Beginner", duration: "3h", views: "3M" },
  { id: "v15", ytId: "a1bA7bXQA4o", title: "AWS Full Course for Beginners", channel: "freeCodeCamp", domain: "DevOps", topic: "AWS", difficulty: "Intermediate", duration: "10h", views: "5M" },
  // Core CS
  { id: "v16", ytId: "ub3P8c87cwk", title: "C Programming Full Course", channel: "freeCodeCamp", domain: "Core", topic: "C", difficulty: "Beginner", duration: "5h", views: "4M" },
  { id: "v17", ytId: "MNeX4EGtR5Y", title: "C++ Full Course", channel: "Bro Code", domain: "Core", topic: "C++", difficulty: "Beginner", duration: "6h", views: "3M" },
  { id: "v18", ytId: "eIrMbAQSU34", title: "Java Full Course", channel: "Bro Code", domain: "Core", topic: "Java", difficulty: "Beginner", duration: "12h", views: "6M" },
  { id: "v19", ytId: "K5KVEU3aaeQ", title: "SQL Full Course", channel: "freeCodeCamp", domain: "Database", topic: "SQL", difficulty: "Beginner", duration: "4h", views: "5M" },
  { id: "v20", ytId: "ExcRbA7fy4A", title: "MongoDB Full Course", channel: "freeCodeCamp", domain: "Database", topic: "MongoDB", difficulty: "Intermediate", duration: "3h", views: "3M" },
];

const LIVE_CLASSES = [
  { id: "c1", title: "DSA Interview Prep — Arrays & Strings", instructor: "Priya Sharma", date: "2026-05-28", time: "7:00 PM IST", duration: "90 min", seats: 45, enrolled: 32, link: "#", domain: "DSA" },
  { id: "c2", title: "Full Stack Web Dev — React + Node", instructor: "Rahul Mehta", date: "2026-05-30", time: "8:00 PM IST", duration: "120 min", seats: 60, enrolled: 55, link: "#", domain: "Web" },
  { id: "c3", title: "Machine Learning Fundamentals", instructor: "Dr. Anjali Verma", date: "2026-06-02", time: "6:30 PM IST", duration: "90 min", seats: 50, enrolled: 38, link: "#", domain: "AI/Data" },
  { id: "c4", title: "System Design for FAANG Interviews", instructor: "Amit Joshi", date: "2026-06-05", time: "9:00 PM IST", duration: "120 min", seats: 40, enrolled: 40, link: "#", domain: "System Design" },
];

const DOMAINS = ["All", "Web", "AI/Data", "DSA", "Core", "Database", "System Design", "DevOps"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

const DIFF_COLORS = {
  Beginner: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const DOMAIN_COLORS = {
  Web: "bg-blue-100 text-blue-700",
  "AI/Data": "bg-violet-100 text-violet-700",
  DSA: "bg-amber-100 text-amber-700",
  Core: "bg-slate-100 text-slate-700",
  Database: "bg-cyan-100 text-cyan-700",
  "System Design": "bg-rose-100 text-rose-700",
  DevOps: "bg-orange-100 text-orange-700",
};

function VideoCard({ video, bookmarked, onBookmark, onPlay }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-md transition-all group">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-secondary cursor-pointer" onClick={() => onPlay(video)}>
        <img src={`https://img.youtube.com/vi/${video.ytId}/mqdefault.jpg`} alt={video.title}
          className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
          <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
            <Play className="h-5 w-5 text-white ml-0.5" fill="white" />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">{video.duration}</div>
      </div>
      {/* Info */}
      <div className="p-3">
        <div className="flex gap-1.5 mb-2 flex-wrap">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DIFF_COLORS[video.difficulty]}`}>{video.difficulty}</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DOMAIN_COLORS[video.domain] || "bg-slate-100 text-slate-700"}`}>{video.domain}</span>
        </div>
        <h3 className="font-semibold text-sm leading-snug line-clamp-2 mb-1">{video.title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{video.channel}</span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">{video.views}</span>
            <button onClick={() => onBookmark(video.id)}
              className={`p-1 rounded-lg transition-colors ${bookmarked ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
              {bookmarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function VideoModal({ video, onClose }) {
  if (!video) return null;
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
          className="bg-card rounded-2xl overflow-hidden w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
          <div className="relative aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${video.ytId}?autoplay=1&rel=0`}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-heading font-bold text-lg">{video.title}</h2>
              <p className="text-sm text-muted-foreground">{video.channel} · {video.duration} · {video.views} views</p>
            </div>
            <Button onClick={onClose} variant="outline" size="sm" className="rounded-xl h-8 text-xs shrink-0">Close</Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function LiveLearning() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("videos");
  const [domain, setDomain] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");
  const [bookmarks, setBookmarks] = useState([]);
  const [playingVideo, setPlayingVideo] = useState(null);
  const [aiRecs, setAiRecs] = useState("");
  const [loadingRecs, setLoadingRecs] = useState(false);

  useEffect(() => {
    api.auth.me().then(setUser);
    const saved = localStorage.getItem("ll_bookmarks");
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  const toggleBookmark = (id) => {
    const updated = bookmarks.includes(id)
      ? bookmarks.filter((b) => b !== id)
      : [...bookmarks, id];
    setBookmarks(updated);
    localStorage.setItem("ll_bookmarks", JSON.stringify(updated));
    toast.success(
      bookmarks.includes(id)
        ? "Removed from Watch Later"
        : "Saved to Watch Later",
    );
  };

  const getAIRecs = async () => {
    setLoadingRecs(true);
    const res = await api.integrations.Core.InvokeLLM({
      prompt: `Recommend a personalized 7-day learning plan for a BTech student.
Career Goal: ${user?.career_goal || "Software Development"}
Branch: ${user?.branch || "CS/IT"}

From these available video topics: ${VIDEO_LIBRARY.map((v) => v.topic).join(", ")}

Suggest:
1. **Day 1-3**: Foundation videos to watch (be specific with topics)
2. **Day 4-5**: Intermediate content
3. **Day 6-7**: Advanced/Project building

Keep it under 200 words, use markdown, be specific and actionable.`,
    });
    setAiRecs(res);
    setLoadingRecs(false);
  };

  const filtered = VIDEO_LIBRARY.filter((v) => {
    const matchDomain = domain === "All" || v.domain === domain;
    const matchDiff = difficulty === "All" || v.difficulty === difficulty;
    const matchSearch =
      !search ||
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.topic.toLowerCase().includes(search.toLowerCase()) ||
      v.channel.toLowerCase().includes(search.toLowerCase());
    const matchBookmark = tab === "saved" ? bookmarks.includes(v.id) : true;
    return matchDomain && matchDiff && matchSearch && matchBookmark;
  });

  const TABS = [
    { id: "videos", label: "Video Library" },
    { id: "live", label: "Live Classes" },
    { id: "saved", label: `Watch Later (${bookmarks.length})` },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <VideoModal video={playingVideo} onClose={() => setPlayingVideo(null)} />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading text-2xl md:text-3xl font-bold">
          Live Learning 🎓
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Watch curated tutorials, join live sessions, and get AI-powered
          learning plans
        </p>
      </motion.div>

      {/* AI Recommendation Panel */}
      <div className="bg-gradient-to-r from-primary/10 via-card to-accent/5 border border-primary/20 rounded-2xl p-5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-sm">
                AI Learning Planner
              </h3>
              <p className="text-xs text-muted-foreground">
                Get a personalized 7-day video learning plan
              </p>
            </div>
          </div>
          <Button
            onClick={getAIRecs}
            disabled={loadingRecs}
            size="sm"
            className="rounded-xl h-8 text-xs shrink-0"
          >
            {loadingRecs ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
                Generating...
              </>
            ) : (
              "Generate My Plan ✨"
            )}
          </Button>
        </div>
        {aiRecs && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 overflow-hidden"
          >
            <ReactMarkdown
              className="text-xs prose prose-sm dark:prose-invert max-w-none [&>*:first-child]:mt-0"
              components={{
                h2: ({ children }) => (
                  <h2 className="text-xs font-bold mt-2 mb-1">{children}</h2>
                ),
                p: ({ children }) => (
                  <p className="text-xs text-muted-foreground leading-relaxed my-0.5">
                    {children}
                  </p>
                ),
                li: ({ children }) => (
                  <li className="text-xs text-muted-foreground list-disc">
                    {children}
                  </li>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-foreground">
                    {children}
                  </strong>
                ),
              }}
            >
              {aiRecs}
            </ReactMarkdown>
          </motion.div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-secondary p-1 rounded-xl w-fit overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${tab === t.id ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Live Classes Tab */}
      {tab === "live" && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            {LIVE_CLASSES.map((cls, i) => {
              const isFull = cls.enrolled >= cls.seats;
              return (
                <motion.div
                  key={cls.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DOMAIN_COLORS[cls.domain] || "bg-slate-100 text-slate-700"} mb-2 inline-block`}
                      >
                        {cls.domain}
                      </span>
                      <h3 className="font-heading font-semibold text-sm leading-snug">
                        {cls.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        by {cls.instructor}
                      </p>
                    </div>
                    {isFull && (
                      <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full shrink-0">
                        Full
                      </span>
                    )}
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {cls.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {cls.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {cls.enrolled}/{cls.seats}
                    </span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden mb-3">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(cls.enrolled / cls.seats) * 100}%` }}
                    />
                  </div>
                  <Button
                    disabled={isFull}
                    size="sm"
                    className="w-full rounded-xl h-8 text-xs"
                  >
                    {isFull ? "Class Full" : "Join Class →"}
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Video Library / Watch Later */}
      {(tab === "videos" || tab === "saved") && (
        <div className="space-y-4">
          {tab === "videos" && (
            <>
              <div className="flex gap-2 flex-col sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search videos, topics, channels..."
                    className="h-9 rounded-xl pl-8 text-sm"
                  />
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {DOMAINS.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDomain(d)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${domain === d ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/70"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 flex-wrap">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border transition-all ${difficulty === d ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </>
          )}

          {filtered.length === 0 ? (
            <div className="text-center py-14 text-muted-foreground">
              <Youtube className="h-10 w-10 mx-auto mb-3 opacity-20" />
              <p className="text-sm font-medium">
                {tab === "saved"
                  ? "No saved videos yet"
                  : "No videos match your filters"}
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((v) => (
                <VideoCard
                  key={v.id}
                  video={v}
                  bookmarked={bookmarks.includes(v.id)}
                  onBookmark={toggleBookmark}
                  onPlay={setPlayingVideo}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
