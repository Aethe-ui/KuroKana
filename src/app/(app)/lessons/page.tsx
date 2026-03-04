"use client";

import React from "react";
import LessonCard from "@/components/ui/cards/LessonCard";
import { CaseUpper, BookA, Pencil, Library, Hash } from "lucide-react";

const lessonsData = [
  {
    title: "Hiragana",
    jpTitle: "ひらがな",
    description: "The foundational script of Japanese. Master all 46 basic characters and their variations.",
    slug: "hiragana",
    progress: 100,
    icon: <CaseUpper />,
  },
  {
    title: "Katakana",
    jpTitle: "カタカナ",
    description: "Used for foreign loanwords and emphasis. Crucial for navigating modern Japan.",
    slug: "katakana",
    progress: 80,
    icon: <BookA />,
  },
  {
    title: "Kanji Basics",
    jpTitle: "漢字",
    description: "Learn stroke orders, radicals, and readings for JLPT N5 kanji characters.",
    slug: "kanji",
    progress: 45,
    icon: <Pencil />,
  },
  {
    title: "Core Vocabulary",
    jpTitle: "語彙",
    description: "Essential words for daily conversation. Grouped by topics like food, travel, and work.",
    slug: "vocabulary",
    progress: 15,
    icon: <Library />,
  },
  {
    title: "Grammar Framework",
    jpTitle: "文法",
    description: "Sentence structures from basic polite forms to complex conditional statements.",
    slug: "grammar",
    progress: 0,
    icon: <Hash />,
    locked: true,
  },
];

export default function LessonsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-100">Learning Path</h1>
        <p className="mt-1 text-sm text-slate-400">
          Select a path to continue your Japanese journey.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessonsData.map((lesson) => (
          <LessonCard key={lesson.slug} {...lesson} />
        ))}
      </div>
    </div>
  );
}
