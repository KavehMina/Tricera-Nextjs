import { Deck } from "@/lib/models/deck";
import Link from "next/link";
import "@/app/styles/globals.css";
import Image from "next/image";

type prop = {
  deck: Deck;
  onEdit: () => void;
  onDelete: () => void;
};
const Listitem = ({ deck, onEdit, onDelete }: prop) => {
  return (
    <Link href={`/decks/${deck.id}`} className="decks-list-item">
      <div className="title-container">
        <span>{deck.title}</span>
        <span>
          [{deck._count?.cards ?? 0}] card{deck._count?.cards == 1 ? "" : "s"}
        </span>
      </div>
      <div className="buttons-container">
        <button
          className="btn-ghost btn-sm"
          onClick={(e) => {
            e.preventDefault();
            onEdit();
          }}
        >
          Edit{" "}
          <Image src={"/icons/edit.svg"} alt="" width={25} height={25}></Image>
        </button>
        <button
          className="btn-danger btn-sm"
          onClick={(e) => {
            e.preventDefault();
            onDelete();
          }}
        >
          Delete{" "}
          <Image
            src={"/icons/delete.svg"}
            alt=""
            width={25}
            height={25}
          ></Image>
        </button>
      </div>
    </Link>
  );
};

export default Listitem;
