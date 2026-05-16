import { notFound } from "next/navigation";
import { updateCourse } from "@/app/actions";
import { prisma } from "@/lib/prisma";

export default async function EditCoursePage({ params }: { params: { id: string } }) {
  const course = await prisma.course.findUnique({ where: { id: params.id } });
  if (!course) return notFound();

  const action = updateCourse.bind(null, course.id);

  return (
    <section className="card max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Edit Course</h1>
      <form action={action} className="space-y-3">
        <label className="block text-sm font-medium">Title<input className="input" name="title" defaultValue={course.title} required /></label>
        <label className="block text-sm font-medium">Description<textarea className="textarea" name="description" defaultValue={course.description ?? ""} rows={4} /></label>
        <label className="block text-sm font-medium">Status
          <select name="status" className="select" defaultValue={course.status}>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </label>
        <button className="btn" type="submit">Save</button>
      </form>
    </section>
  );
}
