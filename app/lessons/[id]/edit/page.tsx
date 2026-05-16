import { notFound } from "next/navigation";
import { updateLesson } from "@/app/actions";
import { prisma } from "@/lib/prisma";

export default async function EditLessonPage({ params }: { params: { id: string } }) {
  const [lesson, courses] = await Promise.all([
    prisma.lesson.findUnique({ where: { id: params.id } }),
    prisma.course.findMany({ orderBy: { title: "asc" } })
  ]);

  if (!lesson) return notFound();

  const action = updateLesson.bind(null, lesson.id);

  return (
    <section className="card max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Edit Lesson</h1>
      <form action={action} className="space-y-3">
        <label className="block text-sm font-medium">Title<input className="input" name="title" defaultValue={lesson.title} required /></label>
        <label className="block text-sm font-medium">Course
          <select name="courseId" className="select" defaultValue={lesson.courseId} required>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium">Order<input className="input" name="order" type="number" min={0} defaultValue={lesson.order} /></label>
        <label className="block text-sm font-medium">Content<textarea className="textarea" name="content" defaultValue={lesson.content ?? ""} rows={5} /></label>
        <label className="block text-sm font-medium">Status
          <select name="status" className="select" defaultValue={lesson.status}>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </label>
        <button className="btn" type="submit">Save</button>
      </form>
    </section>
  );
}
