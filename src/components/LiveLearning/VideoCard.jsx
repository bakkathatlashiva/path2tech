import { motion } from "framer-motion";
import { Play, Bookmark, BookmarkCheck } from "lucide-react";
import { DIFF_COLORS, DOMAIN_COLORS } from "@/lib/liveLearningData";

export default function VideoCard({ video, bookmarked, onBookmark, onPlay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-md transition-all group"
    >
      {/* Thumbnail */}
      <div
        className="relative aspect-video bg-secondary cursor-pointer"
        onClick={() => onPlay(video)}
      >
        <img
          src={`https://img.youtube.com/vi/${video.ytId}/mqdefault.jpg`}
          alt={video.title}
          className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
          <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
            <Play className="h-5 w-5 text-white ml-0.5" fill="white" />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </div>
      </div>
      {/* Info */}
      <div className="p-3">
        <div className="flex gap-1.5 mb-2 flex-wrap">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DIFF_COLORS[video.difficulty]}`}
          >
            {video.difficulty}
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DOMAIN_COLORS[video.domain] || "bg-slate-100 text-slate-700"}`}
          >
            {video.domain}
          </span>
        </div>
        <h3 className="font-semibold text-sm leading-snug line-clamp-2 mb-1">
          {video.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{video.channel}</span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">{video.views}</span>
            <button
              onClick={() => onBookmark(video.id)}
              className={`p-1 rounded-lg transition-colors ${bookmarked ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              {bookmarked ? (
                <BookmarkCheck className="h-3.5 w-3.5" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
