"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

function requiredString(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) throw new Error(`${key} is required`);
  return value;
}

function optionalString(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value.length ? value : null;
}

function toStatus(formData: FormData) {
  return formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
}

function toOrder(formData: FormData) {
  const raw = Number(formData.get("order") ?? 0);
  return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 0;
}

export async function createCourse(formData: FormData) {
  await prisma.course.create({
    data: {
      title: requiredString(formData, "title"),
      description: optionalString(formData, "description"),
      status: toStatus(formData)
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
      title: requiredString(formData, "title"),
      description: optionalString(formData, "description"),
      status: toStatus(formData)
    }
  });

  revalidatePath("/");
  revalidatePath("/courses");
  redirect("/courses");
}

export async function deleteCourse(formData: FormData) {
  const id = requiredString(formData, "id");
  await prisma.course.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/courses");
}

export async function createLesson(formData: FormData) {
  await prisma.lesson.create({
    data: {
      title: requiredString(formData, "title"),
      content: optionalString(formData, "content"),
      order: toOrder(formData),
      courseId: requiredString(formData, "courseId"),
      status: toStatus(formData)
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
      title: requiredString(formData, "title"),
      content: optionalString(formData, "content"),
      order: toOrder(formData),
      courseId: requiredString(formData, "courseId"),
      status: toStatus(formData)
    }
  });

  revalidatePath("/");
  revalidatePath("/lessons");
  redirect("/lessons");
}

export async function deleteLesson(formData: FormData) {
  const id = requiredString(formData, "id");
  await prisma.lesson.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/lessons");
}
