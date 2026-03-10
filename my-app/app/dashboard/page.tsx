import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <div>Unauthorized</div>;
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    return <div>Invalid session</div>;
  }

  return <h1 className="p-10 text-2xl">Welcome Kalsoom 🔥</h1>;
}
