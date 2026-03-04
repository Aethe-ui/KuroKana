import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const topUsers = await prisma.user.findMany({
      orderBy: [{ xp: "desc" }, { streak: "desc" }],
      take: 20,
      select: {
        id: true,
        username: true,
        xp: true,
        level: true,
        streak: true,
      },
    });

    return NextResponse.json({ leaderboard: topUsers });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to load leaderboard." },
      { status: 500 },
    );
  }
}

