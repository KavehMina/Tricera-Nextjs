import { NextRequest } from 'next/server';
import Response from "@/app/utils/response";
import { createCard, deleteCard, editCard } from '@/lib/models/card';
import { requireDeck, requireUser } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
    try {
        const { front, back, deckId } = await request.json();

        if (!front || !back || !deckId) {
            return Response.toJson(
                false,
                { error: 'Missing required fields' }
            );
        }
        const user = await requireUser()
        if (!user) return Response.toJson(
            false,
            { error: 'unauthorized' }
        );
        const deck = await requireDeck(deckId, user.id)
        if (!deck) return Response.toJson(
            false,
            { error: 'deckId query parameter is required' }
        )
        const card = await createCard(front, back, deck.id);
        return Response.toJson(true, card);
    } catch (error) {
        console.error('Error creating card:', error);
        return Response.toJson(
            false,
            { error: 'Failed to create card' }
        );
    }
}

export async function PUT(request: NextRequest) {
    try {
        const { front, back, card } = await request.json();

        if (!front || !back || !card) {
            return Response.toJson(
                false,
                { error: 'Missing required fields' }
            );
        }
        const user = await requireUser()
        if (!user) return Response.toJson(
            false,
            { error: 'Unauthorized' }
        );
        const deck = await requireDeck(card.deckId, user.id)
        if (!deck) return Response.toJson(
            false,
            { error: 'deckId query parameter is required' }
        )
        const newCard = await editCard(front, back, card.id);
        return Response.toJson(true, newCard);
    } catch (error) {
        console.error('Error editing card:', error);
        return Response.toJson(
            false,
            { error: 'Failed to edit card' }
        );
    }
}


export async function DELETE(request: NextRequest) {
    try {
        const { card } = await request.json();

        if (!card) {
            return Response.toJson(
                false,
                { error: 'Missing required data' }
            );
        }
        const user = await requireUser()
        if (!user) return Response.toJson(
            false,
            { error: 'Unauthorized' }
        );
        const deck = await requireDeck(card.deckId, user.id)
        if (!deck) return Response.toJson(
            false,
            { error: 'deckId query parameter is required' }
        )
        const res = await deleteCard(card.id);
        return Response.toJson(true, res);
    } catch (error) {
        console.error('Error deleting card:', error);
        return Response.toJson(
            false,
            { error: 'Failed to delete card' }
        );
    }
}



// export async function GET(request: NextRequest) {

//     try {
//         const deckId = request.nextUrl.searchParams.get('deckId');
//         console.log("req: " + request)
//         console.log("deckId: " + deckId)
//         if (!deckId) {
//             return NextResponse.json(
//                 { error: 'deckId query parameter is required' },
//                 { status: 400 }
//             );
//         }

//         const cards = await getCardsByDeck(Number(deckId));
//         return NextResponse.json(cards);
//     } catch (error) {
//         console.error('Error fetching cards:', error);
//         return NextResponse.json(
//             { error: 'Failed to fetch cards' },
//             { status: 500 }
//         );
//     }
// }