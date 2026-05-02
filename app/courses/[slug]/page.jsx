"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import VideoPlayer from "@/components/VideoPlayer";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";
import ProgressBar from "@/components/ProgressBar";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function CourseDetailPage() {
  const { slug } = useParams();
  const [user, setUser] = useState(null);
  const [course, setCourse] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(null);
  const [quizzes, setQuizzes] = useState([]);

  const hasAccess = Boolean(
    user?.isAdmin ||
      (course &&
        Array.isArray(user?.purchasedCourses) &&
        user.purchasedCourses.some((courseId) => String(courseId) === String(course._id)))
  );

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const [userRes, courseRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch(`/api/courses/${slug}`),
        ]);

        const userData = await userRes.json();
        const courseData = await courseRes.json();

        if (userRes.ok) setUser(userData.user);

        if (courseRes.ok) {
          setCourse(courseData.course);
          if (courseData.course?.videos?.length) {
            setActiveVideo(courseData.course.videos[0]);
          }

          if (userRes.ok && courseData.course) {
            const progressRes = await fetch(
              `/api/progress?courseId=${courseData.course._id}`
            );
            const progressData = await progressRes.json();
            if (progressRes.ok) {
              setProgress(progressData.progress);
            }

            const quizzesRes = await fetch(
              `/api/quiz?courseId=${courseData.course._id}`
            );
            const quizzesData = await quizzesRes.json();
            if (quizzesRes.ok) {
              setQuizzes(quizzesData.quizzes);
            }
          }
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadCourse();
    }
  }, [slug]);

  const videoList = useMemo(() => course?.videos || [], [course]);
  const videoCount = course?.videoCount ?? videoList.length;

  const markVideoComplete = async (videoId) => {
    if (!course || !user) return;

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: course._id,
          videoId,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setProgress(data.progress);
      }
    } catch (error) {
      console.error("Failed to mark video complete:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading course..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={user} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={Boolean(user?.isAdmin)} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-12 text-center"
            >
              <div className="mb-3 text-4xl">❌</div>
              <p className="font-medium text-slate-600">Course not found</p>
            </motion.div>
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
            <motion.div variants={staggerContainerVariants} initial="initial" animate="animate">
              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="mb-8 border-b border-slate-200 pb-6"
              >
                {course.thumbnailUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative mb-5 h-52 overflow-hidden rounded-xl border border-slate-200 sm:h-64"
                  >
                    <Image
                      src={course.thumbnailUrl}
                      alt={`${course.title} thumbnail`}
                      fill
                      sizes="(max-width: 640px) 100vw, 1024px"
                      className="object-cover"
                    />
                  </motion.div>
                )}

                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <motion.h1 whileHover={{ x: 4 }} className="text-3xl font-bold text-slate-900 sm:text-4xl">
                      {course.title}
                    </motion.h1>
                    <motion.p
                      variants={staggerItemVariants}
                      transition={{ ...staggerItemTransition, delay: 0.1 }}
                      className="mt-3 max-w-2xl leading-relaxed text-slate-600"
                    >
                      {course.description}
                    </motion.p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
                      {videoCount} video{videoCount !== 1 ? "s" : ""}
                    </div>
                    {hasAccess ? (
                      <div className="inline-block rounded-lg bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                        Purchased
                      </div>
                    ) : (
                      <>
                        <div className="inline-block rounded-lg bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                          INR {course.price}
                        </div>
                        <Link
                          href={`/courses/${course.slug}/payment`}
                          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                          Proceed to Payment
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>

              {hasAccess ? (
                <>
                  {progress && (
                    <motion.div
                      variants={staggerItemVariants}
                      transition={staggerItemTransition}
                      className="mb-6 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <ProgressBar completed={progress.completedCount} total={progress.totalCount} />
                    </motion.div>
                  )}

                  <motion.div
                    variants={staggerItemVariants}
                    transition={staggerItemTransition}
                    className="grid gap-6 lg:grid-cols-[2fr_1fr]"
                  >
                    <div>
                      <VideoPlayer video={activeVideo} />
                      {activeVideo && (
                        <motion.button
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          onClick={() => markVideoComplete(activeVideo._id)}
                          className="mt-4 w-full rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-700"
                        >
                          ✓ Mark as Complete
                        </motion.button>
                      )}
                    </div>

                    <motion.div
                      variants={staggerItemVariants}
                      transition={staggerItemTransition}
                      className="sticky top-20 h-fit max-h-[calc(100vh-120px)] space-y-6 overflow-y-auto"
                    >
                      <motion.div
                        variants={staggerItemVariants}
                        transition={staggerItemTransition}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                          📺 Course Videos
                        </h2>

                        {videoList.length === 0 ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-8 text-center"
                          >
                            <p className="text-sm text-slate-500">No videos added yet</p>
                          </motion.div>
                        ) : (
                          <motion.div
                            variants={staggerContainerVariants}
                            initial="initial"
                            animate="animate"
                            className="max-h-[calc(100vh-220px)] space-y-2 overflow-y-auto"
                          >
                            {videoList.map((video, idx) => {
                              const isCompleted = progress?.completedVideoIds?.some(
                                (id) => String(id) === String(video._id)
                              );
                              return (
                                <motion.button
                                  key={video._id}
                                  variants={staggerItemVariants}
                                  transition={staggerItemTransition}
                                  onClick={() => setActiveVideo(video)}
                                  whileHover={{ x: 4 }}
                                  className={`w-full rounded-lg border-2 px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                                    activeVideo?._id === video._id
                                      ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm"
                                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                                  }`}
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="mt-0.5 text-xs font-semibold text-slate-400">
                                      {isCompleted ? "✓" : idx + 1}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate">{video.title}</p>
                                    </div>
                                  </div>
                                </motion.button>
                              );
                            })}
                          </motion.div>
                        )}
                      </motion.div>

                      {quizzes.length > 0 && (
                        <motion.div
                          variants={staggerItemVariants}
                          transition={staggerItemTransition}
                          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                            📝 Quizzes
                          </h2>
                          <div className="space-y-2">
                            {quizzes.map((quiz) => (
                              <Link
                                key={quiz._id}
                                href={`/courses/${slug}/quiz/${quiz._id}`}
                                className="block rounded-lg border border-slate-200 bg-gradient-to-br from-purple-50 to-indigo-50 p-3 transition hover:border-purple-300 hover:shadow-md"
                              >
                                <p className="font-semibold text-slate-900">{quiz.title}</p>
                                <p className="text-xs text-slate-600">
                                  {quiz.totalMarks} marks • {quiz.passingPercentage}% to pass
                                </p>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                </>
              ) : (
                <motion.div
                  variants={staggerItemVariants}
                  transition={staggerItemTransition}
                  className="grid gap-6 lg:grid-cols-[2fr_1fr]"
                >
                  <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="rounded-2xl bg-linear-to-br from-indigo-600 to-purple-600 p-6 text-white">
                      <p className="text-sm font-semibold uppercase tracking-wider text-indigo-100">Premium Course</p>
                      <h2 className="mt-2 text-2xl font-bold">INR {course.price}</h2>
                      <p className="mt-2 text-sm text-indigo-100">Purchase this course to unlock videos and the full learning path.</p>
                    </div>

                    <div className="mt-6 space-y-4 text-sm text-slate-600">
                      <p>
                        You can view the course overview, but the lessons are locked until payment is completed.
                      </p>
                      <Link
                        href={`/courses/${course.slug}/payment`}
                        className="inline-flex rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
                      >
                        Buy Now
                      </Link>
                    </div>
                  </section>

                  <motion.div
                    variants={staggerItemVariants}
                    transition={staggerItemTransition}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                      What you get
                    </h2>
                    <ul className="space-y-3 text-sm text-slate-600">
                      <li>Unlock all course videos</li>
                      <li>Access from any device</li>
                      <li>Secure Razorpay checkout</li>
                    </ul>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}