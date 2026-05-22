import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";

const demoUserId = "demo-user";

export async function getRequestUserId() {
  const session = await getServerSession(authOptions);

  return session?.user?.id ?? demoUserId;
}
