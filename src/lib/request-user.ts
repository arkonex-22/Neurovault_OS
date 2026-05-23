import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";

const demoUserId = "demo-user";
const authRequiredMessage = "Authentication required";

export function isAuthRequiredError(error: unknown) {
  return error instanceof Error && error.message === authRequiredMessage;
}

export async function getRequestUserId() {
  const session = await getServerSession(authOptions);

  if (session?.user?.id) {
    return session.user.id;
  }

  if (process.env.NODE_ENV !== "production") {
    return demoUserId;
  }

  throw new Error(authRequiredMessage);
}
