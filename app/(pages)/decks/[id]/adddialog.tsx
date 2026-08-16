import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Image from "next/image";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import Snackbar from "@/app/components/snackbar";
import { HTTPMethods } from "@/app/utils/consts";
import detectEnter from "@/app/utils/detectEnter";
import Request from "@/app/utils/request";
import { Card } from "@/lib/models/card";
import "@/app/styles/globals.css";

type props = {
  opened: boolean;
  onClose: () => void;
  cards: Card[];
  setCards: Dispatch<SetStateAction<Card[]>>;
  deckId: string;
};
const Adddialog = ({ onClose, opened, cards, setCards, deckId }: props) => {
  const frontRef = useRef<HTMLInputElement>(null);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");

  const [isSnackOpen, { close: closeSnack, open: openSnack }] =
    useDisclosure(false);
  const [snackData, setSnackData] = useState({ msg: "", type: "err" });

  const cleanup = () => {
    setFront("");
    setBack("");
  };

  const handleSave = async (isSingle: boolean = false) => {
    try {
      const data = { front, back, deckId };
      const res = await Request<Card>(HTTPMethods.Post, "/api/cards", data);

      if (res.ok) {
        setCards([...cards, res.data]);
        setSnackData({ msg: "successfuly added new card", type: "succ" });
        openSnack();
      } else {
        setSnackData({ msg: res.data.error, type: "err" });
        openSnack();
      }
      cleanup();
      if (isSingle) onClose();
      else frontRef.current!.focus();
    } catch (error) {
      setSnackData({ msg: error as string, type: "err" });
      openSnack();
    }
  };
  return (
    <>
      <Modal
        onClose={() => {
          cleanup();
          onClose();
        }}
        opened={opened}
        withinPortal={false}
        withCloseButton={false}
      >
        <Modal.Header>
          <div>Add new card</div>
          <Image
            src={"/icons/close.svg"}
            alt=""
            width={25}
            height={25}
            onClick={() => {
              onClose();
              cleanup();
            }}
          ></Image>
        </Modal.Header>
        <div className="card-form" id="addcard">
          <div className="card-fields">
            <label htmlFor="front">Front</label>
            <input
              ref={frontRef}
              id="front"
              type="text"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              required
            ></input>
          </div>
          <div className="card-fields">
            <label htmlFor="back">Back</label>
            <input
              id="back"
              type="text"
              required
              value={back}
              onChange={(e) => setBack(e.target.value)}
              onKeyUp={(e) => detectEnter(() => handleSave(), e.key)}
            ></input>
          </div>
        </div>
        <div className="dialog-action">
          <button
            className="btn-neutral"
            onClick={() => {
              onClose();
              cleanup();
            }}
          >
            cancel
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              handleSave(true);
            }}
          >
            Save
          </button>
          <button
            form="addcard"
            className="btn-primary"
            onClick={() => handleSave()}
          >
            Save and add more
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

export default Adddialog;
