// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";

// const Register = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");
//   const router = useRouter();

//   const handleRegister = async () => {
//     try {
//       const response = await fetch("/api/auth/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password, email }),
//       });
//       if (!response.ok) {
//         console.log("Failed to register");
//       }
//       const a = await response.json();
//       setName(a.username);
//       router.push("/");
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <div>
//       <div>{name}</div>
//       <input
//         placeholder="username"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//       ></input>
//       <input
//         placeholder="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       ></input>
//       <input
//         placeholder="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       ></input>
//       <button onClick={handleRegister}>Register</button>
//     </div>
//   );
// };

// export default Register;
