import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Briefcase, DollarSign, ExternalLink, Bookmark } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const internships = [
    { id: 1, company: "Google", role: "Frontend Developer Intern", location: "Remote", stipend: "₹80,000/mo", type: "Web Dev", logo: "G", color: "bg-blue-500", applyLink: "#" },
    { id: 2, company: "Microsoft", role: "Software Engineer Intern", location: "Onsite", stipend: "₹1,00,000/mo", type: "Web Dev", logo: "M", color: "bg-green-600", applyLink: "#" },
    { id: 3, company: "Amazon", role: "ML Engineer Intern", location: "Remote", stipend: "₹90,000/mo", type: "AI", logo: "A", color: "bg-orange-500", applyLink: "#" },
    { id: 4, company: "Flipkart", role: "Data Science Intern", location: "Onsite", stipend: "₹60,000/mo", type: "AI", logo: "F", color: "bg-blue-700", applyLink: "#" },
    { id: 5, company: "Infosys", role: "Core Java Developer Intern", location: "Onsite", stipend: "₹25,000/mo", type: "Core", logo: "I", color: "bg-indigo-600", applyLink: "#" },
    { id: 6, company: "Razorpay", role: "Full Stack Developer Intern", location: "Remote", stipend: "₹70,000/mo", type: "Web Dev", logo: "R", color: "bg-blue-800", applyLink: "#" },
    { id: 7, company: "NVIDIA", role: "AI Research Intern", location: "Remote", stipend: "₹1,20,000/mo", type: "AI", logo: "N", color: "bg-green-700", applyLink: "#" },
    { id: 8, company: "Tata Steel", role: "Mechanical Engineering Intern", location: "Onsite", stipend: "₹20,000/mo", type: "Core", logo: "T", color: "bg-slate-600", applyLink: "#" },
    { id: 9, company: "Zomato", role: "React Native Developer Intern", location: "Remote", stipend: "₹50,000/mo", type: "Web Dev", logo: "Z", color: "bg-red-500", applyLink: "#" },
    { id: 10, company: "Swiggy", role: "Backend Engineer Intern", location: "Onsite", stipend: "₹55,000/mo", type: "Web Dev", logo: "S", color: "bg-orange-600", applyLink: "#" },
    { id: 11, company: "Samsung R&D", role: "IoT Engineer Intern", location: "Onsite", stipend: "₹35,000/mo", type: "Core", logo: "S", color: "bg-blue-600", applyLink: "#" },
    { id: 12, company: "Hugging Face", role: "NLP Research Intern", location: "Remote", stipend: "₹85,000/mo", type: "AI", logo: "H", color: "bg-yellow-600", applyLink: "#" },
];

const ROLE_FILTERS = ["All", "Web Dev", "AI", "Core"];
const LOCATION_FILTERS = ["All", "Remote", "Onsite"];

export default function Internships() {
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [locationFilter, setLocationFilter] = useState("All");
    const [bookmarked, setBookmarked] = useState(new Set());

    const filtered = internships.filter((i) => {
        const matchSearch =
            i.company.toLowerCase().includes(search.toLowerCase()) ||
            i.role.toLowerCase().includes(search.toLowerCase());
        const matchRole = roleFilter === "All" || i.type === roleFilter;
        const matchLocation = locationFilter === "All" || i.location === locationFilter;
        return matchSearch && matchRole && matchLocation;
    });

    const toggleBookmark = (id) => {
        setBookmarked((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-heading text-2xl md:text-3xl font-bold">Internships</h1>
                <p className="text-muted-foreground mt-1 text-sm">{filtered.length} opportunities available</p>
            </motion.div>

            {/* Search and Filters */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card border border-border rounded-2xl p-5 space-y-4"
            >
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by company or role..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 h-11 rounded-xl"
                    />
                </div>
                <div className="flex flex-wrap gap-3">
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Role</p>
                        <div className="flex gap-2 flex-wrap">
                            {ROLE_FILTERS.map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setRoleFilter(f)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${roleFilter === f
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                        }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Location</p>
                        <div className="flex gap-2 flex-wrap">
                            {LOCATION_FILTERS.map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setLocationFilter(f)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${locationFilter === f
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                        }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Internship Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group flex flex-col"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-white font-bold text-sm shadow`}>
                                    {item.logo}
                                </div>
                                <div>
                                    <h3 className="font-heading font-semibold text-sm group-hover:text-primary transition-colors">
                                        {item.company}
                                    </h3>
                                    <p className="text-xs text-muted-foreground">{item.type}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => toggleBookmark(item.id)}
                                className={`p-1.5 rounded-lg transition-colors ${bookmarked.has(item.id) ? "text-primary bg-primary/10" : "text-muted-foreground hover:bg-secondary"
                                    }`}
                            >
                                <Bookmark className="h-4 w-4" fill={bookmarked.has(item.id) ? "currentColor" : "none"} />
                            </button>
                        </div>

                        <p className="text-sm font-semibold mb-3 leading-snug">{item.role}</p>

                        <div className="space-y-2 mb-4 flex-1">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <MapPin className="h-3.5 w-3.5" />
                                <span>{item.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <DollarSign className="h-3.5 w-3.5" />
                                <span>{item.stipend}</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <Badge
                                variant="secondary"
                                className={`text-[10px] font-semibold ${item.location === "Remote"
                                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                                        : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                    }`}
                            >
                                {item.location}
                            </Badge>
                            <a href={item.applyLink} target="_blank" rel="noreferrer">
                                <Button size="sm" className="rounded-xl text-xs h-8 px-4">
                                    Apply <ExternalLink className="h-3 w-3 ml-1" />
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                    <Briefcase className="h-10 w-10 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No internships found</p>
                    <p className="text-sm">Try adjusting your filters</p>
                </div>
            )}
        </div>
    );
}