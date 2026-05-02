"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-checkout-script")) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.id = "razorpay-checkout-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CoursePaymentPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const hasAccess = Boolean(
    user?.isAdmin ||
      (course &&
        Array.isArray(user?.purchasedCourses) &&
        user.purchasedCourses.some((courseId) => String(courseId) === String(course._id)))
  );

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userRes, courseRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch(`/api/courses/${slug}`),
        ]);

        const userData = await userRes.json();
        const courseData = await courseRes.json();

        if (userRes.ok && userData.user) {
          setUser(userData.user);
        }

        if (courseRes.ok) {
          setCourse(courseData.course);
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadData();
    }
  }, [slug]);

  const handlePay = async () => {
    setError("");

    if (!user) {
      router.push(`/login?next=/courses/${slug}/payment`);
      return;
    }

    if (hasAccess) {
      router.push(`/courses/${slug}`);
      return;
    }

    setProcessing(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Razorpay checkout script failed to load.");
      }

      const orderRes = await fetch("/api/payments/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.message || "Failed to create order.");
      }

      const options = {
        key: orderData.razorpayKeyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Nexus",
        description: course.title,
        order_id: orderData.order.id,
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#4f46e5",
        },
        handler: async (response) => {
          const verifyRes = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              slug,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyRes.json();
          if (!verifyRes.ok) {
            throw new Error(verifyData.message || "Payment verification failed.");
          }

          router.push(`/courses/${course.slug}?payment=success`);
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", (response) => {
        setError(response.error?.description || "Payment failed.");
      });
      razorpay.open();
    } catch (err) {
      setError(err.message || "Something went wrong while opening checkout.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading payment details..." fullHeight={false} />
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-medium text-slate-700">Course not found</p>
              <Link href="/courses" className="mt-3 inline-block text-sm font-semibold text-indigo-600">
                Back to courses
              </Link>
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
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Payment Details</h1>
                <p className="mt-2 text-slate-600">Review the course and complete secure payment with Razorpay.</p>
              </div>

              {hasAccess && (
                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  You already own this course. No payment is required.
                </div>
              )}

              <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  {course.thumbnailUrl && (
                    <div className="relative mb-5 h-52 w-full overflow-hidden rounded-xl">
                      <Image
                        src={course.thumbnailUrl}
                        alt={`${course.title} thumbnail`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{course.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.description}</p>
                    </div>
                    <div className="rounded-xl bg-indigo-50 px-4 py-3 text-right">
                      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Price</p>
                      <p className="text-2xl font-bold text-indigo-700">INR {course.price}</p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-900">Secure checkout</p>
                      <p className="mt-1 text-sm text-slate-600">Pay through Razorpay using cards, UPI, netbanking, or wallet.</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-900">Instant access</p>
                      <p className="mt-1 text-sm text-slate-600">You can redirect to the course page after successful payment verification.</p>
                    </div>
                  </div>

                  {error && (
                    <div className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
                      {error}
                    </div>
                  )}
                </section>

                <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Order Summary</p>
                  <div className="mt-4 space-y-3 text-sm text-slate-600">
                    <div className="flex items-center justify-between">
                      <span>Course</span>
                      <span className="font-medium text-slate-900">{course.title}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Total</span>
                      <span className="text-lg font-bold text-slate-900">INR {course.price}</span>
                    </div>
                  </div>

                  {!hasAccess ? (
                    <button
                      type="button"
                      onClick={handlePay}
                      disabled={processing}
                      className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {processing ? "Opening Razorpay..." : "Pay Now"}
                    </button>
                  ) : (
                    <Link
                      href={`/courses/${course.slug}`}
                      className="mt-6 inline-flex w-full justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      Go to Course
                    </Link>
                  )}

                  <p className="mt-4 text-xs leading-relaxed text-slate-500">
                    By proceeding, you agree to complete payment before accessing the full course content.
                  </p>
                </aside>
              </div>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}