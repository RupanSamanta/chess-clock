import { useState } from "react"
import formatTime from "./format-time"

const TimerBlock = ({ data, rotate, clickHandler }) => {
    const [moves, setMoves] = useState(0);
    return (
        <div className="flex flex-1 flex-col justify-between items-center gap-7 p-6 bg-mist-500 text-[#1f1f1f]"
            style={{ transform: rotate ? "rotate(180deg)" : "rotate(0)" }}
            onClick={()=> {
                clickHandler();
                setMoves(moves => moves + 1);
            }}
        >
            <span className="w-full text-right text-md">
                Moves: {moves}
            </span>
            <span className="font-extrabold text-[5.2rem]">
                {formatTime(data.time)}
            </span>
            <span className="font-normal text-md border border-dashed border-accent px-2.5 py-1 rounded-lg">
                {data.label}
            </span>
        </div>
    )
}

export default TimerBlock
