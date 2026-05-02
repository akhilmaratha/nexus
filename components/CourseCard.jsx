"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function CourseCard({ course }) {
  const videoCount = course.videos?.length || 0;
  const courseSlug = course.slug || course._id;
  const coursePrice = typeof course.price === "number" ? course.price : Number(course.price || 0);

  return (
    <motion.article
      variants={staggerItemVariants}
      transition={staggerItemTransition}
      whileHover="hover"
      whileTap="tap"
      initial="initial"
      animate="animate"
      className="group cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
    >
      {/* Course Header */}
      <div className="relative h-40 overflow-hidden bg-neutral-100">
        {course.thumbnailUrl ? (
          <Image
            src={course.thumbnailUrl}
            alt={`${course.title} thumbnail`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <>
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600/30">{course.title.charAt(0)}</div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card Content */}
      <div className="relative p-5">
        {/* Title */}
        <motion.h3
          whileHover={{ color: "#2563eb" }}
          className="text-lg font-semibold text-neutral-900 transition-colors duration-200"
        >
          {course.title}
        </motion.h3>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
          className="mt-2 line-clamp-3 text-sm text-neutral-600 transition-opacity duration-200"
        >
          {course.description}
        </motion.p>

        {/* Metadata */}
        <motion.div
          initial={{ opacity: 0.6 }}
          whileHover={{ opacity: 1 }}
          className="mt-4 flex items-center justify-between transition-opacity duration-200"
        >
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Videos</p>
            <motion.p
              whileHover={{ scale: 1.03 }}
              className="text-lg font-bold text-blue-600"
            >
              {videoCount}
            </motion.p>
          </div>

          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Price</p>
            <p className="text-lg font-bold text-neutral-900">
              {coursePrice > 0 ? `INR ${coursePrice}` : "Free"}
            </p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 flex gap-2"
        >
          <Link href={`/courses/${courseSlug}`} className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
            >
              {coursePrice > 0 ? "View Details" : "Open Course"}
            </motion.button>
          </Link>

          {coursePrice > 0 && (
            <Link href={`/courses/${courseSlug}/payment`} className="flex-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-lg border border-blue-600 py-2.5 text-sm font-semibold text-blue-600 transition-colors duration-200 hover:bg-blue-50"
              >
                Buy Now
              </motion.button>
            </Link>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
