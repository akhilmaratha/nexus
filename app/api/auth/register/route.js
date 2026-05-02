import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { createToken } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }

    await connectDB();

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists." }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userCount = await User.countDocuments();
    const shouldBeAdmin = userCount === 0;

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      isAdmin: shouldBeAdmin,
    });

    const token = createToken({
      id: user._id.toString(),
      email: user.email,
      isAdmin: user.isAdmin,
      name: user.name,
    });

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const response = NextResponse.json(
      {
        message: "Registered successfully.",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
        },
      },
      { status: 201 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      expires: expiresAt,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to register.", error: error.message },
      { status: 500 }
    );
  }
}
