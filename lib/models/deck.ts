import { prisma } from "../db";


export async function createDeck(title: string, userId: number) {
    'use server'
    return await prisma.deck.create({
        data: {
            title, userId
        },
    });
}

export async function deleteDeck(deckId: number) {
    'use server'
    return await prisma.deck.delete({
        where: { id: deckId }
    })
}

export async function editDeck(deckTitle: string, deckId: number) {
    'use server'
    return await prisma.deck.update({
        where: { id: deckId }, data: { title: deckTitle }
    })
}

export async function getDeckById(id: number) {
    'use server'
    return await prisma.deck.findFirstOrThrow({
        where: { id }
    })
}

export async function getDecksByUser(userId: number) {
    return await prisma.deck.findMany({
        where: { userId },
        include: { _count: { select: { cards: true } } },
    });
}

export type DeckEx = {
    id: string
    title: string
    createdAt: Date
    userId: number
}
export type Deck = {
    _count: {
        cards: number;
    };
} & {
    title: string;
    createdAt: Date;
    id: string;
    userId: number;
}