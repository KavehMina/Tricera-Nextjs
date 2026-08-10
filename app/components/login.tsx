// "use client";

// import { useState } from "react";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const handleLogin = async () => {
//     try {
//       const response = await fetch("/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });
//       if (!response.ok) {
//         console.log("Failed to login");
//       }
//       await response.json();
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <div>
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
//       <button onClick={handleLogin}>login</button>
//     </div>
//   );
// };

// export default Login;
