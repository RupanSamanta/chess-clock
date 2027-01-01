import formatTime from "./format-time"

const TimerBlock = ({ data, rotate, clickHandler, style }) => {
    const formattedTime = formatTime(data.time);
    return (
        <div className="flex flex-1 flex-col justify-between items-center gap-7 p-6 bg-primary text-[#1f1f1f]"
            style={{ 
                transform: rotate ? "rotate(180deg)" : "rotate(0)",
                backgroundColor: formattedTime == 0 ? "tomato" : "",
                ...style
             }}
            onClick={()=> {
                clickHandler();
            }}
        >
            <span className="w-full text-right text-md">
                Moves: {data.moves}
            </span>
            <span className="font-extrabold text-[6rem]">
                {formattedTime}
            </span>
            <span className="font-normal text-md border border-dashed border-accent px-2.5 py-1 rounded-lg">
                {data.label}
            </span>
        </div>
    )
}

export default TimerBlock
