import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Course from "@/models/Course";
import User from "@/models/User";
import "@/models/Video";
import { findCourseBySlug, serializeCourse } from "@/lib/course-utils";

export async function GET(_req, { params }) {
  try {
    await connectDB();
    const { slug } = await params;

    const authUser = await getAuthUser();
    const user = authUser ? await User.findById(authUser.id).select("isAdmin purchasedCourses").lean() : null;

    const courses = await Course.find({}).populate("videos").lean();
    const course = findCourseBySlug(courses, slug);

    if (!course) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    const canAccess = Boolean(
      user?.isAdmin ||
        (user &&
          Array.isArray(user.purchasedCourses) &&
          user.purchasedCourses.some((courseId) => String(courseId) === String(course._id)))
    );

    const visibleCourse = {
      ...serializeCourse(course),
      videoCount: Array.isArray(course.videos) ? course.videos.length : 0,
      videos: canAccess ? course.videos : [],
      canAccess,
    };

    return NextResponse.json({ course: visibleCourse });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch course.", error: error.message },
      { status: 500 }
    );
  }
}