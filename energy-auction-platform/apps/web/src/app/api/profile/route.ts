import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";
import { NextRequest, NextResponse } from "next/server";

const ROLE_MAP: Record<string, "PRODUCER" | "CONSUMER"> = {
  solar_plant: "PRODUCER",
  factory: "CONSUMER",
  regular_house: "CONSUMER",
  battery_storage: "PRODUCER",
  main_grid: "PRODUCER",
};

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { role } = await req.json();
    const mappedRole = ROLE_MAP[role];

    if (!mappedRole) {
      return NextResponse.json({ message: "Invalid role selected" }, { status: 400 });
    }

    await connectDB();

    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      { role: mappedRole },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (error: any) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
