"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function ManageCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchCourses = async (showLoading = false) => {
    if (showLoading) setLoading(true);
    try {
      const response = await fetch("/api/courses");
      const data = await response.json();
      if (response.ok) {
        setCourses(data.courses || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this course? This action cannot be undone.");
    if (!confirmDelete) return;

    setDeletingId(id);
    try {
      const response = await fetch(`/api/courses?id=${id}`, { method: "DELETE" });
      if (response.ok) {
        setCourses((prev) => prev.filter((course) => course._id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={{ name: "Admin" }} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading courses..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={{ name: "Admin" }} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <motion.div
              variants={staggerContainerVariants}
              initial="initial"
              animate="animate"
            >
              {/* Header */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="mb-8"
              >
                <motion.h1
                  whileHover={{ x: 4 }}
                  className="text-3xl font-bold text-slate-900 sm:text-4xl"
                >
                  Manage Courses
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Delete outdated courses and keep your content fresh
                </motion.p>
              </motion.div>

              {/* Courses List */}
              {courses.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
                >
                  <div className="text-4xl mb-3">📚</div>
                  <p className="text-slate-600 font-medium">No courses yet</p>
                  <p className="text-sm text-slate-500 mt-1">Start by creating a new course</p>
                </motion.div>
              ) : (
                <motion.div
                  variants={staggerContainerVariants}
                  initial="initial"
                  animate="animate"
                  className="space-y-3"
                >
                  <div className="text-sm font-semibold text-slate-600 mb-3">
                    {courses.length} course{courses.length !== 1 ? "s" : ""} available
                  </div>
                  <AnimatePresence mode="popLayout">
                    {courses.map((course) => (
                      <motion.div
                        key={course._id}
                        variants={staggerItemVariants}
                        transition={staggerItemTransition}
                        initial={{ opacity: 0, x: -20 }}
                        exit={{ opacity: 0, x: -20 }}
                        layout
                        className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center justify-between gap-4">
                          {/* Course Info */}
                          <div className="flex-1 min-w-0">
                            <motion.h2
                              whileHover={{ color: "#4f46e5" }}
                              className="font-semibold text-slate-900 transition-colors duration-200 truncate"
                            >
                              {course.title}
                            </motion.h2>
                            <div className="mt-2 flex items-center gap-4 text-sm text-slate-600">
                              <span>📺 {course.videos?.length || 0} video{(course.videos?.length || 0) !== 1 ? "s" : ""}</span>
                              <span>📅 Created recently</span>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex shrink-0 gap-2">
                            <Link href={`/admin/edit-course/${course._id}`}>
                              <motion.span
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-700 hover:shadow-md"
                              >
                                Edit
                              </motion.span>
                            </Link>

                            <motion.button
                              onClick={() => handleDelete(course._id)}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              disabled={deletingId === course._id}
                              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                                deletingId === course._id
                                  ? "cursor-not-allowed bg-rose-200 text-rose-800"
                                  : "bg-rose-600 text-white hover:bg-rose-700 hover:shadow-md"
                              }`}
                            >
                              {deletingId === course._id ? "Deleting..." : "Delete"}
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Warning Box */}
              {courses.length > 0 && (
                <motion.div
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.2 }}
                  className="mt-6 rounded-lg bg-rose-50 border border-rose-200 p-4"
                >
                  <p className="text-sm text-rose-800">
                    <span className="font-semibold">⚠️ Warning:</span> Deleting a course is permanent and cannot be undone.
                    All associated videos will also be removed.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
