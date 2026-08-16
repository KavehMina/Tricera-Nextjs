import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Image from "next/image";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import Snackbar from "@/app/components/snackbar";
import { HTTPMethods } from "@/app/utils/consts";
import Request from "@/app/utils/request";
import { Deck } from "@/lib/models/deck";
import "@/app/styles/globals.css";

type props = {
  opened: boolean;
  deck: Deck | null;
  onClose: () => void;
  decks: Deck[];
  setDecks: Dispatch<SetStateAction<Deck[]>>;
};

const DeleteDialog = ({ deck, onClose, opened, decks, setDecks }: props) => {
  const [isSnackOpen, { close: closeSnack, open: openSnack }] =
    useDisclosure(false);
  const [snackData, setSnackData] = useState({ msg: "", type: "err" });
  const delRef = useRef<HTMLButtonElement>(null);
  async function handleDelete() {
    const res = await Request(HTTPMethods.Delete, `/api/decks/${deck?.id}`);
    if (res.ok) {
      onClose();
      openSnack();
      setDecks(decks.filter((d) => d.id != deck?.id));
      setSnackData({ msg: "successfuly deleted", type: "succ" });
    } else {
      openSnack();
      setSnackData({ msg: res.data.error, type: "err" });
      console.log(res.data.error);
    }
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
          <div>Delete deck</div>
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

        <form action={handleDelete} id="deletedeck">
          <div className="dialog-fields">
            Are you sure you want to delete deck {deck?.title}?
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
            <button
              type="submit"
              form="deletedeck"
              className="btn-danger"
              ref={delRef}
            >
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
