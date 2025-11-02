import { auth } from "@/libs";
import { User } from "@prisma/client";

export async function withAuth<TArgs, TResult>(
  args: TArgs,
  fn: (args: TArgs, user: User) => TResult | Promise<TResult>
): Promise<TResult> {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return fn(args, session.user as User);
}

export { generateHealthReview } from "./gemini";