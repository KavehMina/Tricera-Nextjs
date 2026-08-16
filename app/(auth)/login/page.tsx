"use client";

import { PasswordInput, Tabs } from "@mantine/core";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { HTTPMethods } from "@/app/utils/consts";
import detectEnter from "@/app/utils/detectEnter";
import Request from "@/app/utils/request";
import VisibilityToggleIcon from "@/app/utils/visibilityToggle";
import type { User } from "@/lib/models/user";
import "@/app/styles/globals.css";
import Register from "../register/register";

const Login = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<string | null>("login");
  const router = useRouter();

  const handleLogin = async () => {
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    try {
      const res = await Request<User>(HTTPMethods.Post, "/api/auth/login", {
        email,
        password,
      });
      if (res.ok) {
        console.info(res.data.username);
        router.push("/");
      } else {
        console.log(res.data.error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="auth-page">
      <div className="tabs-container">
        <div className="auth-brand">
          <h1>Flashcards</h1>
          <p>{activeTab === "login" ? "Sign in" : "Sign up"} to continue</p>
        </div>
        <Tabs value={activeTab} onChange={setActiveTab} defaultValue="login">
          <Tabs.List>
            <Tabs.Tab value="login">Login</Tabs.Tab>
            <Tabs.Tab value="register">Register</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="login">
            <form action={handleLogin} className="stack">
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
                onKeyUp={(e) => detectEnter(handleLogin, e.key)}
              >
                Login
              </button>
            </form>
          </Tabs.Panel>

          <Tabs.Panel value="register">
            <Register></Register>
          </Tabs.Panel>
        </Tabs>
      </div>
    </div>
  );
};

export default Login;
