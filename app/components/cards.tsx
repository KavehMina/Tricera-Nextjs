// "use client";
// import { useState } from "react";

// const Cards = () => {
//   const [front, setFront] = useState("");
//   const [back, setBack] = useState("");
//   const deckId = 1;
//   const save = async () => {
//     const data = { front, back, deckId };
//     console.log(data);
//     console.log(JSON.stringify(data));
//     try {
//       const response = await fetch("/api/cards", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!response.ok) {
//         console.log("Failed to create card");
//       }
//       const newCard = await response.json();
//       console.log(newCard);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <div>
//       <input
//         placeholder="front"
//         value={front}
//         onChange={(e) => setFront(e.target.value)}
//       ></input>
//       <input
//         placeholder="back"
//         value={back}
//         onChange={(e) => setBack(e.target.value)}
//       ></input>
//       <button onClick={save}>add</button>
//     </div>
//   );
// };

// export default Cards;
