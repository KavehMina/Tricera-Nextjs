import logout from "@/lib/auth/logout"
import Response from "@/app/utils/response";

export async function POST() {
    try {
        await logout();
        return Response.toJson(true, { message: "logged out successfuly" })
    } catch (error) {
        console.error("Error logging out:", error);
        return Response.toJson(false, { error: "Failed to logout" });
    }
}