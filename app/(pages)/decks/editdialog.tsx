import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { HTTPMethods } from "@/app/utils/consts";
import Request from "@/app/utils/request";
import { Deck } from "@/lib/models/deck";
import "@/app/styles/globals.css";
import Image from "next/image";
import Snackbar from "@/app/components/snackbar";

type props = {
  opened: boolean;
  deck: Deck | null;
  onClose: () => void;
  decks: Deck[];
  setDecks: Dispatch<SetStateAction<Deck[]>>;
};
export const EditDialog = ({
  deck,
  onClose,
  opened,
  decks,
  setDecks,
}: props) => {
  const [isSnackOpen, { close: closeSnack, open: openSnack }] =
    useDisclosure(false);
  const [snackData, setSnackData] = useState({ msg: "", type: "err" });
  const titleRef = useRef<HTMLInputElement>(null);

  async function handleEdit() {
    const title = titleRef.current?.value;
    const res = await Request<Deck>(HTTPMethods.Put, `/api/decks/${deck?.id}`, {
      title,
    });
    if (res.ok) {
      onClose();
      openSnack();
      setDecks([...decks.filter((d) => d.id != deck?.id), res.data]);
      setSnackData({ msg: "successfuly edited", type: "succ" });
    } else {
      openSnack();
      setSnackData({ msg: res.data.error, type: "err" });
      console.log(res.data.error);
    }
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
          <div>Edit deck</div>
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
        <form action={handleEdit} id="edit">
          <div className="dialog-fields">
            <label htmlFor="title">Title</label>
            <input
              ref={titleRef}
              id="title"
              defaultValue={deck?.title}
              type="text"
              required
            ></input>
          </div>
          <div className="dialog-action">
            <button
              className="btn-neutral"
              type="reset"
              onClick={() => {
                onClose();
              }}
            >
              cancel
            </button>
            <button type="submit" form="edit" className="btn-primary">
              Save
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

export default EditDialog;
