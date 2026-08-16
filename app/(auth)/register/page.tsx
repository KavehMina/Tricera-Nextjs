"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { HTTPMethods } from "@/app/utils/consts";
import { User } from "@/lib/models/user";
import Request from "../../utils/request";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  const handleRegister = async () => {
    try {
      const res = await Request<User>(HTTPMethods.Post, "/api/auth/register", {
        username,
        password,
        email,
      });
      if (res.ok) {
        setName(res.data.username);
        router.push("/");
      } else {
        console.error(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <div>{name}</div>
      <input
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      ></input>
      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      ></input>
      <input
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      ></input>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
