import { Modal, PasswordInput } from "@mantine/core";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { HTTPMethods } from "@/app/utils/consts";
import Request from "@/app/utils/request";
import VisibilityToggleIcon from "@/app/utils/visibilityToggle";
import { User } from "@/lib/models/user";

type props = {
  opened: boolean;
  onClose: () => void;
};
const Deletedialog = ({ opened, onClose }: props) => {
  const passwordRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  async function handleDelete() {
    const password = passwordRef.current?.value;
    try {
      const res = await Request<User>(HTTPMethods.Delete, "/api/auth/user", {
        password,
      });
      if (res.ok) router.push("/");
      else console.log(res.data.error);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withinPortal={false}
      withCloseButton={false}
    >
      <Modal.Header>
        <div>Delete account</div>
        <Image
          src={"/icons/close.svg"}
          alt=""
          width={25}
          height={25}
          onClick={onClose}
        ></Image>
      </Modal.Header>
      <form action={handleDelete} id="addnew" className="card-form">
        <div className="card-fields">
          Enter your password to delete your account.
        </div>
        <div className="card-fields">
          <label htmlFor="password">Password</label>
          <PasswordInput
            ref={passwordRef}
            id="password"
            type="password"
            placeholder="password"
            required
            visibilityToggleIcon={VisibilityToggleIcon}
          ></PasswordInput>
        </div>
        <div className="dialog-action">
          <button className="btn-neutral" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default Deletedialog;
