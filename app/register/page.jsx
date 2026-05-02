"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { pageTransitionVariants, pageTransitionTransition, staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";
import { FormInput, FormButton } from "@/components/FormComponents";
import PageTransition from "@/components/PageTransition";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Registration failed.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-purple-50 via-white to-indigo-50 px-4 py-12 flex items-center justify-center">
      <PageTransition>
        <motion.div
          variants={staggerContainerVariants}
          initial="initial"
          animate="animate"
          className="w-md"
        >
          {/* Card Container */}
          <motion.div
            variants={staggerItemVariants}
            transition={staggerItemTransition}
            className="rounded-2xl border border-slate-200 bg-white shadow-xl backdrop-blur-sm"
          >
            {/* Header */}
            <div className="border-b border-slate-200 bg-linear-to-r from-purple-600/5 to-indigo-600/5 px-8 py-6">
              <motion.div
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
              >
                <motion.h1
                  variants={staggerItemVariants}
                  transition={staggerItemTransition}
                  className="text-2xl font-bold text-slate-900"
                >
                  Create account
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={staggerItemTransition}
                  className="mt-1 text-sm text-slate-600"
                >
                  Start your learning journey today
                </motion.p>
              </motion.div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5 px-8 py-8">
              <motion.div
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
              >
                <FormInput
                  label="Full Name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  error={error && !formData.name ? "Name is required" : null}
                />
              </motion.div>

              <motion.div
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
              >
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  error={error && !formData.email ? "Email is required" : null}
                />
              </motion.div>

              <motion.div
                variants={staggerContainerVariants}
                initial="initial"
                animate="animate"
              >
                <FormInput
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  error={error && !formData.password ? "Password is required" : null}
                />
                <p className="mt-1.5 text-xs text-slate-500">Minimum 6 characters</p>
              </motion.div>

              {/* General Error */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg bg-rose-50 px-4 py-3 border border-rose-200"
                >
                  <p className="text-sm font-medium text-rose-800">{error}</p>
                </motion.div>
              )}

              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
              >
                <FormButton isLoading={loading} disabled={loading}>
                  {loading ? "Creating account..." : "Create Account"}
                </FormButton>
              </motion.div>
            </form>

            {/* Footer */}
            <motion.div
              variants={staggerItemVariants}
              transition={staggerItemTransition}
              className="border-t border-slate-200 px-8 py-5 text-center"
            >
              <p className="text-sm text-slate-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline transition"
                >
                  Sign in
                </Link>
              </p>
            </motion.div>
          </motion.div>

          {/* Security Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center text-xs text-slate-500"
          >
            <p>Your data is secure and encrypted</p>
          </motion.div>
        </motion.div>
      </PageTransition>
    </main>
  );
}
