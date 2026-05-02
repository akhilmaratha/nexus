"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import LandingNavbar from "@/components/LandingNavbar";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import StatisticsSection from "@/components/StatisticsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingPlans from "@/components/PricingPlans";
import FAQAccordion from "@/components/FAQAccordion";
import BlogPreview from "@/components/BlogPreview";
import { GraduationCap, ShieldCheck, LineChart, Clock3 } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const features = [
  {
    icon: GraduationCap,
    title: "Structured Learning Paths",
    description: "Follow clear, step-by-step tracks designed to build practical skills with confidence.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Course Quality",
    description: "All courses are reviewed for clarity, relevance, and real-world outcomes.",
  },
  {
    icon: LineChart,
    title: "Progress That You Can Track",
    description: "Measure milestones with transparent dashboards and actionable insights.",
  },
  {
    icon: Clock3,
    title: "Flexible Learning Schedule",
    description: "Learn on your own time across desktop and mobile without losing momentum.",
  },
];

export default function Home() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [userRes, coursesRes] = await Promise.all([fetch("/api/auth/me"), fetch("/api/courses")]);
        const userData = await userRes.json();
        const coursesData = await coursesRes.json();

        if (userRes.ok && userData.user) {
          setUser(userData.user);
        }

        if (coursesRes.ok) {
          setCourses(coursesData.courses || []);
        }
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const featuredCourses = courses;

  return (
    <main className="min-h-screen bg-white">
      <LandingNavbar user={user} onLogout={() => setUser(null)} />

      <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="pointer-events-none absolute -right-28 top-16 h-72 w-72 rounded-full border border-neutral-200" />
        <div className="pointer-events-none absolute -left-24 top-40 h-52 w-52 rounded-full border border-neutral-200" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-5 text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl lg:text-6xl"
              >
                Learn Better With
                <br />
                Nexus Learning Platform
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="mx-auto max-w-2xl text-lg text-neutral-600 sm:text-xl"
              >
                Build job-ready skills through guided courses, practical projects, and measurable progress from day one.
              </motion.p>

              {user && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                >
                  Signed in as {user.name}
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Start Learning
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/courses"
                className="rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
              >
                Explore Courses
              </Link>
            </motion.div>
            {user?.isAdmin && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/admin/create-course"
                  className="rounded-lg border border-neutral-900 px-6 py-3 font-semibold text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
                >
                  Create Course
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <StatisticsSection />

      <section id="courses" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-neutral-900 sm:text-4xl">Featured Courses</h2>
            <p className="mx-auto max-w-2xl text-lg text-neutral-600">
              Discover curated courses built to help you make consistent progress.
            </p>
          </motion.div>

          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-12 text-center text-neutral-600"
            >
              Loading courses...
            </motion.div>
          ) : featuredCourses.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {featuredCourses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-8 py-12 text-center"
            >
              <p className="font-medium text-neutral-700">No courses created yet</p>
              <p className="mt-1 text-sm text-neutral-500">Admin-created courses will appear here automatically.</p>
            </motion.div>
          )}

          {courses.length > 4 && (
            <div className="mt-6 text-center">
              <Link href="/courses" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                View all {courses.length} courses →
              </Link>
            </div>
          )}
        </div>
      </section>

      <section id="features" className="bg-neutral-50 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-neutral-900 sm:text-4xl">Why Choose Nexus</h2>
            <p className="mx-auto max-w-2xl text-lg text-neutral-600">
              A focused learning experience built for reliability, outcomes, and long-term growth.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="mb-4 inline-block rounded-lg bg-neutral-100 p-3"
                  >
                    <IconComponent size={24} className="text-neutral-700" />
                  </motion.div>
                  <h3 className="mb-2 text-lg font-semibold text-neutral-900">{feature.title}</h3>
                  <p className="text-neutral-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />
      <PricingPlans />
      <FAQAccordion />
      <BlogPreview />

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-neutral-200 bg-neutral-50 px-6 py-12 text-center sm:px-12 sm:py-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="mb-4 text-3xl font-bold text-neutral-900 sm:text-4xl"
            >
              Ready to Start Your Next Skill Journey?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="mx-auto mb-8 max-w-2xl text-lg text-neutral-600"
            >
              Join thousands of learners who trust Nexus for structured, practical, and career-focused learning.
            </motion.p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/register"
                className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Get Started Free
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
