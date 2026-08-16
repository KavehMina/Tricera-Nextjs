import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Image from "next/image";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import Snackbar from "@/app/components/snackbar";
import { HTTPMethods } from "@/app/utils/consts";
import Request from "@/app/utils/request";
import { Card } from "@/lib/models/card";
import "@/app/styles/globals.css";

type props = {
  opened: boolean;
  card: Card | null;
  onClose: () => void;
  cards: Card[];
  setCards: Dispatch<SetStateAction<Card[]>>;
};
export const EditDialog = ({
  card,
  onClose,
  opened,
  cards,
  setCards,
}: props) => {
  const [isSnackOpen, { close: closeSnack, open: openSnack }] =
    useDisclosure(false);
  const [snackData, setSnackData] = useState({ msg: "", type: "err" });

  const frontRef = useRef<HTMLInputElement>(null);
  const backRef = useRef<HTMLInputElement>(null);

  async function handleEdit() {
    const front = frontRef.current?.value;
    const back = backRef.current?.value;
    try {
      const res = await Request<Card>(HTTPMethods.Put, `/api/cards`, {
        front,
        back,
        card,
      });
      if (res.ok) {
        setSnackData({ msg: "successfully edited card", type: "succ" });
        onClose();
        setCards([...cards.filter((c) => c.id != card?.id), res.data]);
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
        onClose={() => {
          onClose();
        }}
        opened={opened}
        withinPortal={false}
        withCloseButton={false}
      >
        <Modal.Header>
          <div>Edit card</div>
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
        <form action={handleEdit} className="card-form" id="editcard">
          <div className="card-fields">
            <label htmlFor="front">Front</label>
            <input
              ref={frontRef}
              id="front"
              type="text"
              defaultValue={card?.front}
            ></input>

            <label htmlFor="back">Back</label>
            <input
              ref={backRef}
              id="back"
              type="text"
              defaultValue={card?.back}
            ></input>
          </div>
        </form>
        <div className="dialog-action">
          <button
            className="btn-neutral"
            onClick={() => {
              onClose();
            }}
          >
            Cancel
          </button>
          <button className="btn-primary" type="submit" form="editcard">
            Save
          </button>
        </div>
      </Modal>
      <Snackbar
        opened={isSnackOpen}
        close={closeSnack}
        data={snackData}
      ></Snackbar>
    </>
  );
};

export default EditDialog;
