import { NextRequest } from "next/server";
import Response from "@/app/utils/response";
import { login } from "@/lib/auth/login";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return Response.toJson(
        false,
        { error: "Missing required fields" }
      );
    }
    const res = await login(email, password);
    if (typeof res == "string") return Response.toJson(false, { error: res })
    return Response.toJson(true, res);
  } catch (error) {
    console.error("Error logging in:", error);
    return Response.toJson(false, { error: "Failed to login" });
  }
}
