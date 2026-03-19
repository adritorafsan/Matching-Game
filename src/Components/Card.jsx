
import { MdQuestionMark } from "react-icons/md";




const Card = ({ card, onClick }) => {




  return (
    <div onClick={() => onClick(card)} className={`${card.isMatched === true && "border border-green-500 shadow-green-500 shadow-sm"} bg-gray-800 p-5 border rounded-xl shadow-2xl cursor-pointer border-gray-700 hover:scale-105`}>
      {/*  
         */}
      {card.isFlipped === true ? (<div className={` text-5xl`}>{card.value}</div>) : (<div className=" text-5xl">
        <MdQuestionMark />
      </div>)}
    </div>
  )
}

export default Card