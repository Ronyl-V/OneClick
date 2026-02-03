import { cookies } from "next/headers";

export async function getCurrentWorkerId() {
  const cookieStore = await cookies(); 
  const workerId = cookieStore.get("workerId");

  if (!workerId) {
    throw new Error("Unauthorized");
  }

  return workerId.value;
}
