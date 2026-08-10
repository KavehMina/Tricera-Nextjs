import { prisma } from "../db";
import { hashPassword, verifyPassword } from "../auth/password"
import { requireUser } from "../auth/session";

export async function createUser(email: string, password: string, username: string) {
    const passwordHash = await hashPassword(password);
    return prisma.user.create({
        data: {
            email, username, passwordHash
        }
    })
}

export async function editUser(username: string) {
    const user = await requireUser()
    if (!user || !username) return;
    return prisma.user.update({
        where: { id: user.id }, data: { username }
    })
}

export async function deleteUser(password: string) {
    const user = await requireUser()
    if (!user || !(await verifyPassword(password, user.passwordHash))) return;
    return prisma.user.delete({
        where: { id: user.id }
    })
}

export type User = {
    id: string
    email: string
    passwordHash: string
    username: string
    createdAt: Date
}

export type UserExtended = {
    user: User
    numberOfDecks: number
    numberOfCards: number
}
