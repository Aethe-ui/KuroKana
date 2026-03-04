import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await requireUser();

    const [progress, lessonsCount, topUsers] = await Promise.all([
      prisma.progress.findMany({
        where: { userId: user.id },
        include: { lesson: true },
        orderBy: { lastReviewedAt: "desc" },
        take: 20,
      }),
      prisma.lesson.count(),
      prisma.user.findMany({
        orderBy: [{ xp: "desc" }, { id: "asc" }],
        take: 10,
        select: {
          id: true,
          username: true,
          xp: true,
          level: true,
          streak: true,
        },
      }),
    ]);

    const completedLessons = progress.filter((p) => p.completion >= 100).length;

    return NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
      },
      summary: {
        totalLessons: lessonsCount,
        completedLessons,
      },
      timeline: progress,
      leaderboard: topUsers,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHENTICATED") {
      return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
    }

    console.error(error);
    return NextResponse.json(
      { error: "Failed to load progress." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const body = await request.json();

    const lessonSlug = String(body.lessonSlug ?? "").trim();
    const completion = Number(body.completion ?? 0);
    const score = Number(body.score ?? 0);
    const xpDelta = Number(body.xpDelta ?? 0);

    if (!lessonSlug) {
      return NextResponse.json(
        { error: "lessonSlug is required." },
        { status: 400 },
      );
    }

    const lesson =
      (await prisma.lesson.findUnique({
        where: { slug: lessonSlug },
      })) ??
      (await prisma.lesson.create({
        data: {
          slug: lessonSlug,
          title: body.lessonTitle ?? lessonSlug,
          description: body.lessonDescription ?? "KuroKana lesson",
          category: body.category ?? "VOCABULARY",
          order: Number(body.order ?? 0),
        },
      }));

    const updatedProgress = await prisma.progress.upsert({
      where: {
        userId_lessonId: {
          userId: user.id,
          lessonId: lesson.id,
        },
      },
      create: {
        userId: user.id,
        lessonId: lesson.id,
        completion: Math.max(0, Math.min(100, completion)),
        bestScore: Math.max(0, score),
        attempts: 1,
      },
      update: {
        completion: Math.max(0, Math.min(100, completion)),
        bestScore: {
          set: Math.max(0, score),
        },
        attempts: {
          increment: 1,
        },
        lastReviewedAt: new Date(),
      },
    });

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        xp: {
          increment: Math.max(0, xpDelta),
        },
        level: {
          increment: xpDelta > 0 ? 0 : 0,
        },
        lastStudy: new Date(),
      },
    });

    return NextResponse.json({
      progress: updatedProgress,
      user: {
        id: updatedUser.id,
        username: updatedUser.username,
        xp: updatedUser.xp,
        level: updatedUser.level,
        streak: updatedUser.streak,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHENTICATED") {
      return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
    }

    console.error(error);
    return NextResponse.json(
      { error: "Failed to store progress." },
      { status: 500 },
    );
  }
}

