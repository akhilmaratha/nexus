import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Quiz from "@/models/Quiz";
import QuizAttempt from "@/models/QuizAttempt";

export async function GET(_req, { params }) {
  try {
    const { quizId } = await params;

    await connectDB();

    const quiz = await Quiz.findById(quizId).lean();
    if (!quiz) {
      return NextResponse.json({ message: "Quiz not found" }, { status: 404 });
    }

    const authUser = await getAuthUser();

    const publicQuiz = {
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      totalMarks: quiz.totalMarks,
      passingPercentage: quiz.passingPercentage,
      questions: quiz.questions.map((q) => ({
        questionId: q.questionId,
        text: q.text,
        options: q.options,
        marks: q.marks,
      })),
    };

    if (authUser && String(quiz.courseId) === String(authUser.id)) {
      return NextResponse.json({
        quiz: {
          ...publicQuiz,
          questions: quiz.questions,
        },
      });
    }

    return NextResponse.json({ quiz: publicQuiz });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch quiz", error: error.message },
      { status: 500 }
    );
  }
}
