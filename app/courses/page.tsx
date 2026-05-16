import Link from "next/link";
import { deleteCourse } from "@/app/actions";
import { StatusBadge } from "@/app/components/status-badge";
import { prisma } from "@/lib/prisma";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({ orderBy: { createdAt: "desc" }, include: { _count: { select: { lessons: true } } } });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Courses</h1>
        <Link href="/courses/new" className="btn">New Course</Link>
      </div>
      <div className="space-y-3">
        {courses.map((course) => (
          <div className="card flex items-center justify-between" key={course.id}>
            <div>
              <p className="font-semibold">{course.title}</p>
              <p className="text-sm text-slate-500">{course._count.lessons} lessons</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={course.status} />
              <Link className="btn-secondary" href={`/courses/${course.id}/edit`}>Edit</Link>
              <form action={deleteCourse}>
                <input type="hidden" name="id" value={course.id} />
                <button className="btn-secondary" type="submit">Delete</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
