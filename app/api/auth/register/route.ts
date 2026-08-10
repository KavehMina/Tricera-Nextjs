import { NextRequest } from "next/server";
import Response from "@/app/utils/response";
import { register } from "@/lib/auth/register";

export async function POST(request: NextRequest) {
    try {
        const { username, password, email } = await request.json();
        if (!username || !email || !password) {
            return Response.toJson(
                false,
                { error: "Missing required fields" }
            );
        }
        const res = await register(username, password, email);
        return Response.toJson(
            true, res
        );
    } catch (error) {
        console.error("Error registering:", error);
        return Response.toJson(false, { error: "Failed to register" });
    }
}