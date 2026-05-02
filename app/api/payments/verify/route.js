import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Course from "@/models/Course";
import User from "@/models/User";

export async function POST(req) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, slug } = await req.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !slug) {
      return NextResponse.json({ message: "Payment verification data is required." }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return NextResponse.json({ message: "Razorpay secret is missing." }, { status: 500 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      return NextResponse.json({ message: "Invalid payment signature." }, { status: 400 });
    }

    await connectDB();

    const course = await Course.findOne({ slug }).select("_id").lean();
    if (!course) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    await User.findByIdAndUpdate(authUser.id, {
      $addToSet: { purchasedCourses: course._id },
    });

    return NextResponse.json({ message: "Payment verified successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to verify payment.", error: error.message },
      { status: 500 }
    );
  }
}