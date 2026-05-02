import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Course from "@/models/Course";
import Video from "@/models/Video";

export async function POST(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { title, url, courseId, publicId = "" } = await req.json();

    if (!title || !url || !courseId) {
      return NextResponse.json(
        { message: "Title, url and courseId are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const course = await Course.findById(courseId);
    if (!course) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    const video = await Video.create({ title, url, courseId, publicId });

    course.videos.push(video._id);
    await course.save();

    return NextResponse.json({ message: "Video added.", video }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to add video.", error: error.message },
      { status: 500 }
    );
  }
}
