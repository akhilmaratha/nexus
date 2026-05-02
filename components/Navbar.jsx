"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { navbarVariants, navbarTransition, linkHoverVariants, buttonVariants } from "@/lib/animations";

const links = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Courses", href: "/courses" },
  { label: "Admin", href: "/admin" },
];

export default function Navbar({ user }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(user);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  useEffect(() => {
    if (!toastMessage) return;
    const timeout = setTimeout(() => setToastMessage(""), 2500);
    return () => clearTimeout(timeout);
  }, [toastMessage]);

  const showToast = (message) => {
    setToastMessage(message);
  };

  const handleLogout = async () => {
    const response = await fetch("/api/auth/logout", { method: "POST" });

    if (!response.ok) {
      showToast("Logout failed. Please try again.");
      return;
    }

    setCurrentUser(null);
    showToast("Logout successful.");

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("auth-changed"));
    }

    setTimeout(() => {
      router.push("/login");
    }, 800);
  };

  return (
    <motion.header
      variants={navbarVariants}
      initial="initial"
      animate="animate"
      transition={navbarTransition}
      className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link href="/dashboard" className="text-xl font-bold text-slate-900 transition hover:text-indigo-600">
            Nexus
          </Link>
        </motion.div>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 sm:flex">
          {links.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <motion.div
                key={item.href}
                variants={linkHoverVariants}
                initial="initial"
                whileHover="hover"
              >
                <Link
                  href={item.href}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-indigo-600"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* User Section */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="hidden text-sm text-slate-600 sm:block"
          >
            <span className="font-medium">{currentUser?.name || "Student"}</span>
          </motion.div>
          <motion.button
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            onClick={handleLogout}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-all shadow-sm hover:bg-rose-700 hover:shadow-md"
          >
            Logout
          </motion.button>
        </div>
      </nav>

      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          className="fixed right-4 top-4 z-60 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 shadow-lg"
        >
          {toastMessage}
        </motion.div>
      )}
    </motion.header>
  );
}
