import { NextRequest } from 'next/server';
import Response from "@/app/utils/response";
import { getCardsByDeck } from '@/lib/models/card';
import { deleteDeck, editDeck, getDeckById } from '@/lib/models/deck';
import { requireDeck, requireUser } from '@/lib/auth/session';

export async function GET(request: NextRequest) {
    const user = await requireUser()
    if (!user) {
        return Response.toJson(
            false,
            { error: 'Unauthorized' }
        );
    }
    const deckId = request.nextUrl.pathname.split('/').pop();
    if (!deckId) {
        return Response.toJson(
            false,
            { error: 'deckId query parameter is required' }
        );
    }
    const deck = await requireDeck(Number(deckId), user?.id);
    if (!deck) return Response.toJson(false, { error: "Its not your deck!" })
    try {
        const cards = await getCardsByDeck(Number(deckId));
        const deck = await getDeckById(Number(deckId))
        return Response.toJson(true, { cards, deck });
    } catch (error) {
        console.error('Error fetching cards:', error);
        return Response.toJson(
            false,
            { error: 'Failed to fetch cards' }
        );
    }
}
export async function DELETE(request: NextRequest) {
    try {
        const deckId = request.nextUrl.pathname.split('/').pop();
        if (!deckId) {
            return Response.toJson(
                false,
                { error: 'deckId query parameter is required' }
            );
        }
        await deleteDeck(Number(deckId));
        return Response.toJson(true, `deleted deck ${deckId}`)
    } catch (error) {
        console.error('Error deleting deck:', error);
        return Response.toJson(
            false,
            { error: 'Failed to delete deck' }
        );
    }
}
export async function PUT(request: NextRequest) {
    try {
        const deckId = request.nextUrl.pathname.split('/').pop();
        const { title } = await request.json();
        if (!deckId) {
            return Response.toJson(
                false,
                { error: 'deckId query parameter is required' }
            );
        }
        const res = await editDeck(title, Number(deckId))
        return Response.toJson(true, res)
    } catch (error) {
        console.error('Error editing deck:', error);
        return Response.toJson(
            false,
            { error: 'Failed to edit deck' }
        );
    }
}