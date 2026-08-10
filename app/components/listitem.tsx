import { Deck } from "@/lib/models/deck";
import Link from "next/link";
import "@/app/styles/globals.css";
import Image from "next/image";

type prop = {
  deck: Deck;
  onEdit: () => void;
  onDelete: () => void;
  idx: number;
};
const Listitem = ({ deck, onEdit, onDelete, idx }: prop) => {
  function setBadgeColor() {
    switch (idx % 3) {
      case 1:
        return "first badge";
      case 2:
        return "second badge";
      case 0:
        return "third badge";
      default:
        return "";
    }
  }
  return (
    <Link href={`/decks/${deck.id}`} className="decks-list-item">
      <div className="title-container">
        <span>{deck.title}</span>
        <div className={setBadgeColor()}>
          {deck._count?.cards ?? 0}
          {/* [{deck._count?.cards ?? 0}] card{deck._count?.cards == 1 ? "" : "s"} */}
        </div>
      </div>
      <div className="buttons-container">
        <button
          className="btn-secondary btn-sm"
          onClick={(e) => {
            e.preventDefault();
            onEdit();
          }}
        >
          {/* Edit{" "} */}
          <Image src={"/icons/edit.svg"} alt="" width={25} height={25}></Image>
        </button>
        <button
          className="btn-danger btn-sm"
          onClick={(e) => {
            e.preventDefault();
            onDelete();
          }}
        >
          {/* Delete{" "} */}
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
