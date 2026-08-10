
import { prisma } from "../db"
import { verifyPassword } from "./password"
import { setSession } from "./session"

export async function login(email: string, password: string) {
    "use server";

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return "User not found"
    if (!(await verifyPassword(password, user.passwordHash))) return "Incorrect parameter(s)"

    await setSession(user.id);
    return user
}