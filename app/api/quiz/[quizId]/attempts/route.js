import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import QuizAttempt from "@/models/QuizAttempt";

export async function GET(_req, { params }) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { quizId } = await params;

    await connectDB();

    const attempts = await QuizAttempt.find({
      userId: authUser.id,
      quizId,
    })
      .select("_id score totalScore percentage isPassed timeTaken attemptedAt")
      .sort({ attemptedAt: -1 })
      .lean();

    return NextResponse.json({
      attempts,
      bestAttempt: attempts.length > 0 ? attempts[0] : null,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch attempts", error: error.message },
      { status: 500 }
    );
  }
}
