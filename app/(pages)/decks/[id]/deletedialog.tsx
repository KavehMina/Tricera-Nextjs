import { Dispatch, SetStateAction, useRef, useState } from "react";
import Image from "next/image";
import { Modal } from "@mantine/core";
import { Card } from "@/lib/models/card";
import Request from "@/app/utils/request";
import { HTTPMethods } from "@/app/utils/consts";
import "@/app/styles/globals.css";
import { useDisclosure } from "@mantine/hooks";
import Snackbar from "@/app/components/snackbar";

type props = {
  opened: boolean;
  card: Card | null;
  onClose: () => void;
  cards: Card[];
  setCards: Dispatch<SetStateAction<Card[]>>;
};
const DeleteDialog = ({ card, onClose, opened, cards, setCards }: props) => {
  const [isSnackOpen, { close: closeSnack, open: openSnack }] =
    useDisclosure(false);
  const [snackData, setSnackData] = useState({ msg: "", type: "err" });
  const delRef = useRef<HTMLButtonElement>(null);
  async function handleDelete() {
    try {
      const res = await Request<Card>(HTTPMethods.Delete, "/api/cards", {
        card,
      });
      if (res.ok) {
        setSnackData({ msg: "successfully deleted card", type: "succ" });
        setCards([...cards.filter((c) => c.id != card?.id)]);
        onClose();
      } else {
        setSnackData({ msg: res.data.error, type: "err" });
      }
    } catch (error) {
      setSnackData({ msg: error as string, type: "err" });
    }
    openSnack();
  }
  return (
    <>
      <Modal
        onClose={onClose}
        opened={opened}
        withinPortal={false}
        withCloseButton={false}
      >
        <Modal.Header>
          <div>Delete card</div>
          <Image
            src={"/icons/close.svg"}
            alt=""
            width={25}
            height={25}
            onClick={() => {
              onClose();
            }}
          ></Image>
        </Modal.Header>
        <form action={handleDelete} id="deletecard" className="card-form">
          <div className="card-fields">
            Are you sure you want to delete {card?.front}?
          </div>
          <div className="dialog-action">
            <button
              className="btn-neutral"
              type="reset"
              onFocusCapture={() => delRef.current?.focus()}
              onClick={() => {
                onClose();
              }}
            >
              Cancel
            </button>
            <button ref={delRef} className="btn-danger" type="submit">
              Delete
            </button>
          </div>
        </form>
      </Modal>
      <Snackbar
        opened={isSnackOpen}
        close={closeSnack}
        data={snackData}
      ></Snackbar>
    </>
  );
};

export default DeleteDialog;
