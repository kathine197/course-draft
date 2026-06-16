import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [courseCount, lessonCount, draftCourses, publishedCourses] = await Promise.all([
    prisma.course.count(),
    prisma.lesson.count(),
    prisma.course.count({ where: { status: "DRAFT" } }),
    prisma.course.count({ where: { status: "PUBLISHED" } })
  ]);

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Courses" value={courseCount} />
        <StatCard label="Lessons" value={lessonCount} />
        <StatCard label="Draft Courses" value={draftCourses} />
        <StatCard label="Published Courses" value={publishedCourses} />
      </div>
      <div className="flex gap-3">
        <Link className="btn" href="/courses/new">New Course</Link>
        <Link className="btn-secondary" href="/lessons/new">New Lesson</Link>
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="card">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}
