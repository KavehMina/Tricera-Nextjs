import { prisma } from "../db"
import { hashPassword } from "./password"
import { setSession } from "./session"

export async function register(username: string, password: string, email: string) {
    "use server";
    if (!username || !email || !password) return;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return;

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
        data: { username, email, passwordHash }
    });

    await setSession(user.id);
    return user
}

