"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export function QuizInterface({ quizId, courseSlug }) {
  const router = useRouter();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await fetch(`/api/quiz/${quizId}`);
        const data = await res.json();
        if (res.ok) {
          setQuiz(data.quiz);
          const initialAnswers = {};
          data.quiz.questions.forEach((q) => {
            initialAnswers[String(q.questionId)] = null;
          });
          setAnswers(initialAnswers);
        }
      } finally {
        setLoading(false);
      }
    };

    if (quizId) {
      fetchQuiz();
    }
  }, [quizId]);

  const handleSelectAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [String(questionId)]: optionIndex,
    }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);

    const submissionAnswers = Object.entries(answers).map(([qId, selectedOption]) => ({
      questionId: qId,
      selectedOption,
    }));

    const timeTaken = Math.round((Date.now() - startTime) / 1000);

    try {
      const res = await fetch(`/api/quiz/${quizId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: submissionAnswers,
          timeTaken,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult({
          score: data.attempt.score,
          totalScore: data.attempt.totalScore,
          percentage: data.attempt.percentage,
          isPassed: data.attempt.isPassed,
          timeTaken: data.attempt.timeTaken,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center text-slate-600">Loading quiz...</div>;
  }

  if (!quiz) {
    return <div className="text-center text-slate-600">Quiz not found</div>;
  }

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-xl border-2 border-slate-200 bg-white p-6 text-center"
      >
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Quiz Complete!</h2>

        <div className="mb-6 space-y-2">
          <div className="text-4xl font-bold text-indigo-600">{result.percentage}%</div>
          <p className="text-slate-600">
            {result.score}/{result.totalScore} marks
          </p>
          <p
            className={`text-lg font-semibold ${
              result.isPassed ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {result.isPassed ? "✓ Passed" : "✗ Not Passed"}
          </p>
          {result.timeTaken > 0 && (
            <p className="text-sm text-slate-600">
              Time taken: {Math.round(result.timeTaken / 60)}m {result.timeTaken % 60}s
            </p>
          )}
        </div>

        <button
          onClick={() => router.push(`/courses/${courseSlug}`)}
          className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700"
        >
          Back to Course
        </button>
      </motion.div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const currentAnswer = answers[String(currentQuestion.questionId)];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">{quiz.title}</h2>
        <span className="text-sm text-slate-600">
          Question {currentQuestionIndex + 1}/{quiz.questions.length}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{
            width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%`,
          }}
        />
      </div>

      <motion.div
        key={currentQuestionIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div>
          <p className="mb-2 font-semibold text-slate-900">{currentQuestion.text}</p>
          <p className="text-xs text-slate-600">Marks: {currentQuestion.marks}</p>
        </div>

        <div className="space-y-2">
          {currentQuestion.options.map((option, optionIndex) => (
            <label
              key={optionIndex}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border-2 p-3 transition ${
                currentAnswer === optionIndex
                  ? "border-indigo-600 bg-indigo-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name={`question-${currentQuestion.questionId}`}
                checked={currentAnswer === optionIndex}
                onChange={() =>
                  handleSelectAnswer(currentQuestion.questionId, optionIndex)
                }
                className="mt-0.5"
              />
              <span className="text-slate-900">{option}</span>
            </label>
          ))}
        </div>
      </motion.div>

      <div className="flex gap-3">
        <button
          onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
          disabled={currentQuestionIndex === 0}
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          Previous
        </button>

        {currentQuestionIndex < quiz.questions.length - 1 ? (
          <button
            onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting || Object.values(answers).some((a) => a === null)}
            className="flex-1 rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizInterface;
