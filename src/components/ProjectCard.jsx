import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const difficultyColors = {
    "Easy": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    "Medium": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    "Hard": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function ProjectCard({ project, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group"
        >
            <div className="flex items-center gap-2 mb-3">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${difficultyColors[project.difficulty] || ""}`}>
                    {project.difficulty}
                </span>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {project.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="text-[10px] font-medium">
                        {t}
                    </Badge>
                ))}
            </div>
        </motion.div>
    );
}