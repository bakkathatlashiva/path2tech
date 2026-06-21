import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";

const categoryColors = {
    "Basics": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    "Academics": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    "Problem Solving": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    "Tools": "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
    "Soft Skills": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
    "Mini Project": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    "DSA": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    "Frontend": "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    "Backend": "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400",
    "Project": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    "Internship Prep": "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
    "ML": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
    "Core": "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
    "Security": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function SkillItem({ skill, completed, onToggle, index }) {
    const colorClass = categoryColors[skill.category] || "bg-secondary text-secondary-foreground";

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03, duration: 0.3 }}
            className={`group flex items-start gap-4 p-4 rounded-xl border transition-all duration-200 cursor-pointer ${completed
                    ? "bg-primary/5 border-primary/20"
                    : "bg-card border-border hover:border-primary/30 hover:shadow-sm"
                }`}
            onClick={onToggle}
        >
            <Checkbox
                checked={completed}
                onCheckedChange={onToggle}
                className="mt-0.5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                onClick={(e) => e.stopPropagation()}
            />
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${colorClass}`}>
                        {skill.category}
                    </span>
                </div>
                <h4 className={`text-sm font-semibold leading-snug ${completed ? "line-through text-muted-foreground" : ""}`}>
                    {skill.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{skill.description}</p>
            </div>
        </motion.div>
    );
}