import { prisma } from "../db";


export async function createCard(front: string, back: string, deckId: number) {
    return prisma.card.create({
        data: {
            front,
            back,
            deckId,
        },
    });
}

export async function editCard(front: string, back: string, id: number) {
    return prisma.card.update({
        where: { id }, data: { front, back }
    })
}

export async function deleteCard(id: number) {
    const res = prisma.card.delete({
        where: { id }
    })
    return res
}

export async function getCardsByDeck(deckId: number) {
    return prisma.card.findMany({
        where: { deckId },
    });
}

export type Card = {
    id: string
    front: string
    back: string
    createdAt: Date
    deckId: string
}
