"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

const adminCards = [
  {
    title: "Create Course",
    description: "Add new course with title and description",
    href: "/admin/create-course",
    icon: "➕",
    color: "from-blue-600 to-blue-700",
  },
  {
    title: "Upload Video",
    description: "Attach video links to existing courses",
    href: "/admin/upload-video",
    icon: "🎥",
    color: "from-purple-600 to-purple-700",
  },
  {
    title: "Manage Courses",
    description: "Review all courses and delete outdated content",
    href: "/admin/manage-courses",
    icon: "📊",
    color: "from-indigo-600 to-indigo-700",
    spanCols: true,
  },
];

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch("/api/auth/me");
      const data = await response.json();
      if (response.ok) setUser(data.user);
      setLoading(false);
    };

    fetchUser();
  }, []);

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
                  Admin Dashboard
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Create and manage your learning content
                </motion.p>
              </motion.div>

              {/* Admin Cards Grid */}
              <motion.div
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {adminCards.map((card) => (
                  <motion.div
                    key={card.href}
                    variants={staggerItemVariants}
                    transition={staggerItemTransition}
                    className={`group ${card.spanCols ? "sm:col-span-2 lg:col-span-3" : ""}`}
                  >
                    <Link href={card.href}>
                      <motion.div
                        whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                        whileTap={{ scale: 0.98 }}
                        className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 cursor-pointer"
                      >
                        {/* Background Gradient */}
                        <div
                          className={`absolute top-0 right-0 h-40 w-40 -translate-y-1/2 translate-x-1/2 rounded-full bg-linear-to-br ${card.color} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-10`}
                        />

                        {/* Content */}
                        <div className="relative z-10">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.2 }}
                            className="mb-4 inline-block text-4xl"
                          >
                            {card.icon}
                          </motion.div>

                          <motion.h2
                            whileHover={{ color: "#4f46e5" }}
                            className="text-lg font-bold text-slate-900 transition-colors duration-200"
                          >
                            {card.title}
                          </motion.h2>

                          <motion.p
                            initial={{ opacity: 0.7 }}
                            whileHover={{ opacity: 1 }}
                            className="mt-2 text-sm text-slate-600 transition-opacity duration-200"
                          >
                            {card.description}
                          </motion.p>

                          <motion.div
                            initial={{ opacity: 0, x: -4 }}
                            whileHover={{ opacity: 1, x: 0 }}
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-all"
                          >
                            Open <span>→</span>
                          </motion.div>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
