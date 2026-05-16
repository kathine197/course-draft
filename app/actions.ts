"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function createCourse(formData: FormData) {
  await prisma.course.create({
    data: {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      status: formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT"
    }
  });

  revalidatePath("/");
  revalidatePath("/courses");
  redirect("/courses");
}

export async function updateCourse(id: string, formData: FormData) {
  await prisma.course.update({
    where: { id },
    data: {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      status: formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT"
    }
  });

  revalidatePath("/");
  revalidatePath("/courses");
  redirect("/courses");
}

export async function deleteCourse(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.course.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/courses");
}

export async function createLesson(formData: FormData) {
  await prisma.lesson.create({
    data: {
      title: String(formData.get("title") ?? ""),
      content: String(formData.get("content") ?? ""),
      order: Number(formData.get("order") ?? 0),
      courseId: String(formData.get("courseId")),
      status: formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT"
    }
  });

  revalidatePath("/");
  revalidatePath("/lessons");
  redirect("/lessons");
}

export async function updateLesson(id: string, formData: FormData) {
  await prisma.lesson.update({
    where: { id },
    data: {
      title: String(formData.get("title") ?? ""),
      content: String(formData.get("content") ?? ""),
      order: Number(formData.get("order") ?? 0),
      courseId: String(formData.get("courseId")),
      status: formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT"
    }
  });

  revalidatePath("/");
  revalidatePath("/lessons");
  redirect("/lessons");
}

export async function deleteLesson(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.lesson.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/lessons");
}
