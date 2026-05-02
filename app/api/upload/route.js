import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { uploadMediaToCloudinary } from "@/lib/cloudinary";

export const runtime = "nodejs";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/ogg", "video/quicktime"];

export async function POST(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const mediaType = formData.get("mediaType");

    if (!(file instanceof File)) {
      return NextResponse.json({ message: "File is required." }, { status: 400 });
    }

    if (mediaType !== "image" && mediaType !== "video") {
      return NextResponse.json({ message: "mediaType must be image or video." }, { status: 400 });
    }

    const allowedTypes = mediaType === "image" ? ALLOWED_IMAGE_TYPES : ALLOWED_VIDEO_TYPES;
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: `Unsupported ${mediaType} type: ${file.type}` },
        { status: 400 }
      );
    }

    const maxBytes = mediaType === "image" ? 5 * 1024 * 1024 : 200 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { message: `${mediaType} exceeds size limit.` },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await uploadMediaToCloudinary({
      fileBuffer: buffer,
      resourceType: mediaType,
      folder: "college-lms",
    });

    return NextResponse.json(
      {
        message: `${mediaType} uploaded successfully.`,
        media: {
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
          bytes: result.bytes,
          format: result.format,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to upload media.", error: error.message },
      { status: 500 }
    );
  }
}
