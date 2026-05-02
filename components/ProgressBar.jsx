"use client";

import { motion } from "framer-motion";

export function ProgressBar({ completed, total }) {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-700">Progress</span>
        <span className="text-sm font-semibold text-indigo-600">
          {completed}/{total}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
        />
      </div>
      <p className="text-xs text-slate-600">{Math.round(percentage)}% complete</p>
    </div>
  );
}

export default ProgressBar;
