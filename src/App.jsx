import { useState, useEffect } from "react";
import Card from "./Components/Card"
import GameHeader from "./Components/GameHeader"


const cardItems = [
  "🍒",
  "🍉",
  "🍌",
  "🍎",
  "🥭",
  "🥝",
  "🍍",
  "🍇",
  "🍒",
  "🍉",
  "🍌",
  "🍎",
  "🥭",
  "🥝",
  "🍍",
  "🍇",
];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedcards, setFlippedcards] = useState([]);
  const [matchedcards, setMatchedcards] = useState([]);
  const [score,setScore]= useState(0);
  const [moves,setMoves]= useState(0);
  const InitializeGame = () => {
    const finalCards = cardItems.map((value, index) => (
      {
        id: index,
        value,
        isFlipped: false,
        isMatched: false
      }
    ))
    setCards(finalCards);
  }

  useEffect(() => {
    InitializeGame()
  }, [])

  const HandleCardClick = (card) => {

    if (card.isFlipped === true || card.isMatched === true) {
      return;
    }

    
      const UpadatedCards = cards.map((c) => {
        if (card.id === c.id) {
          return { ...c, isFlipped: true }
        }
        else {
          return c
        }
      })

      setCards(UpadatedCards)
   
    const newFlippedCards = [...flippedcards, card.id];

    setFlippedcards(newFlippedCards);

    if (flippedcards.length === 1) {
      const firstCard = cards[flippedcards[0]];
      if (firstCard.value === card.value) {
        setScore((prev)=>prev+1)
        setTimeout(() => {
          setMatchedcards((prev)=>[...prev, firstCard.id , card.id]);

          setCards((prev)=>prev.map((c)=>{
            if (c.id === card.id || c.id === firstCard.id) {
              return {...c,isMatched: true};
            }
            else {return c}

          }) )
          setFlippedcards([])
        }, 500);
      }

      else {
        setTimeout(() => {

          const flippedBackCards = UpadatedCards.map((c) => {
            if (flippedcards.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            }
            else {
              return c
            }
          })
          setCards(flippedBackCards)
          setFlippedcards([])
        }, 1000);
      }
      setMoves((prev)=>prev+1)
    }




  }

  const HandleButtonClick =()=>{
    setScore(0)
    setMoves(0)
    const finalCards = cardItems.map((value, index) => (
      {
        id: index,
        value,
        isFlipped: false,
        isMatched: false
      }
    ))
    setCards(finalCards);
  }

  return (
    <>
      <div className="w-full h-screen bg-black text-white flex flex-col justify-center items-center">
        <GameHeader score={score} moves={moves} onClick={HandleButtonClick}/>
        <div className="mt-6 grid grid-cols-4 gap-5">
          {cards.map((card) => (
            <Card onClick={HandleCardClick} key={card.id} card={card} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App
