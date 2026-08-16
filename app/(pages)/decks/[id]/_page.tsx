// 'use client'
// import { useEffect, useState, useRef } from 'react'
// import Request from '../../../utils/request'
// import { Card } from '@/lib/models/card'
// import { Deck } from '@/lib/models/deck'
// import { notFound } from 'next/navigation'
// import { HTTPMethods, InitialDeck } from '@/app/utils/consts'
// import CardItem from '@/app/components/card'
// import '@/app/styles/globals.css'
// import Adddialog from './adddialog'

// const Cards = ({ params }: { params: Promise<{ id: string }> }) => {
//   const frontRef = useRef<HTMLInputElement>(null)
//   const backRef = useRef<HTMLInputElement>(null)

//   const [cards, setCards] = useState<Card[]>([])
//   const [deck, setDeck] = useState<Deck>(InitialDeck)
//   const [deckId, setDeckId] = useState(0)

//   useEffect(() => {
//     async function getCards() {
//       try {
//         const { id: idStr } = await params
//         const id = Number(idStr)
//         if (Number.isNaN(id)) notFound()
//         setDeckId(id)
//         const res = await Request<{ cards: Card[]; deck: Deck }>(
//           HTTPMethods.Get,
//           `/api/decks/${id}`,
//         )
//         if (res.ok) {
//           setDeck(res.data.deck)
//           setCards(res.data.cards)
//         }
//       } catch (error) {
//         console.log(error)
//       }
//     }
//     getCards()
//   }, [])

//   const handleSave = async () => {
//     const front = frontRef.current?.value
//     const back = backRef.current?.value
//     try {
//       const data = { front, back, deckId }
//       const res = await Request<Card>(HTTPMethods.Post, '/api/cards', data)

//       if (!res.ok) {
//         console.log('Failed to create card')
//       }
//       if (res.ok) {
//         setCards([...cards, res.data])
//         frontRef.current = null
//         backRef.current = null
//       }
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   return (
//     <>
//       <main>
//         <div className="container--wide">
//           <div className="header">
//             <h2>{deck.title}</h2>
//             <button className="btn-primary">Add new card</button>
//             {/* <form action={handleSave} className="card-form">
//             <h5>Add new card</h5>
//             <div className="row">
//               <div className="card-field">
//                 <label htmlFor="front"> Front</label>
//                 <input ref={frontRef} id="front" placeholder="front"></input>
//               </div>
//               <div className="card-field">
//                 <label htmlFor="back"> Back</label>
//                 <input ref={backRef} id="back" placeholder="back"></input>
//               </div>
//               <div className="card-field">
//                 <button type="submit" className="btn-primary">
//                   +
//                 </button>
//               </div>
//             </div>
//           </form> */}
//           </div>
//           <div className="cards-list">
//             {cards.map((card) => {
//               return <CardItem key={card.id} card={card}></CardItem>
//             })}
//           </div>
//         </div>
//       </main>
//     </>
//   )
// }

// export default Cards
