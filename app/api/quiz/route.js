import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Quiz from "@/models/Quiz";
import Course from "@/models/Course";

export async function POST(req) {
  try {
    const authUser = await getAuthUser();
    if (!authUser || !authUser.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { courseId, title, description, passingPercentage, questions } =
      await req.json();

    if (!courseId || !title || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { message: "courseId, title, and questions are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const course = await Course.findById(courseId);
    if (!course) {
      return NextResponse.json({ message: "Course not found" }, { status: 404 });
    }

    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 1), 0);

    const quiz = await Quiz.create({
      courseId,
      title,
      description: description || "",
      passingPercentage: passingPercentage || 50,
      questions: questions.map((q) => ({
        text: q.text,
        options: q.options,
        correctOption: q.correctOption,
        marks: q.marks || 1,
      })),
      totalMarks,
      isPublished: true,
    });

    return NextResponse.json(
      { message: "Quiz created", quiz },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create quiz", error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get("courseId");

    if (!courseId) {
      return NextResponse.json(
        { message: "courseId is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const quizzes = await Quiz.find({ courseId, isPublished: true })
      .select("_id title description totalMarks passingPercentage createdAt")
      .lean();

    return NextResponse.json({ quizzes });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch quizzes", error: error.message },
      { status: 500 }
    );
  }
}
