"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Listitem from "@/app/components/listitem";
import { HTTPMethods } from "@/app/utils/consts";
import Request from "@/app/utils/request";
import { Deck } from "@/lib/models/deck";
import "@/app/styles/globals.css";
import Loading from "@/app/components/loading";
import AddDialog from "./adddialog";
import DeleteDialog from "./deletedialog";
import EditDialog from "./editdialog";

const Decks = () => {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [editItem, setEditItem] = useState<Deck | null>(null);
  const [deleteItem, setDeleteItem] = useState<Deck | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function getDecks() {
      try {
        const res = await Request<Deck[]>(HTTPMethods.Get, "/api/decks");
        if (res.ok) {
          setDecks(res.data);
          setIsLoading(false);
        } else if (!res.ok) {
          console.error(res.data.error);
          router.push("/login");
        }
      } catch (error) {
        console.log(error);
      }
    }

    getDecks();
  }, []);

  return (
    <>
      <main>
        <Loading isLoading={isLoading}></Loading>
        <div className="container--wide">
          <div className="header">
            <h2 style={{ fontWeight: "500" }}>Decks</h2>
            <button className="btn-primary" onClick={() => setOpenAdd(true)}>
              Add new deck
            </button>
          </div>
          <div className="decks-list">
            {!isLoading && decks.length != 0 ? (
              decks
                .sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1))
                .map((deck, index) => {
                  return (
                    <Listitem
                      deck={deck}
                      onEdit={() => setEditItem(deck)}
                      onDelete={() => setDeleteItem(deck)}
                      key={deck.id}
                      idx={index}
                    ></Listitem>
                  );
                })
            ) : !isLoading ? (
              <div className="no-items" onClick={() => setOpenAdd(true)}>
                ¯\_(ツ)_/¯
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>
        <EditDialog
          opened={!!editItem}
          onClose={() => setEditItem(null)}
          deck={editItem}
          decks={decks}
          setDecks={setDecks}
        />

        <DeleteDialog
          opened={!!deleteItem}
          onClose={() => {
            setDeleteItem(null);
          }}
          deck={deleteItem}
          decks={decks}
          setDecks={setDecks}
        />

        <AddDialog
          opened={openAdd}
          onClose={() => setOpenAdd(false)}
          decks={decks}
          setDecks={setDecks}
        ></AddDialog>
      </main>
    </>
  );
};

export default Decks;
