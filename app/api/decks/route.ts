import { NextRequest } from 'next/server';
import Response from "@/app/utils/response";
import { createDeck, getDecksByUser } from '@/lib/models/deck';
import { requireUser } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
    try {
        const { title } = await request.json();

        if (!title) {
            return Response.toJson(
                false,
                { error: 'Missing required fields' }
            );
        }
        const user = await requireUser();
        if (!user) return Response.toJson(
            false,
            { error: 'unauthorized' }
        );
        const card = await createDeck(title, user.id);
        return Response.toJson(true, card);
    } catch (error) {
        console.error('Error creating card:', error);
        return Response.toJson(
            false,
            { error: 'Failed to create card' }
        );
    }
}

export async function GET() {
    try {
        const user = await requireUser();
        if (!user) {
            return Response.toJson(
                false,
                { error: 'unauthorized' }
            );
        }

        const cards = await getDecksByUser(user.id);
        return Response.toJson(true, cards);
    } catch (error) {
        console.error('Error fetching decks:', error);
        return Response.toJson(
            false,
            { error: 'Failed to fetch decks' }
        );
    }
}
