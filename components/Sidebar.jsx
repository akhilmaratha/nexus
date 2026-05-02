"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { sidebarVariants, sidebarTransition, staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

const studentItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "All Courses", href: "/courses" },
];

const adminItems = [
  { label: "Admin Home", href: "/admin" },
  { label: "Create Course", href: "/admin/create-course" },
  { label: "Upload Video", href: "/admin/upload-video" },
  { label: "Create Quiz", href: "/admin/create-quiz" },
  { label: "Manage Courses", href: "/admin/manage-courses" },
];

export default function Sidebar({ isAdmin }) {
  const pathname = usePathname();

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={sidebarTransition}
      className="hidden w-64 border-r border-slate-200 bg-white p-6 shadow-sm lg:block"
    >
      {/* Student Section */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
      >
        <motion.p
          variants={staggerItemVariants}
          transition={staggerItemTransition}
          className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500 px-2"
        >
          Student
        </motion.p>
        <motion.div
          variants={staggerContainerVariants}
          initial="initial"
          animate="animate"
          className="space-y-2"
        >
          {studentItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <motion.div
                key={item.href}
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                whileHover={{ x: 4 }}
              >
                <Link
                  href={item.href}
                  className={`relative block rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="sidebar-active-student"
                      className="absolute inset-0 -z-10 rounded-lg bg-indigo-600"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                  {item.label}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Admin Section */}
      {isAdmin && (
        <motion.div
          variants={staggerContainerVariants}
          initial="initial"
          animate="animate"
          className="mt-8 border-t border-slate-200 pt-6"
        >
          <motion.p
            variants={staggerItemVariants}
            transition={staggerItemTransition}
            className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500 px-2"
          >
            Admin Tools
          </motion.p>
          <motion.div
            variants={staggerContainerVariants}
            initial="initial"
            animate="animate"
            className="space-y-2"
          >
            {adminItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <motion.div
                  key={item.href}
                  variants={staggerItemVariants}
                  transition={staggerItemTransition}
                  whileHover={{ x: 4 }}
                >
                  <Link
                    href={item.href}
                    className={`relative block rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-purple-600 text-white shadow-md"
                        : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="sidebar-active-admin"
                        className="absolute inset-0 -z-10 rounded-lg bg-purple-600"
                        transition={{ duration: 0.25 }}
                      />
                    )}
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      )}
    </motion.aside>
  );
}
