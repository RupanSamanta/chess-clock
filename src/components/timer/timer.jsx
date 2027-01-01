import { useEffect, useRef, useState } from "react";
import TimerBlock from "./timer-block";
import TimerControl from "./timer-control";

const Timer = () => {
    const timer = [
        { id: "ten-minutes", label: "10 min", duration: 600, increment: 0 },
        { id: "ten-minutes", label: "10 min", duration: 600, increment: 0 },
    ];
    const [activePlayer, setActivePlayer] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const initialTimes = timer.map(({ duration }) => duration * 1000);
    const [times, setTimes] = useState(initialTimes);
    const timesRef = useRef(initialTimes);
    const lastTickAt = useRef(null);
    const [moves, setMoves] = useState([0, 0]);

    const handleBlockClick = (player) => {
        const now = performance.now();

        if (activePlayer === null) {
            if (timesRef.current.some((time) => time <= 0)) return;

            lastTickAt.current = now;
            setActivePlayer(player);
            setIsRunning(true);
            return;
        }

        if (!isRunning) return;
        if (player === activePlayer) return;

        setMoves((moves) => {
            const updatedMoves = [...moves];
            updatedMoves[activePlayer] += 1;
            return updatedMoves;
        });

        const elapsed = now - lastTickAt.current;
        const updatedTimes = [...timesRef.current];
        updatedTimes[activePlayer] = Math.max(0, updatedTimes[activePlayer] - elapsed);
        timesRef.current = updatedTimes;
        setTimes(updatedTimes);
        lastTickAt.current = now;

        if (updatedTimes[activePlayer] > 0) {
            setActivePlayer(player);
        } else {
            setActivePlayer(null);
            setIsRunning(false);
        }
    }

    useEffect(() => {
        if (activePlayer === null || !isRunning) return;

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
                setIsRunning(false);
            }
        }, 50);

        return () => window.clearInterval(intervalId);
    }, [activePlayer, isRunning]);

    const handleTogglePlayback = () => {
        if (activePlayer === null) return;

        if (isRunning) {
            const now = performance.now();
            const elapsed = now - lastTickAt.current;
            const updatedTimes = [...timesRef.current];
            updatedTimes[activePlayer] = Math.max(0, updatedTimes[activePlayer] - elapsed);
            timesRef.current = updatedTimes;
            setTimes(updatedTimes);
            lastTickAt.current = now;

            if (updatedTimes[activePlayer] === 0) {
                setActivePlayer(null);
                setIsRunning(false);
                return;
            }
        } else {
            lastTickAt.current = performance.now();
        }

        setIsRunning(!isRunning);
    }

    const handleResetClick = () => {
        setTimes(initialTimes);
        timesRef.current = initialTimes;
        setMoves([0, 0]);
        setActivePlayer(null);
        setIsRunning(false);
        lastTickAt.current = null;
    }

    return (
        <div className="w-full min-h-svh flex flex-col justify-between">
            <TimerBlock
                rotate={true}
                data={{
                    label: timer[0].label,
                    time: times[0],
                    moves: moves[0]
                }}
                clickHandler={() => handleBlockClick(1)}
            />
            <TimerControl
                handleReset={handleResetClick}
                handleTogglePlayback={handleTogglePlayback}
                isRunning={isRunning}
                canTogglePlayback={activePlayer !== null}
            />
            <TimerBlock
                rotate={false}
                data={{
                    label: timer[1].label,
                    time: times[1],
                    moves: moves[1]
                }}
                clickHandler={() => handleBlockClick(0)}
            />
        </div>
    )
}

export default Timer
