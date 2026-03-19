
import Card from "./Components/Card"
import GameHeader from "./Components/GameHeader"
import WinMessage from "./Components/WinMessage";
import { useGameLogic } from "./Hooks/GameLogic";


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
 const {cards, score,moves,InitializeGame,HandleButtonClick,HandleCardClick,wingame}=useGameLogic(cardItems)
  return (
    <>
      <div className="w-full h-screen bg-black text-white flex flex-col justify-center items-center">
        <GameHeader score={score} moves={moves} onClick={HandleButtonClick} />
        {wingame && <WinMessage moves={moves} />}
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
