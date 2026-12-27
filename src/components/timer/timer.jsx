import { Button } from "@base-ui/react"
import { Play, RotateCw, TimerIcon, Volume2Icon } from "lucide-react"
import TimerBlock from "./timer-block"
import { Link } from "react-router"
import { useEffect, useRef, useState } from "react"

const Timer = () => {
    const timer = [
        { duration: 15, increment: 0, label: "10 min", moves: 0 },
        { duration: 11, increment: 0, label: "10 min", moves: 0 }
    ];
    const [activePlayer, setActivePlayer] = useState(null);
    const initialTimes = timer.map(({ duration }) => duration * 1000);
    const [times, setTimes] = useState(initialTimes);
    const timesRef = useRef(initialTimes);
    const lastTickAt = useRef(null);

    const handleBlockClick = (player) => {
        const now = performance.now();

        if (activePlayer === null) {
            if (timesRef.current.some((time) => time <= 0)) return;

            lastTickAt.current = now;
            setActivePlayer(player);
            return;
        }

        if (player === activePlayer) return;

        const elapsed = now - lastTickAt.current;
        const updatedTimes = [...timesRef.current];
        updatedTimes[activePlayer] = Math.max(0, updatedTimes[activePlayer] - elapsed);
        timesRef.current = updatedTimes;
        setTimes(updatedTimes);
        lastTickAt.current = now;

        setActivePlayer(updatedTimes[activePlayer] > 0 ? player : null);
    }

    useEffect(() => {
        if (activePlayer === null) return;

        const intervalId = window.setInterval(() => {
            const now = performance.now();
            const elapsed = now - lastTickAt.current;
            const updatedTimes = [...timesRef.current];
            updatedTimes[activePlayer] = Math.max(0, updatedTimes[activePlayer] - elapsed);
            timesRef.current = updatedTimes;
            setTimes(updatedTimes);
            lastTickAt.current = now;

            if (updatedTimes[activePlayer] === 0) {
                setActivePlayer(null);
            }
        }, 50);

        return () => window.clearInterval(intervalId);
    }, [activePlayer]);

    return (
        <div className="w-full min-h-svh flex flex-col justify-between">
            <TimerBlock
                rotate={true}
                data={{
                    label: timer[0].label,
                    time: times[0]
                }}
                clickHandler={() => handleBlockClick(1)}
            />
            <div className="grid grid-cols-4 place-items-center p-6">
                <Button variant="outline" size="icon"><RotateCw /></Button>
                <Button variant="outline" size="icon"><Play /></Button>
                <Link to="/timer-controls">
                    <Button variant="outline" size="icon"><TimerIcon /></Button>
                </Link>
                <Button variant="outline" size="icon"><Volume2Icon /></Button>
            </div>
            <TimerBlock
                rotate={false}
                data={{
                    label: timer[1].label,
                    time: times[1]
                }}
                clickHandler={() => handleBlockClick(0)}
            />
        </div>
    )
}

export default Timer
