"use client";
import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { Deck } from "@/lib/models/deck";
import { HTTPMethods } from "@/app/utils/consts";
import Request from "@/app/utils/request";
// import detectEnter from "@/app/utils/detectEnter";
import "@/app/styles/globals.css";
import Snackbar from "@/app/components/snackbar";
import Image from "next/image";

type props = {
  opened: boolean;
  onClose: () => void;
  decks: Deck[];
  setDecks: Dispatch<SetStateAction<Deck[]>>;
};
export const AddDialog = ({ onClose, opened, decks, setDecks }: props) => {
  const [isSnackOpen, { close: closeSnack, open: openSnack }] =
    useDisclosure(false);
  const [snackData, setSnackData] = useState({ msg: "", type: "err" });
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    const t = inputRef.current?.value;
    try {
      const res = await Request<Deck>(HTTPMethods.Post, "/api/decks", {
        title: t,
      });
      if (!res.ok) {
        console.log(res.data);
        setSnackData({ msg: res.data.error, type: "err" });
        openSnack();
      }
      if (res.ok) {
        onClose();
        setSnackData({ msg: "successfuly added new deck", type: "succ" });
        openSnack();
        setDecks([...decks, res.data]);
      }
    } catch (error) {
      openSnack();
      console.log(error);
      setSnackData({ msg: error as string, type: "err" });
    }
  };
  return (
    <>
      <Modal
        onClose={() => {
          onClose();
          closeSnack();
        }}
        withCloseButton={false}
        opened={opened}
        withinPortal={false}
      >
        <Modal.Header>
          <div>Add new deck</div>
          <Image
            src={"/icons/close.svg"}
            alt=""
            width={25}
            height={25}
            onClick={() => {
              onClose();
              closeSnack();
            }}
          ></Image>
        </Modal.Header>
        <form action={handleSave} id="addnew">
          <div className="dialog-fields">
            <label htmlFor="title">Title</label>
            <input ref={inputRef} id="title" type="text"></input>
          </div>
          <div className="dialog-action">
            <button
              className="btn-neutral"
              type="reset"
              onClick={() => {
                onClose();
                closeSnack();
              }}
            >
              cancel
            </button>
            <button className="btn-primary" type="submit" form="addnew">
              save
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

export default AddDialog;
