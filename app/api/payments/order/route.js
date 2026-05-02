import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Course from "@/models/Course";
import { findCourseBySlug } from "@/lib/course-utils";
import { getRazorpayInstance } from "@/lib/razorpay";

export async function POST(req) {
  try {
    const user = await getAuthUser();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await req.json();
    if (!slug) {
      return NextResponse.json({ message: "Course slug is required." }, { status: 400 });
    }

    await connectDB();
    const courses = await Course.find({}).lean();
    const course = findCourseBySlug(courses, slug);

    if (!course) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    const amount = Math.round(Number(course.price || 0) * 100);
    if (!amount || amount <= 0) {
      return NextResponse.json({ message: "Invalid course price." }, { status: 400 });
    }

    const razorpay = getRazorpayInstance();
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `course_${course.slug || slug}`,
      notes: {
        courseSlug: course.slug || slug,
        courseTitle: course.title,
        userId: user.id,
      },
    });

    return NextResponse.json({
      order,
      course: {
        _id: course._id,
        slug: course.slug || slug,
        title: course.title,
        price: course.price,
      },
      razorpayKeyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create payment order.", error: error.message },
      { status: 500 }
    );
  }
}