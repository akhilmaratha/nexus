import mongoose from "mongoose";

const quizSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    passingPercentage: { type: Number, default: 50, min: 0, max: 100 },
    questions: [
      {
        questionId: { type: mongoose.Schema.Types.ObjectId, auto: true },
        text: { type: String, required: true },
        options: [{ type: String, required: true }],
        correctOption: { type: Number, required: true },
        marks: { type: Number, default: 1, min: 1 },
      },
    ],
    totalMarks: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Quiz || mongoose.model("Quiz", quizSchema);
