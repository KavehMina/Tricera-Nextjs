// "use client";

// import { useState } from "react";

// const Decks = () => {
//   const [title, setTitle] = useState("");
//   const save = async () => {
//     try {
//       const userId = 1;
//       const response = await fetch("/api/decks", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ title, userId }),
//       });
//       if (!response.ok) {
//         console.log("Failed to create deck");
//       }
//       const newDeck = await response.json();
//       console.log(newDeck);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <div>
//       <input
//         placeholder="title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       ></input>
//       <button onClick={save}>save</button>
//     </div>
//   );
// };

// export default Decks;
