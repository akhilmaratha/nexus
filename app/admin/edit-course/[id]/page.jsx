"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { FormInput, FormTextarea, FormButton, FormFileInput } from "@/components/FormComponents";
import { staggerContainerVariants, staggerItemVariants, staggerItemTransition } from "@/lib/animations";

export default function EditCoursePage() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [currentThumbnailUrl, setCurrentThumbnailUrl] = useState("");
  const [currentThumbnailPublicId, setCurrentThumbnailPublicId] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`/api/courses?id=${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load course.");
        }

        const course = data.course;
        setTitle(course.title || "");
        setDescription(course.description || "");
        setPrice(String(course.price ?? ""));
        setCurrentThumbnailUrl(course.thumbnailUrl || "");
        setCurrentThumbnailPublicId(course.thumbnailPublicId || "");
        setThumbnailPreview(course.thumbnailUrl || "");
      } catch (fetchError) {
        setError(fetchError.message || "Failed to load course.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCourse();
    }
  }, [id]);

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0] || null;
    setThumbnailFile(file);

    if (!file) {
      setThumbnailPreview(currentThumbnailUrl || "");
      return;
    }

    setThumbnailPreview(URL.createObjectURL(file));
  };

  const uploadThumbnail = async () => {
    if (!thumbnailFile) {
      return {
        thumbnailUrl: currentThumbnailUrl,
        thumbnailPublicId: currentThumbnailPublicId,
      };
    }

    const uploadPayload = new FormData();
    uploadPayload.append("file", thumbnailFile);
    uploadPayload.append("mediaType", "image");

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: uploadPayload,
    });

    const uploadData = await uploadRes.json();
    if (!uploadRes.ok) {
      throw new Error(uploadData.message || "Failed to upload image.");
    }

    return {
      thumbnailUrl: uploadData.media?.url || "",
      thumbnailPublicId: uploadData.media?.publicId || "",
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const thumbnail = await uploadThumbnail();

      const response = await fetch(`/api/courses?id=${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price,
          thumbnailUrl: thumbnail.thumbnailUrl,
          thumbnailPublicId: thumbnail.thumbnailPublicId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to update course.");
      } else {
        setMessage("✅ Course updated successfully!");
        setCurrentThumbnailUrl(data.course?.thumbnailUrl || thumbnail.thumbnailUrl || "");
        setCurrentThumbnailPublicId(data.course?.thumbnailPublicId || thumbnail.thumbnailPublicId || "");
        setThumbnailFile(null);
        setThumbnailPreview(data.course?.thumbnailUrl || thumbnail.thumbnailUrl || "");
        setTimeout(() => router.push("/admin/manage-courses"), 900);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={{ name: "Admin" }} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="flex min-h-[50vh] items-center justify-center text-slate-600">Loading course...</div>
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
              className="max-w-2xl"
            >
              <motion.div variants={staggerItemVariants} transition={staggerItemTransition} className="mb-8">
                <motion.h1 whileHover={{ x: 4 }} className="text-3xl font-bold text-slate-900 sm:text-4xl">
                  Edit Course
                </motion.h1>
                <motion.p
                  variants={staggerItemVariants}
                  transition={{ ...staggerItemTransition, delay: 0.1 }}
                  className="mt-2 text-slate-600"
                >
                  Update course title, price, description, and thumbnail.
                </motion.p>
              </motion.div>

              <motion.div
                variants={staggerItemVariants}
                transition={staggerItemTransition}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div variants={staggerContainerVariants} initial="initial" animate="animate">
                    <FormInput
                      label="Course Title"
                      name="title"
                      type="text"
                      placeholder="e.g., Introduction to Web Development"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      error={error && !title ? "Course title is required" : null}
                    />
                  </motion.div>

                  <motion.div variants={staggerContainerVariants} initial="initial" animate="animate">
                    <FormFileInput
                      label="Course Thumbnail"
                      name="thumbnail"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={handleThumbnailChange}
                      helperText="Optional. JPG, PNG, WebP, or GIF up to 5MB."
                    />
                  </motion.div>

                  {thumbnailPreview && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative h-48 overflow-hidden rounded-lg border border-slate-200"
                    >
                      <Image
                        src={thumbnailPreview}
                        alt="Thumbnail preview"
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 672px"
                        className="object-cover"
                      />
                    </motion.div>
                  )}

                  <motion.div variants={staggerContainerVariants} initial="initial" animate="animate">
                    <FormInput
                      label="Course Price (INR)"
                      name="price"
                      type="number"
                      placeholder="e.g., 1999"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                      min={1}
                      step="1"
                      error={error && !price ? "Course price is required" : null}
                    />
                  </motion.div>

                  <motion.div variants={staggerContainerVariants} initial="initial" animate="animate">
                    <FormTextarea
                      label="Course Description"
                      name="description"
                      placeholder="Describe what students will learn in this course..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                      rows={5}
                      error={error && !description ? "Course description is required" : null}
                    />
                  </motion.div>

                  {message && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3"
                    >
                      <p className="text-sm font-medium text-emerald-800">{message}</p>
                    </motion.div>
                  )}

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3"
                    >
                      <p className="text-sm font-medium text-rose-800">{error}</p>
                    </motion.div>
                  )}

                  <motion.div variants={staggerItemVariants} transition={staggerItemTransition}>
                    <FormButton isLoading={submitting} disabled={submitting || !title || !description || !price}>
                      {submitting ? "Updating course..." : "Update Course"}
                    </FormButton>
                  </motion.div>
                </form>
              </motion.div>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
