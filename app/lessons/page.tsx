import Link from "next/link";
import { deleteLesson } from "@/app/actions";
import { StatusBadge } from "@/app/components/status-badge";
import { prisma } from "@/lib/prisma";

export default async function LessonsPage() {
  const lessons = await prisma.lesson.findMany({ orderBy: [{ courseId: "asc" }, { order: "asc" }], include: { course: true } });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Lessons</h1>
        <Link href="/lessons/new" className="btn">New Lesson</Link>
      </div>
      <div className="space-y-3">
        {lessons.map((lesson) => (
          <div className="card flex items-center justify-between" key={lesson.id}>
            <div>
              <p className="font-semibold">{lesson.title}</p>
              <p className="text-sm text-slate-500">{lesson.course.title} • Order {lesson.order}</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={lesson.status} />
              <Link className="btn-secondary" href={`/lessons/${lesson.id}/edit`}>Edit</Link>
              <form action={deleteLesson}>
                <input type="hidden" name="id" value={lesson.id} />
                <button className="btn-secondary" type="submit">Delete</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
