import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Course from "@/models/Course";
import "@/models/Video";
import { serializeCourse, slugifyCourseTitle } from "@/lib/course-utils";

function buildUniqueSlug(baseSlug, existingSlugs) {
  let slug = baseSlug;
  let suffix = 2;

  while (existingSlugs.has(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

export async function GET(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      const course = await Course.findById(id).populate("videos").lean();

      if (!course) {
        return NextResponse.json({ message: "Course not found." }, { status: 404 });
      }

      return NextResponse.json({ course: serializeCourse(course) });
    }

    const courses = await Course.find({}).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ courses: courses.map((course) => serializeCourse(course)) });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch courses.", error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "Course id is required." }, { status: 400 });
    }

    const { title, description, price, thumbnailUrl, thumbnailPublicId } = await req.json();

    if (!title || !description) {
      return NextResponse.json({ message: "Title and description are required." }, { status: 400 });
    }

    const coursePrice = Number(price);
    if (!Number.isFinite(coursePrice) || coursePrice <= 0) {
      return NextResponse.json({ message: "Valid course price is required." }, { status: 400 });
    }

    await connectDB();

    const existingCourse = await Course.findById(id);
    if (!existingCourse) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    const titleChanged = existingCourse.title !== title;
    let slug = existingCourse.slug;

    if (titleChanged) {
      const baseSlug = slugifyCourseTitle(title);
      const existingSlugs = await Course.find({
        _id: { $ne: id },
        slug: new RegExp(`^${baseSlug}(?:-\\d+)?$`),
      })
        .select("slug")
        .lean();

      slug = buildUniqueSlug(
        baseSlug,
        new Set(existingSlugs.map((course) => course.slug))
      );
    }

    existingCourse.slug = slug;
    existingCourse.title = title;
    existingCourse.description = description;
    existingCourse.price = coursePrice;

    if (typeof thumbnailUrl === "string") {
      existingCourse.thumbnailUrl = thumbnailUrl;
    }

    if (typeof thumbnailPublicId === "string") {
      existingCourse.thumbnailPublicId = thumbnailPublicId;
    }

    await existingCourse.save();

    return NextResponse.json({
      message: "Course updated successfully.",
      course: existingCourse,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update course.", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { title, description, price, thumbnailUrl = "", thumbnailPublicId = "" } = await req.json();

    if (!title || !description) {
      return NextResponse.json({ message: "Title and description are required." }, { status: 400 });
    }

    const coursePrice = Number(price);
    if (!Number.isFinite(coursePrice) || coursePrice <= 0) {
      return NextResponse.json({ message: "Valid course price is required." }, { status: 400 });
    }

    await connectDB();

    const baseSlug = slugifyCourseTitle(title);
    const existingSlugs = await Course.find({ slug: new RegExp(`^${baseSlug}(?:-\d+)?$`) })
      .select("slug")
      .lean();
    const usedSlugs = new Set(existingSlugs.map((course) => course.slug));
    let slug = baseSlug;
    let suffix = 2;
    while (usedSlugs.has(slug)) {
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    const course = await Course.create({
      slug,
      title,
      description,
      price: coursePrice,
      thumbnailUrl,
      thumbnailPublicId,
      videos: [],
    });

    return NextResponse.json({ message: "Course created.", course }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create course.", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "Course id is required." }, { status: 400 });
    }

    await connectDB();

    const deletedCourse = await Course.findByIdAndDelete(id);

    if (!deletedCourse) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Course deleted successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete course.", error: error.message },
      { status: 500 }
    );
  }
}
