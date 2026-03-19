import React from 'react'

const WinMessage = ({moves}) => {
  return (
    <div className='text-4xl text-center text-green-500 font-bold shadow-2xl'>Congratulations You won the game <span>you needed {moves}moves</span></div>
  )
}

export default WinMessage