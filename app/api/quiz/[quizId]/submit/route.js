import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Quiz from "@/models/Quiz";
import QuizAttempt from "@/models/QuizAttempt";

export async function POST(req, { params }) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { quizId } = await params;
    const { answers, timeTaken } = await req.json();

    if (!Array.isArray(answers)) {
      return NextResponse.json(
        { message: "answers array is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const quiz = await Quiz.findById(quizId).lean();
    if (!quiz) {
      return NextResponse.json({ message: "Quiz not found" }, { status: 404 });
    }

    const questionsMap = new Map(
      quiz.questions.map((q) => [String(q.questionId), q])
    );

    let totalScore = 0;
    let obtainedScore = 0;

    const processedAnswers = answers.map((answer) => {
      const question = questionsMap.get(String(answer.questionId));
      if (!question) {
        return {
          questionId: answer.questionId,
          selectedOption: answer.selectedOption,
          isCorrect: false,
          marksObtained: 0,
        };
      }

      totalScore += question.marks;
      const isCorrect = answer.selectedOption === question.correctOption;

      if (isCorrect) {
        obtainedScore += question.marks;
      }

      return {
        questionId: answer.questionId,
        selectedOption: answer.selectedOption,
        isCorrect,
        marksObtained: isCorrect ? question.marks : 0,
      };
    });

    const percentage = Math.round((obtainedScore / totalScore) * 100);
    const isPassed = percentage >= quiz.passingPercentage;

    const attempt = await QuizAttempt.create({
      userId: authUser.id,
      quizId,
      answers: processedAnswers,
      score: obtainedScore,
      totalScore,
      percentage,
      isPassed,
      timeTaken: timeTaken || 0,
      attemptedAt: new Date(),
    });

    return NextResponse.json(
      {
        message: "Quiz submitted successfully",
        attempt: {
          _id: attempt._id,
          score: attempt.score,
          totalScore: attempt.totalScore,
          percentage: attempt.percentage,
          isPassed: attempt.isPassed,
          timeTaken: attempt.timeTaken,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to submit quiz", error: error.message },
      { status: 500 }
    );
  }
}
