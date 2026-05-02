"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pageTransitionVariants, pageTransitionTransition } from "@/lib/animations";
import { LoadingSpinner } from "@/components/LoadingStates";

export default function VideoPlayer({ video }) {
  const [isLoading, setIsLoading] = useState(true);

  if (!video?.url) {
    return (
      <motion.div
        variants={pageTransitionVariants}
        initial="initial"
        animate="animate"
        transition={pageTransitionTransition}
        className="flex h-full min-h-100 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 sm:min-h-125"
      >
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center">
              <svg className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-slate-600">Select a video to start learning</p>
            <p className="mt-1 text-xs text-slate-500">Choose a video from the list on the right</p>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      transition={pageTransitionTransition}
      className="relative overflow-hidden rounded-xl border border-slate-200 bg-black shadow-lg"
    >
      {/* Loading Overlay */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/50"
        >
          <LoadingSpinner />
        </motion.div>
      )}

      {/* Video Player */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="relative"
      >
        <video
          src={video.url}
          controls
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          className="h-auto w-full bg-black sm:max-h-96"
        />
      </motion.div>

      {/* Video Info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent px-4 py-3"
      >
        <p className="text-sm font-medium text-white">{video.title}</p>
      </motion.div>
    </motion.div>
  );
}
