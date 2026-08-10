import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
const COOKIE_NAME = "session";
const encoder = new TextEncoder();

function getSecret(): string {
    return process.env.AUTH_SECRET || "dev-secret-change-me";
}

async function getKey() {
    return crypto.subtle.importKey(
        "raw",
        encoder.encode(getSecret()),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign", "verify"]
    );
}

export async function createSessionToken(userId: number): Promise<string> {
    const payload = String(userId);
    const key = await getKey();
    const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
    return `${payload}.${Buffer.from(sig).toString("hex")}`;
}

export async function verifySessionToken(
    token: string | undefined
): Promise<number | null> {
    if (!token) return null;
    const dot = token.lastIndexOf(".");
    if (dot === -1) return null;

    const payload = token.slice(0, dot);
    const sigHex = token.slice(dot + 1);
    if (!payload || !sigHex) return null;

    try {
        const key = await getKey();
        const sig = Buffer.from(sigHex, "hex");
        const valid = await crypto.subtle.verify(
            "HMAC",
            key,
            sig,
            encoder.encode(payload)
        );
        if (!valid) return null;
    } catch {
        return null;
    }

    const userId = Number(payload);
    return Number.isNaN(userId) ? null : userId;
}

export { COOKIE_NAME };

export async function getSessionUserId(): Promise<number | null> {
    const cookieStore = await cookies();
    return verifySessionToken(cookieStore.get(COOKIE_NAME)?.value);
}

export async function setSession(userId: number) {
    const token = await createSessionToken(userId);
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
    });
}

export async function clearSession() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}

export async function requireUser() {
    const userId = await getSessionUserId();
    if (!userId) return;

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
        await clearSession();
        return;
    }

    return user;
}

export async function requireDeck(
    deckId: number,
    userId: number
) {
    const deck = await prisma.deck.findFirst({
        where: { id: deckId, userId },
    });
    if (!deck) return;
    return deck;
}