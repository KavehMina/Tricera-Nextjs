import { Card } from "@/lib/models/card"
import { Deck } from "@/lib/models/deck"
import { User, UserExtended } from "@/lib/models/user"

export enum HTTPMethods {
    Post = "POST",
    Get = "GET",
    Put = "PUT",
    Delete = "DELETE"
}

export const InitialCard: Card = {
    id: "",
    front: "",
    back: "",
    createdAt: new Date(),
    deckId: ""
}
export const InitialDeck: Deck = {
    id: "",
    title: "",
    userId: 0,
    createdAt: new Date(),
    _count: { cards: 0 }
}
export const InitialUser: UserExtended = {
    user: {
        id: "",
        email: "",
        passwordHash: "",
        username: "",
        createdAt: new Date(0)
    },
    numberOfCards: 0,
    numberOfDecks: 0
}