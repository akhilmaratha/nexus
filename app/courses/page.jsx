"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function CoursesPage() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, courseRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch("/api/courses"),
        ]);
        const userData = await userRes.json();
        const courseData = await courseRes.json();
        if (userRes.ok) setUser(userData.user);
        if (courseRes.ok) setCourses(courseData.courses || []);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading courses..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={user} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin={Boolean(user?.isAdmin)} />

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
                  All Courses
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Choose a course and start learning instantly
                </motion.p>
              </motion.div>

              {/* Search Bar */}
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="mb-8"
              >
                <div className="relative">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    placeholder="Search courses by title or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-lg border-2 border-slate-300 bg-white px-5 py-3 text-sm placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none transition-colors duration-200"
                  />
                  <svg
                    className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </motion.div>

              {/* Courses Grid or Empty State */}
              {filteredCourses.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
                >
                  <div className="text-4xl mb-3">🔍</div>
                  <p className="text-slate-600 font-medium">
                    {searchTerm ? "No courses found" : "No courses available"}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    {searchTerm
                      ? "Try a different search term"
                      : "Check back soon for new content"}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  variants={staggerContainerVariants}
                  initial="initial"
                  animate="animate"
                  className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filteredCourses.map((course) => (
                    <CourseCard key={course._id} course={course} />
                  ))}
                </motion.div>
              )}

              {/* Results Counter */}
              {filteredCourses.length > 0 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 text-sm text-slate-600"
                >
                  Showing {filteredCourses.length} of {courses.length} course{courses.length !== 1 ? "s" : ""}
                </motion.p>
              )}
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
