import { useState } from "react"

const TimerBlock = ({rotate}) => {
    const [moves, setMoves] = useState(0);
    const handleClick = () => {
        setMoves(move => move + 1);
    }
    return (
        <div className="flex flex-1 flex-col justify-between items-center gap-7 p-6 bg-mist-500 text-[#1f1f1f]"
             style={{transform: rotate ? "rotate(180deg)" : "rotate(0)"}}
             onClick={handleClick}
        >
            <span className="w-full text-right text-lg">Moves: {moves}</span>
            <span className="font-extrabold text-[5.5rem]">14:59</span>
            <span className="text-xl font-medium">15 min</span>
        </div>
    )
}

export default TimerBlock
