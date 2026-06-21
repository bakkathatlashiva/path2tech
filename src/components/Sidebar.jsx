import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Map, FolderOpen, User, GraduationCap, Briefcase, FileText, MessageCircle, Target, BookOpen, Mic, X, ChevronRight, ChevronLeft, BarChart2, Sparkles, CheckSquare, Brain, StickyNote, ClipboardList, Code2, Trophy, Tv, Library, Shield, FileOutput } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/roadmap", label: "Roadmap", icon: Map },
    { path: "/my-roadmap", label: "My Roadmap", icon: Target },
    { path: "/projects", label: "Projects", icon: FolderOpen },
    { path: "/internships", label: "Internships", icon: Briefcase },
    { path: "/resume", label: "Resume Builder", icon: FileText },
    { path: "/chatbot", label: "AI Mentor", icon: MessageCircle },
    { path: "/live-learning", label: "Live Learning", icon: Tv },
    { path: "/notes-hub", label: "Notes Hub", icon: Library },
    { path: "/ai-planner", label: "AI Planner", icon: Sparkles },
    { path: "/daily-tasks", label: "Daily Tasks", icon: CheckSquare },
    { path: "/practice", label: "Practice Zone", icon: Brain },
    { path: "/notes", label: "Smart Notes", icon: StickyNote },
    { path: "/tracker", label: "App Tracker", icon: ClipboardList },
    { path: "/portfolio", label: "Portfolio", icon: Code2 },
    { path: "/quest", label: "Career Quest", icon: Trophy },
    { path: "/resume-templates", label: "Resume Templates", icon: FileOutput },
    { path: "/admin", label: "Admin Portal", icon: Shield },
    { path: "/analytics", label: "Analytics", icon: BarChart2 },
    { path: "/skill-gap", label: "Skill Gap", icon: Target },
    { path: "/mock-interview", label: "Mock Interview", icon: Mic },
    { path: "/resources", label: "Resources", icon: BookOpen },
    { path: "/profile", label: "Profile", icon: User },
];

export default function Sidebar({ onClose, collapsed, onToggleCollapse }) {
    const location = useLocation();

    return (
        <div className="h-full bg-card/90 backdrop-blur-xl border-r border-border/60 flex flex-col overflow-hidden shadow-2xl">
            {/* Logo */}
            <div className="px-4 py-4 flex items-center justify-between border-b border-border/60">
                <Link to="/" className={`flex items-center gap-3 group min-w-0 ${collapsed ? "justify-center" : ""}`} onClick={onClose}>
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md shadow-primary/25 group-hover:shadow-primary/40 transition-all group-hover:scale-105 shrink-0">
                        <GraduationCap className="h-[18px] w-[18px] text-white" />
                    </div>
                    {!collapsed && (
                        <div className="min-w-0">
                            <h1 className="font-heading font-bold text-base leading-tight">Path2Tech</h1>
                            <p className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">BTech Roadmap</p>
                        </div>
                    )}
                </Link>
                <div className="flex items-center gap-1">
                    <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                        <X className="h-4 w-4" />
                    </button>
                    <button onClick={onToggleCollapse} className="hidden lg:flex p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2 }}>
                            <ChevronLeft className="h-4 w-4" />
                        </motion.div>
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
                {!collapsed && <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Menu</p>}
                {navItems.map((item, index) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <motion.div
                            key={item.path}
                            initial={{ opacity: 0, x: -14 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.022, duration: 0.22, ease: "easeOut" }}
                        >
                            <Link
                                to={item.path}
                                onClick={onClose}
                                title={collapsed ? item.label : undefined}
                                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative ${isActive
                                        ? "text-primary-foreground"
                                        : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                                    } ${collapsed ? "justify-center" : ""}`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-primary/75 -z-10"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        style={{ boxShadow: "0 4px 18px -4px hsl(var(--primary)/0.45)" }}
                                    />
                                )}
                                <Icon className={`h-[17px] w-[17px] shrink-0 transition-all duration-200 ${isActive ? "" : "group-hover:scale-110 group-hover:text-primary"
                                    }`} />
                                {!collapsed && (
                                    <>
                                        <span className="flex-1">{item.label}</span>
                                        {isActive && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
                                    </>
                                )}
                            </Link>
                        </motion.div>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-3 border-t border-border">
                {!collapsed && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/50">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                            <GraduationCap className="h-3 w-3 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold truncate">Path2Tech</p>
                            <p className="text-[10px] text-muted-foreground">v2.0 · Premium</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}