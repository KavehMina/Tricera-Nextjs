"use client";

import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { User } from "@/lib/models/user";
import Request from "../../utils/request";
import { HTTPMethods } from "@/app/utils/consts";
import Register from "../register/register";
import detectEnter from "@/app/utils/detectEnter";

import { Tabs, PasswordInput } from "@mantine/core";
import "@/app/styles/globals.css";
import VisibilityToggleIcon from "@/app/utils/visibilityToggle";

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
        console.error(res.data.error);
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
          <p>{activeTab == "login" ? "Sign in" : "Sign up"} to continue</p>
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
