"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { FormInput, FormTextarea, FormSelect } from "@/components/FormComponents";

export default function CreateQuizPage() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [passingPercentage, setPassingPercentage] = useState(50);
  const [questions, setQuestions] = useState([
    {
      text: "",
      options: ["", "", "", ""],
      correctOption: 0,
      marks: 1,
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const res = await fetch("/api/courses");
        const data = await res.json();
        if (res.ok) {
          setCourses(data.courses || []);
        }
      } catch {
        setCourses([]);
      }
    };

    loadCourses();
  }, []);

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        text: "",
        options: ["", "", "", ""],
        correctOption: 0,
        marks: 1,
      },
    ]);
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!selectedCourse || !title || questions.some((q) => !q.text)) {
      setMessage("All fields are required");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: selectedCourse,
          title,
          description,
          passingPercentage,
          questions,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Quiz created successfully!");
        setTitle("");
        setDescription("");
        setQuestions([
          {
            text: "",
            options: ["", "", "", ""],
            correctOption: 0,
            marks: 1,
          },
        ]);
        setSelectedCourse("");
      } else {
        setMessage(data.message || "Failed to create quiz");
      }
    } catch (error) {
      setMessage("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={null} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin={true} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-2xl"
            >
              <h1 className="mb-8 text-3xl font-bold text-slate-900">Create Quiz</h1>

              <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
                <FormSelect
                  label="Select Course"
                  name="courseId"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  placeholder="Select a course..."
                  options={courses.map((course) => ({
                    label: course.title,
                    value: course._id,
                  }))}
                />

                <FormInput
                  label="Quiz Title"
                  name="title"
                  placeholder="e.g., Chapter 1 Quiz"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <FormTextarea
                  label="Description (Optional)"
                  placeholder="Describe the quiz..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />

                <div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Passing Percentage: {passingPercentage}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={passingPercentage}
                    onChange={(e) => setPassingPercentage(Number(e.target.value))}
                    className="mt-2 w-full"
                  />
                </div>

                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-slate-900">Questions</h2>

                  {questions.map((question, qIndex) => (
                    <motion.div
                      key={qIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex justify-between">
                        <h3 className="font-semibold text-slate-900">Question {qIndex + 1}</h3>
                        {questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeQuestion(qIndex)}
                            className="text-sm text-rose-600 hover:text-rose-700"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <FormTextarea
                        label="Question Text"
                        placeholder="Enter question..."
                        value={question.text}
                        onChange={(e) =>
                          handleQuestionChange(qIndex, "text", e.target.value)
                        }
                        rows={2}
                      />

                      <div>
                        <label className="block text-sm font-semibold text-slate-700">Marks</label>
                        <input
                          type="number"
                          min="1"
                          value={question.marks}
                          onChange={(e) =>
                            handleQuestionChange(qIndex, "marks", Number(e.target.value))
                          }
                          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">
                          Options
                        </label>
                        {question.options.map((option, oIndex) => (
                          <div key={oIndex} className="flex gap-2">
                            <input
                              type="text"
                              placeholder={`Option ${oIndex + 1}`}
                              value={option}
                              onChange={(e) =>
                                handleOptionChange(qIndex, oIndex, e.target.value)
                              }
                              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                            />
                            <label className="flex items-center gap-2 whitespace-nowrap">
                              <input
                                type="radio"
                                name={`correct-${qIndex}`}
                                checked={question.correctOption === oIndex}
                                onChange={() =>
                                  handleQuestionChange(qIndex, "correctOption", oIndex)
                                }
                              />
                              <span className="text-xs text-slate-600">Correct</span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}

                  <button
                    type="button"
                    onClick={addQuestion}
                    className="rounded-lg border-2 border-dashed border-indigo-300 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
                  >
                    + Add Question
                  </button>
                </div>

                {message && (
                  <div
                    className={`rounded-lg px-4 py-3 text-sm font-medium ${
                      message.includes("successfully")
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border border-rose-200 bg-rose-50 text-rose-800"
                    }`}
                  >
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  {loading ? "Creating..." : "Create Quiz"}
                </button>
              </form>
            </motion.div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
