"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import { User } from "@/lib/models/user";
import Request from "../../utils/request";
import { HTTPMethods } from "@/app/utils/consts";
import detectEnter from "@/app/utils/detectEnter";
import Image from "next/image";

import { PasswordInput } from "@mantine/core";
import "@/app/styles/globals.css";
import VisibilityToggleIcon from "@/app/utils/visibilityToggle";

const Register = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleRegister = async () => {
    const username = usernameRef.current?.value;
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    try {
      const res = await Request<User>(HTTPMethods.Post, "/api/auth/register", {
        username,
        password,
        email,
      });
      if (res.ok) {
        router.push("/");
      } else {
        console.error(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form action={handleRegister} className="stack">
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            ref={usernameRef}
            id="username"
            placeholder="username"
            type="text"
            required
          ></input>
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            ref={emailRef}
            id="email"
            placeholder="email"
            type="email"
            required
          ></input>
        </div>
        <div className="field">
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
        <button
          type="submit"
          className="btn-primary"
          onKeyUp={(e) => detectEnter(handleRegister, e.key)}
        >
          Register
        </button>
      </form>
    </>
  );
};

export default Register;
