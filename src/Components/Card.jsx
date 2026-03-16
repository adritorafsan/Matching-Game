import { MdQuestionMark } from "react-icons/md";



 
 const Card = ({card}) => {
   return (
     <div className=" bg-gray-800 p-5 border rounded-xl shadow-2xl cursor-pointer border-gray-700 ">
        <div className=" text-6xl">
            <MdQuestionMark />
        </div> 
        <div className="text-5xl hidden">{card}</div>
     </div>
   )
 }
 
 export default Card