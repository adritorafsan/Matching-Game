import Card from "./Components/Card"
import GameHeader from "./Components/GameHeader"

const CardItems=[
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
  "🍇"
]

function App() {

  return (
    <>
     <div className="w-full h-screen bg-black text-white flex flex-col justify-center items-center">
        <GameHeader />
        <div className=" mt-6 grid grid-cols-4 gap-5">
          {CardItems.map((card)=>(
            <Card card={card}/>
          ))}
        </div>
     </div>
    </>
  )
}

export default App
