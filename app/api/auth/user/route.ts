import { requireUser } from "@/lib/auth/session";
import Response from "@/app/utils/response";
import { NextRequest } from "next/server";
import { getDecksByUser } from "@/lib/models/deck";
import { deleteUser, editUser } from "@/lib/models/user";
import { verifyPassword } from "@/lib/auth/password";


export async function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams.get("query")
    const user = await requireUser();

    if (!user) return Response.toJson(
        false,
        { error: "Unauthorized" },
    );

    if (query !== "info") {
        return Response.toJson(true, { username: user.username });
    } else {
        const decks = await getDecksByUser(user.id)
        let numberOfCards = 0
        decks.forEach(deck => {
            numberOfCards += deck._count.cards
        });
        return Response.toJson(true, { user, numberOfCards, numberOfDecks: decks.length });
    }

}

export async function PUT(request: NextRequest) {
    const { username } = await request.json()
    const user = await requireUser();
    if (!user) return Response.toJson(
        false,
        { error: "Unauthorized" },
    );
    if (!username) return Response.toJson(
        false,
        { error: "You're joking right?" },
    );
    try {
        const res = await editUser(username);
        return Response.toJson(true, res)
    } catch (error) {
        return Response.toJson(false, { error: error })
    }
}

export async function DELETE(request: NextRequest) {
    const { password } = await request.json()
    const user = await requireUser();
    if (!user) return Response.toJson(
        false,
        { error: "Unauthorized" },
    );
    if (!await verifyPassword(password, user.passwordHash)) {
        return Response.toJson(
            false,
            { error: "Incorrect Password" },
        );
    }
    try {
        const res = await deleteUser(password);
        return Response.toJson(true, res);
    } catch (error) {
        return Response.toJson(false, { error: error })
    }

}