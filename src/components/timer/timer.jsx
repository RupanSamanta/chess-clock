import { Button } from "@base-ui/react"
import { Play, RotateCw, TimerIcon, Volume2Icon } from "lucide-react"
import TimerBlock from "./timer-block"
import { Link } from "react-router"

const Timer = () => {
    return (
        <div className="w-full min-h-svh flex flex-col justify-between">
            <TimerBlock rotate={true} />
            <div className="grid grid-cols-4 place-items-center p-5">
                <Button variant="outline" size="icon"><RotateCw /></Button>
                <Button variant="outline" size="icon"><Play /></Button>
                <Link to="/timer-controls">
                    <Button variant="outline" size="icon"><TimerIcon /></Button>
                </Link>
                <Button variant="outline" size="icon"><Volume2Icon /></Button>
            </div>
            <TimerBlock rotate={false} />
        </div>
    )
}

export default Timer
