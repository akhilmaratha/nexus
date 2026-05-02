"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userRes, courseRes] = await Promise.all([fetch("/api/auth/me"), fetch("/api/courses")]);
        const userData = await userRes.json();
        const courseData = await courseRes.json();

        if (userRes.ok) setUser(userData.user);
        if (courseRes.ok) setCourses(courseData.courses || []);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading your dashboard..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  const totalVideos = courses.reduce((sum, course) => sum + (course.videos?.length || 0), 0);
  const purchasedCourseIds = new Set((user?.purchasedCourses || []).map((courseId) => String(courseId)));
  const purchasedCourses = courses.filter((course) => purchasedCourseIds.has(String(course._id)));
  const lockedCourses = courses.filter((course) => !purchasedCourseIds.has(String(course._id)));

  const statCards = [
    { label: "Total Courses", value: courses.length, icon: "📚" },
    { label: "Purchased", value: purchasedCourses.length, icon: "✅" },
    { label: "Videos Available", value: totalVideos, icon: "🎬" },
    { label: "Your Role", value: user?.isAdmin ? "Admin" : "Student", icon: user?.isAdmin ? "⚙️" : "👤" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={user} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin={Boolean(user?.isAdmin)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <motion.div variants={staggerContainerVariants} initial="initial" animate="animate">
              <motion.div variants={staggerItemVariants} transition={staggerItemTransition} className="mb-8">
                <motion.h1 whileHover={{ x: 4 }} className="text-3xl font-bold text-slate-900 sm:text-4xl">
                  Welcome, {user?.name || "Student"}! 👋
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Track your progress and continue learning
                </motion.p>
              </motion.div>

              <motion.section
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
                className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
              >
                {statCards.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    variants={staggerItemVariants}
                    transition={{ ...staggerItemTransition, delay: idx * 0.05 }}
                    whileHover={{ y: -2 }}
                    className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{stat.label}</p>
                        <motion.p whileHover={{ scale: 1.05 }} className="mt-2 text-3xl font-bold text-slate-900">
                          {stat.value}
                        </motion.p>
                      </div>
                      <div className="text-3xl opacity-30 transition-opacity group-hover:opacity-50">{stat.icon}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.section>

              <motion.section variants={staggerItemVariants} transition={staggerItemTransition} className="mb-8">
                <div className="mb-6 flex items-center justify-between">
                  <motion.h2 whileHover={{ x: 4 }} className="text-xl font-bold text-slate-900 sm:text-2xl">
                    My Courses
                  </motion.h2>
                  <span className="text-sm font-semibold text-slate-500">{purchasedCourses.length} owned</span>
                </div>

                {purchasedCourses.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-slate-200 bg-white px-8 py-10 text-center shadow-sm"
                  >
                    <div className="mb-3 text-4xl">🔒</div>
                    <p className="font-medium text-slate-700">You have not purchased any course yet</p>
                    <p className="mt-1 text-sm text-slate-500">Buy a course to unlock lessons and track it here.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                    className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                  >
                    {purchasedCourses.map((course) => (
                      <CourseCard key={course._id} course={course} />
                    ))}
                  </motion.div>
                )}
              </motion.section>

              <motion.section variants={staggerItemVariants} transition={staggerItemTransition} className="mb-8">
                <div className="mb-6 flex items-center justify-between">
                  <motion.h2 whileHover={{ x: 4 }} className="text-xl font-bold text-slate-900 sm:text-2xl">
                    Locked Courses
                  </motion.h2>
                  {lockedCourses.length > 0 && (
                    <motion.a
                      whileHover={{ x: 4 }}
                      href="/courses"
                      className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                    >
                      Browse Courses →
                    </motion.a>
                  )}
                </div>

                {lockedCourses.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
                  >
                    <div className="mb-3 text-4xl">🎉</div>
                    <p className="font-medium text-slate-600">No locked courses right now</p>
                    <p className="mt-1 text-sm text-slate-500">You own all visible courses.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={staggerContainerVariants}
                    initial="initial"
                    animate="animate"
                    className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                  >
                    {lockedCourses.slice(0, 3).map((course) => (
                      <CourseCard key={course._id} course={course} />
                    ))}
                  </motion.div>
                )}
              </motion.section>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
