import { motion } from "framer-motion";

export default function StatCard({ icon: Icon, label, value, color, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-all duration-300"
        >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-heading font-bold">{value}</p>
            <p className="text-xs text-muted-foreground font-medium mt-0.5">{label}</p>
        </motion.div>
    );
}