"use client";
import { useEffect, useState } from "react";
import Request from "../../../utils/request";
import { Card } from "@/lib/models/card";
import { Deck } from "@/lib/models/deck";
import { HTTPMethods, InitialDeck } from "@/app/utils/consts";
import CardItem from "@/app/components/card";
import "@/app/styles/globals.css";
import Adddialog from "./adddialog";
import EditDialog from "./editdialog";
import DeleteDialog from "./deletedialog";
import Loading from "@/app/components/loading";
import Image from "next/image";
import Link from "next/link";

const Cards = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [deck, setDeck] = useState<Deck>(InitialDeck);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editItem, setEditItem] = useState<Card | null>(null);
  const [deleteItem, setDeleteItem] = useState<Card | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const deckId = Number(window.location.pathname.split("/").pop());
    async function getCards() {
      try {
        const res = await Request<{ cards: Card[]; deck: Deck }>(
          HTTPMethods.Get,
          `/api/decks/${deckId}`,
        );
        if (res.ok) {
          setDeck(res.data.deck);
          setCards(res.data.cards);
          setIsLoading(false);
        } else {
          console.log(res.data); //snack
        }
      } catch (error) {
        console.log(error);
      }
    }
    getCards();
  }, []);

  return (
    <>
      <main>
        <Loading isLoading={isLoading}></Loading>
        <div className="container--wide">
          <div className="cards-header">
            <div className="header-inner-left">
              <Link href={"/decks"} style={{ display: "flex" }}>
                <Image
                  src={"/icons/back.svg"}
                  alt=""
                  width={35}
                  height={35}
                ></Image>
              </Link>

              <h2>{deck.title}</h2>
              <div className="badge second">{cards.length}</div>
            </div>
            <button className="btn-primary" onClick={() => setIsAddOpen(true)}>
              Add new card
            </button>
          </div>
          <div className="cards-list">
            {cards.length != 0 ? (
              cards
                .sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1))
                .map((card) => {
                  return (
                    <CardItem
                      key={card.id}
                      card={card}
                      setEditItem={setEditItem}
                      setDeleteItem={setDeleteItem}
                    ></CardItem>
                  );
                })
            ) : !isLoading ? (
              <div className="no-items" onClick={() => setIsAddOpen(true)}>
                ¯\_(ツ)_/¯
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>
        <Adddialog
          opened={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          cards={cards}
          setCards={setCards}
          deckId={deck.id}
        ></Adddialog>
        <EditDialog
          opened={!!editItem}
          onClose={() => setEditItem(null)}
          card={editItem}
          cards={cards}
          setCards={setCards}
        ></EditDialog>
        <DeleteDialog
          opened={!!deleteItem}
          onClose={() => setDeleteItem(null)}
          card={deleteItem}
          cards={cards}
          setCards={setCards}
        ></DeleteDialog>
      </main>
    </>
  );
};

export default Cards;
