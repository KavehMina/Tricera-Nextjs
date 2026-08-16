import { Dialog } from "@mantine/core";
import "@/app/styles/dialog.css";

type prop = {
  opened: boolean;
  close: () => void;
  data: { msg: string; type: string };
};
const Snackbar = ({ opened, close, data }: prop) => {
  if (opened) {
    setTimeout(
      () => {
        close();
      },
      data.type == "err" ? 3000 : 1000,
    );
  }
  return (
    <Dialog opened={opened} onClose={close}>
      <div className={data.type == "err" ? "snackbar err" : "snackbar succ"}>
        {data.msg}
      </div>
    </Dialog>
  );
};

export default Snackbar;
