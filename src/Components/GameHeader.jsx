

const GameHeader = ({score,moves,onClick}) => {
  return (
    <div className="bg-[#161326] border border-gray-800 shadow-xl rounded-2xl px-22 py-5  flex flex-col gap-y-3 justify-center items-center">
        <h1 className=" text-3xl font-medium text-white">🎮 Memory Card Game</h1>
        <div className=" flex gap-x-4">

        <p className=" text-xl text-center font-medium text-gray-300 max-w-[40%]"> Score : <span className="text-violet-800 text-3xl">{score}</span></p>
        <p className=" text-xl text-center font-medium text-gray-300 max-w-[40%]"> Moves : <span className="text-violet-800 text-3xl">{moves}</span></p>
        </div>
        <button onClick={onClick}  className="cursor-pointer text-white text-lg font-medium bg-violet-800 rounded-xl px-2 py-3 ">New Game</button>
    </div>
  )
}

export default GameHeader