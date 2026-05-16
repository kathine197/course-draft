import { createLesson } from "@/app/actions";
import { prisma } from "@/lib/prisma";

export default async function NewLessonPage() {
  const courses = await prisma.course.findMany({ orderBy: { title: "asc" } });

  return (
    <section className="card max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">New Lesson</h1>
      <form action={createLesson} className="space-y-3">
        <label className="block text-sm font-medium">Title<input className="input" name="title" required /></label>
        <label className="block text-sm font-medium">Course
          <select name="courseId" className="select" required>
            <option value="">Select a course</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium">Order<input className="input" name="order" type="number" min={0} defaultValue={0} /></label>
        <label className="block text-sm font-medium">Content<textarea className="textarea" name="content" rows={5} /></label>
        <label className="block text-sm font-medium">Status
          <select name="status" className="select" defaultValue="DRAFT">
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </label>
        <button className="btn" type="submit">Create</button>
      </form>
    </section>
  );
}
