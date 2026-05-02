import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Progress from "@/models/Progress";
import Course from "@/models/Course";
import Video from "@/models/Video";

export async function POST(req) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { courseId, videoId } = await req.json();
    if (!courseId || !videoId) {
      return NextResponse.json(
        { message: "courseId and videoId are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const course = await Course.findById(courseId);
    if (!course) {
      return NextResponse.json({ message: "Course not found" }, { status: 404 });
    }

    const video = await Video.findById(videoId);
    if (!video) {
      return NextResponse.json({ message: "Video not found" }, { status: 404 });
    }

    let progress = await Progress.findOne({
      userId: authUser.id,
      courseId,
    });

    if (!progress) {
      progress = await Progress.create({
        userId: authUser.id,
        courseId,
        completedVideos: [{ videoId, completedAt: new Date() }],
        lastAccessedVideo: videoId,
        lastAccessedAt: new Date(),
      });
    } else {
      const videoCompleted = progress.completedVideos.some(
        (v) => String(v.videoId) === String(videoId)
      );

      if (!videoCompleted) {
        progress.completedVideos.push({
          videoId,
          completedAt: new Date(),
        });
      }

      progress.lastAccessedVideo = videoId;
      progress.lastAccessedAt = new Date();
      await progress.save();
    }

    const totalVideos = await Video.countDocuments({ courseId });
    const completionPercentage =
      totalVideos > 0 ? (progress.completedVideos.length / totalVideos) * 100 : 0;

    return NextResponse.json({
      message: "Progress updated",
      progress: {
        completedCount: progress.completedVideos.length,
        totalCount: totalVideos,
        completionPercentage: Math.round(completionPercentage),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update progress", error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get("courseId");

    if (!courseId) {
      return NextResponse.json(
        { message: "courseId is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const progress = await Progress.findOne({
      userId: authUser.id,
      courseId,
    }).lean();

    const totalVideos = await Video.countDocuments({ courseId });
    const completedCount = progress?.completedVideos?.length || 0;
    const completionPercentage =
      totalVideos > 0 ? (completedCount / totalVideos) * 100 : 0;

    return NextResponse.json({
      progress: {
        completedVideoIds: progress?.completedVideos?.map((v) => v.videoId) || [],
        completedCount,
        totalCount: totalVideos,
        completionPercentage: Math.round(completionPercentage),
        lastAccessedVideo: progress?.lastAccessedVideo || null,
        lastAccessedAt: progress?.lastAccessedAt || null,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch progress", error: error.message },
      { status: 500 }
    );
  }
}
