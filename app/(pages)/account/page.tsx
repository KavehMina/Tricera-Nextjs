"use client";
import { HTTPMethods, InitialUser } from "@/app/utils/consts";
import Request from "@/app/utils/request";
import { User, UserExtended } from "@/lib/models/user";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import "@/app/styles/globals.css";
import Loading from "@/app/components/loading";
import Deletedialog from "./deletedialog";

const Account = () => {
  const [user, setUser] = useState<UserExtended>(InitialUser);
  const [isOpen, setIsOpen] = useState(false);

  const usernameRef = useRef<HTMLInputElement>(null);

  const [canEdit, setCanEdit] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    if (e.target.value != usernameRef.current?.defaultValue) {
      setCanEdit(true);
    } else {
      setCanEdit(false);
    }
  }

  async function handleEdit() {
    try {
      const username = usernameRef.current?.value;
      const res = await Request<User>(HTTPMethods.Put, "/api/auth/user", {
        username,
      });
      if (res.ok) {
        setUser({ ...user, user: res.data });
        setCanEdit(false);
      } else {
        console.log(res.data.error);
      }
    } catch (error) {
      console.log(error as string);
    }
  }

  useEffect(() => {
    async function getUser() {
      const res = await Request<UserExtended>(
        HTTPMethods.Get,
        "/api/auth/user?query=info",
      );
      if (res.ok) {
        setUser(res.data);
      }
    }
    getUser();
  }, []);

  return (
    <>
      <main>
        <Loading isLoading={!user}></Loading>
        <div className="container--wide">
          <div className="header">
            <h2>{user.user?.username}</h2>
          </div>
          <div className="account">
            <div className="account-fields">
              <form action={handleEdit} className="account-form">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    placeholder="email"
                    type="email"
                    defaultValue={user.user?.email}
                    disabled
                  ></input>
                </div>
                <div className="field">
                  <label htmlFor="username">Username</label>
                  <input
                    ref={usernameRef}
                    id="username"
                    placeholder="username"
                    type="text"
                    defaultValue={user.user?.username}
                    onChange={(e) => handleChange(e)}
                  ></input>
                </div>
                <button
                  className="btn-primary"
                  type="submit"
                  disabled={!canEdit}
                >
                  Save
                </button>
              </form>
            </div>
            <div className="account-info">
              <div className="field">
                <div className="field">
                  <label>Joined:</label>
                  <div>{new Date(user.user?.createdAt).toDateString()}</div>
                </div>
                <div className="field">
                  <label>Decks:</label>
                  <div>{user.numberOfDecks}</div>
                </div>
                <div className="field">
                  <label>Cards:</label>
                  <div>{user.numberOfCards}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="account-delete">
            <div>
              <h4>Delete account</h4>
              <span>All your decks and cards will be deleted!</span>
            </div>
            <button className="btn-danger" onClick={() => setIsOpen(true)}>
              Delete
            </button>
          </div>
        </div>
      </main>
      <Deletedialog
        opened={isOpen}
        onClose={() => setIsOpen(false)}
      ></Deletedialog>
    </>
  );
};

export default Account;
