

const GameHeader = () => {
  return (
    <div className="bg-[#161326] border border-gray-800 shadow-xl rounded-2xl px-22 py-5  flex flex-col gap-y-3 justify-center items-center">
        <h1 className=" text-3xl font-medium text-white">🎮 Memory Card Game</h1>
        <div className=" flex gap-x-4">

        <p className=" text-xl text-center font-medium text-gray-300 max-w-[40%]"> Score : <span className="text-violet-800 text-3xl">0</span></p>
        <p className=" text-xl text-center font-medium text-gray-300 max-w-[40%]"> Moves : <span className="text-violet-800 text-3xl">0</span></p>
        </div>
    </div>
  )
}

export default GameHeader