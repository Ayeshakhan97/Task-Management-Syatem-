/** Turns expected service errors into the right page for the visitor. */
import { notFound, redirect } from "next/navigation";
import { AppError } from "../errors";

export async function load<T>(run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof AppError) {
      if (error.code === "NOT_FOUND" || error.code === "INVALID") notFound();
      if (error.code === "FORBIDDEN") redirect("/no-access");
    }
    throw error;
  }
}
