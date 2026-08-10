"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { User } from "@/lib/models/user";
import { HTTPMethods } from "../utils/consts";
import Request from "../utils/request";
import Link from "next/link";
import "@/app/styles/globals.css";

const Navbar = () => {
  const [user, setUser] = useState("");

  const router = useRouter();

  useEffect(() => {
    async function getUser() {
      const res = await Request<User>(HTTPMethods.Get, "/api/auth/user");
      if (res.ok) setUser(res.data.username);
    }
    getUser();
  }, []);

  const handleLogout = async () => {
    const res = await Request("POST", "/api/auth/logout");
    if (res.ok) {
      console.log(res.data);
      router.push("/login");
    }
  };
  return (
    <>
      <header className="navbar">
        <div className="navbar-inner container--wide">
          <Link href="/" className="brand">
            Flashcards
          </Link>
          <nav className="navbar-links">
            <Link href="/">Home</Link>
            {/* <Link href="/decks">Decks</Link> */}
            <Link href="/account">Account</Link>
          </nav>
          <div className="navbar-user">
            <span className="user-name">{user}</span>
            <form action={handleLogout}>
              <button type="submit" className="btn-neutral btn-sm">
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
