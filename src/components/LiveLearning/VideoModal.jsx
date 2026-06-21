import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function VideoModal({ video, onClose }) {
  if (!video) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          className="bg-card rounded-2xl overflow-hidden w-full max-w-4xl"
          onClick={(e) => e.stopPropagation()}
        >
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
              <p className="text-sm text-muted-foreground">
                {video.channel} · {video.duration} · {video.views} views
              </p>
            </div>
            <Button
              onClick={onClose}
              variant="outline"
              size="sm"
              className="rounded-xl h-8 text-xs shrink-0"
            >
              Close
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
