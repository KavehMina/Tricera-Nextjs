
import { prisma } from "../db"
import { verifyPassword } from "./password"
import { setSession } from "./session"

export async function login(email: string, password: string) {
    "use server";

    if (!email || !password) return;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(password, user.passwordHash))) return;

    await setSession(user.id);
    return user
}