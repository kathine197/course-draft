import { createCourse } from "@/app/actions";

export default function NewCoursePage() {
  return (
    <section className="card max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">New Course</h1>
      <form action={createCourse} className="space-y-3">
        <label className="block text-sm font-medium">Title<input className="input" name="title" required /></label>
        <label className="block text-sm font-medium">Description<textarea className="textarea" name="description" rows={4} /></label>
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
