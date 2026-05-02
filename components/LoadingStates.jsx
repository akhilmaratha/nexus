"use client";

import { motion } from "framer-motion";
import { spinnerVariants } from "@/lib/animations";

/**
 * LoadingSpinner - Smooth rotating spinner
 */
export function LoadingSpinner() {
  return (
    <motion.div
      variants={spinnerVariants}
      animate="animate"
      className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-indigo-600"
    />
  );
}

/**
 * LoadingPage - Full-page loading state
 */
export function LoadingPage({
  message = "Loading...",
  fullHeight = true,
}) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${fullHeight ? "min-h-screen" : "py-12"}`}>
      <LoadingSpinner />
      <p className="text-sm text-slate-600">{message}</p>
    </div>
  );
}

/**
 * CardSkeleton - Animated skeleton for course cards
 */
export function CardSkeleton() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="space-y-3">
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-1/2 rounded bg-slate-200" />
        <div className="mt-4 h-8 w-24 rounded bg-slate-200" />
      </div>
    </div>
  );
}

/**
 * StatsCardSkeleton - Skeleton for dashboard stat cards
 */
export function StatsCardSkeleton() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-3 w-20 rounded bg-slate-200" />
      <div className="mt-3 h-8 w-12 rounded bg-slate-200" />
    </div>
  );
}
