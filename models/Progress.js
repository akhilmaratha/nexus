import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    completedVideos: [
      {
        videoId: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
        completedAt: { type: Date, default: Date.now },
      },
    ],
    lastAccessedVideo: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
    lastAccessedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

progressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export default mongoose.models.Progress || mongoose.model("Progress", progressSchema);
